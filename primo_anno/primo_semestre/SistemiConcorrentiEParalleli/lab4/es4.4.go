// ponte_sensounico_prio project main.go -- priorità di direzione ai veicoli da NORD
// ponte_senso_unico project main.go

package main

import (
	"fmt"
	"math/rand"
	"time"
)

const TOT = 10
const CA=0
const CB=0
const PA=0
const PB=0

const (
	A = 0
	B = 1
)

var done = make(chan bool)
var termina = make(chan bool)
// Segnalazione fine auto
var carDoneA = make(chan int)
var carDoneB = make(chan int)
// Canali di richiesta Inserimento (bufferizzati per usare len())
var insCA = make(chan int, 1)
var insCB = make(chan int, 1)
var insPA = make(chan int, 1)
var insPB = make(chan int, 1)

// Canali di richiesta Prelievo (bufferizzati per usare len())
var prelCA = make(chan int, 1)
var prelCB = make(chan int, 1)
var prelPA = make(chan int, 1)
var prelPB = make(chan int, 1)

// Canali di ACK per la sincronizzazione server -> client (sincroni)
var ACKINCA = make(chan int)
var ACKINCB = make(chan int)
var ACKINPA = make(chan int)
var ACKINPB = make(chan int)

var ACKPCA = make(chan int)
var ACKPCB = make(chan int)
var ACKPPA = make(chan int)
var ACKPPB = make(chan int)

const MAXP=10
const MAXC=10

func getTipo(tipo int) string {
	switch tipo {
	case 1:
		return "PEDONE"
	case 10:
		return "AUTO"
	default:
		return "MALE"
	}
}

func printStato(azione string, attCA, attCB, attPA, attPB, totA, totB int) {
	fmt.Printf("\n--- [SERVER] %s ---\n", azione)
	fmt.Printf("  Magazzino CERCHI     [%d/%d]  ->  CA: %d | CB: %d\n", attCA+attCB, MAXC, attCA, attCB)
	fmt.Printf("  Magazzino PNEUMATICI [%d/%d]  ->  PA: %d | PB: %d\n", attPA+attPB, MAXP, attPA, attPB)
	fmt.Printf("  Auto Completate      ->  Modello A: %d/%d | Modello B: %d/%d\n", totA, TOT, totB, TOT)
	fmt.Printf("--------------------------------------------------\n\n")
}

func getMin(totA int , totB int)int{
	if (totA<=totB){
		return A
	}else{
		return B
	}
}

func robotA(){
	for auto := 0; auto < TOT; auto++ {
		for n:=0 ; n<4 ; n++ {
			fmt.Printf("[robotA] Tenta prelievo cerchio\n")
			prelCA<- 1
			<- ACKPCA
			fmt.Printf("[robotA] Ha prelevato un cerchio\n")
			fmt.Printf("[robotA] Tenta prelievo pneumatico\n")
			prelPA<- 1
			<- ACKPPA
			fmt.Printf("[robotA] Ha prelevato un pneumatico\n")
		}
		carDoneA<-1
	}
	done <- true
}


func robotB(){
	for auto := 0; auto < TOT; auto++ {
		for n := 0; n < 4; n++ {
			fmt.Printf("[robotB] Tenta prelievo cerchio\n")
			prelCB<- 1
			<- ACKPCB
			fmt.Printf("[robotB] Ha prelevato un cerchio\n")
			fmt.Printf("[robotB] Tenta prelievo pneumatico\n")
			prelPB<- 1
			<- ACKPPB
			fmt.Printf("[robotB] Ha prelevato un pneumatico\n")
		}
		carDoneB<- 1 // notifica al server se la macchina è pronta
	}
	done <- true
}

func nastroCA() {
	for {
		select {
		case insCA <- 1:
			<-ACKINCA
		case <-termina:
			fmt.Print("[ NASTRO CA ] TERMINA")
			return
		}
	}
}

func nastroCB() {
	for {
		select {
		case insCB <- 1:
			<-ACKINCB
		case <-termina:
			fmt.Print("[ NASTRO CB ] TERMINA")
			return
		}
	}

}

func nastroPA() {
	for {
		select {
		case insPA <- 1:
			<-ACKINPA
		case <-termina:
			fmt.Print("[ NASTRO PA ] TERMINA")
			return
		}
	}
	
}

func nastroPB() {
	for {
		select {
		case insPB <- 1:
			<-ACKINPB
		case <-termina:
			fmt.Print("[ NASTRO PA ] TERMINA")
			return
		}
	}
}

func when(b bool, c chan int) chan int {
	if !b {
		return nil
	}
	return c
}

func server() {
	var totA = 0
	var totB = 0
	var attCA = 0
	var attCB= 0
	var attPA= 0
	var attPB= 0
	for {
		select {

		case <- carDoneA:
			totA++
			fmt.Printf("\n[SERVER] macchina A pronta %d/%d\n\n",totA,TOT)
			printStato("FINE AUTO A", attCA, attCB, attPA, attPB, totA, totB)
		case <- carDoneB:
			totB++
			fmt.Printf("\n[SERVER] macchina B pronta %d/%d\n\n",totB,TOT)
			printStato("FINE AUTO B", attCA, attCB, attPA, attPB, totA, totB)

		case <- when(attCA+attCB < MAXC  && (totA<=totB|| len(insCB)==0), insCA):
			attCA++
			ACKINCA<-1
		
		case <- when(attCA+attCB < MAXC && (totB<=totA || len(insCA)==0), insCB):
			attCB++
			ACKINCB<-1
		
		case <- when(attPA+attPB < MAXP && (totA<=totB || len(insPB)==0), insPA):
			attPA++
			ACKINPA<-1
		
		case <- when(attPA+attPB < MAXP && (totB<=totA || len(insPA)==0), insPB):
			attPB++
			ACKINPB<-1
		// A preleva se c'è almeno un cerchio CA E:
		// (A ha precedenza OPPURE CB non aspetta OPPURE per B non ci sono cerchi a terra, 
		// se cedessi il posto a B, ma lui non ha roba da raccogliere sarebbe deadlock)
		case <- when(attCA >0 && (totA<=totB || len(prelCB)==0 || attCB==0), prelCA):
			attCA--
			ACKPCA<-1
		
		case <- when(attCB >0 && (totB<=totA || len(prelCA)==0 || attCA==0), prelCB):
			attCB--
			ACKPCB<-1
		
		case <- when(attPA >0 && (totA<=totB ||len(prelPB)==0 || attPB==0), prelPA):
			attPA--
			ACKPPA<-1
		
		case <- when(attPB >0 && (totB>=totA || len(prelPA)==0 || attPA==0), prelPB):
			attPB--
			ACKPPB<-1
		
		case <-termina: // quando tutti i processi hanno finito
			fmt.Println("FINE !!!!!!\n")
			done <- true
			return
		}
	}
}

func main() {
	rand.Seed(time.Now().Unix())
	go server()

	
	go robotA()
	go robotB()
	go nastroCA()
	go nastroCB()
	go nastroPA()
	go nastroPB()

	for i := 0; i < 2; i++ {
		<-done
	}
	termina <- true
	<-done
	fmt.Printf("\n HO FINITO ")
}

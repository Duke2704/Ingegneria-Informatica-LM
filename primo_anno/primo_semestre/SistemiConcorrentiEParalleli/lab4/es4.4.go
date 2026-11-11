// ponte_sensounico_prio project main.go -- priorità di direzione ai veicoli da NORD
// ponte_senso_unico project main.go

package main

import (
	"fmt"
	"math/rand"
	"time"
)

const TOT = 100
const CA=0
const CB=0
const PA=0
const PB=0
const A=0
const B=0


var done = make(chan bool)
var termina = make(chan bool)
var totA=0
var totB=0
var totPA=0
var totPB=0
var totICA=0
var totICB=0
var totIPA=0
var totIPB=0

var insCA=make(chan int,TOT*4)
var insCB=make(chan int,TOT*4)
var insPA=make(chan int,TOT*4)
var insPB=make(chan int,TOT*4)

var prelCA=make(chan int,TOT)
var prelCB=make(chan int,TOT)
var prelPA=make(chan int,TOT)
var prelPB=make(chan int,TOT)

var ACKPCA=make(chan int,TOT*4)
var ACKPCB=make(chan int,TOT*4)
var ACKPPA=make(chan int,TOT*4)
var ACKPPB=make(chan int,TOT*4)

var ACKINCA=make(chan int,TOT*4)
var ACKINCB=make(chan int,TOT*4)
var ACKINPA=make(chan int,TOT*4)
var ACKINPB=make(chan int,TOT*4)

const MAXP=10
const MAXC=10

var attP=0
var attC=0
var attPA=0
var attCA=0
var attPB=0
var attCB=0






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

func getMin()int{
	if (totA<totB){
		return A
	}else{
		return B
	}
}

func robotA(){
	for(totA<TOT){
		var nCerchi=0
		var nPneum=0
		for(nCerchi<4){
			fmt.Printf("[robotA] Tenta prelievo cerchio")
			prelCA<- 1
			<- ACKPCA
			fmt.Printf("[robotA] Ha prelevato un cerchio")
			fmt.Printf("[robotA] Tenta prelievo pneumatico")
			prelPA<- 1
			<- ACKPPA
			fmt.Printf("[robotA] Ha prelevato un pneumatico")
		}
		totA++
	}
	done <- true
}


func robotB(){
	for(totB<TOT){
		var nCerchi=0
		var nPneum=0
		for(nCerchi<4){
			fmt.Printf("[robotB] Tenta prelievo cerchio")
			prelCB<- 1
			<- ACKPCB
			fmt.Printf("[robotB] Ha prelevato un cerchio")
			fmt.Printf("[robotB] Tenta prelievo pneumatico")
			prelPB<- 1
			<- ACKPPB
			fmt.Printf("[robotB] Ha prelevato un pneumatico")
		}
		totB++
	}
	done <- true
}

func nastroCA(){
	for(totICA<TOT*4){
		fmt.Printf("[nastroCA] Tenta inserimento cerchio")
		insCA<-1
		<-ackINCA
		fmt.Printf("[nastroCA] Ha inserito un cerchio")
		totICA++
	}
	done <- true
}

func nastroCB(){
	for(totICB<TOT*4){
		fmt.Printf("[nastroCB] Tenta inserimento cerchio")
		insCB<-1
		<-ackINCB
		fmt.Printf("[nastroCB] Ha inserito un cerchio")
		totICB++
	}
	done <- true
}


func nastroPA(){
	for(totIPA<TOT*4){
		fmt.Printf("[nastroPA] Tenta inserimento pneumatico")
		insPA<-1
		<-ackINPA
		fmt.Printf("[nastroPA] Ha inserito uno pneumatico")
		totICA++
	}
	done <- true
}

func nastroPB(){
	for(totIPB<TOT*4){
		fmt.Printf("[nastroPB] Tenta inserimento pneumatico")
		insPB<-1
		<-ackINCB
		fmt.Printf("[nastroPB] Ha inserito uno pneumatico")
		totIPB++
	}
	done <- true
}


func when(b bool, c chan int) chan int {
	if !b {
		return nil
	}
	return c
}

func server() {
	for {
		var min=getMin()
		select {
			case x := <-when((totA<TOT)&&((min==A) || (len(insCB)==0)) &&(attC<MAXC), insCA):
				attC++
				attCA++
				ACKINCA <- 1
			case x := <-when((totB<TOT)&&((min==B) || (len(insCA)==0)) &&(attC<MAXC), insCB):
				attC++
				attCB++
				ACKINCB <- 1 
				
			case x := <-when((totA<TOT)&&((min==A) || (len(insPB)==0)) &&(attP<MAXP), insPA):
				attP++
				attPA++
				ACKINPA<- 1
			case x := <-when((totB<TOT)&&((min==B) || (len(insPA)==0)) &&(attP<MAX), insPB):
				attP++
				attPB++
				ACKINPB<- 1 
			
			case x := <-when((totA<TOT)&&((min==A) || (len(prelCB)==0))&&(attC>0), prelCA):
				attC--
				attCA--
				ACKPCA <-1
				
			case x := <-when((totB<TOT)&&((min==B) || (len(prelCA)==0))&&(attC>0), prelCB):
				attC--
				attCA--
				ACKPCA <-1

			case x := <-when((totA<TOT)&&((min==A) || (len(prelPB)==0))&&(attP>0), prelPA):
				attP--
				attPA--
				ACKPPA <-1
				
			case x := <-when((totB<TOT)&&((min==B) || (len(prelPA)==0))&&(attP>0), prelPB):
				attP--
				attPB--
				ACKPPB <-1
			case <-termina: // quando tutti i processi hanno finito
				fmt.Println("FINE !!!!!!")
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

	for i := 0; i < 4; i++ {
		<-done
	}
	termina <- true
	<-done
	fmt.Printf("\n HO FINITO ")
}

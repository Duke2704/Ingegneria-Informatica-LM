// ponte_sensounico_prio project main.go -- priorità di direzione ai veicoli da NORD
// ponte_senso_unico project main.go

package main

import (
	"fmt"
	"math/rand"
	"time"
)

const MAXBUFF = 100
const MAXPROC = 100
const MAX = 30 // capacità
const N int = 0
const S int = 1
const PEDONE int = 1
const AUTO int = 10

var done = make(chan bool)
var termina = make(chan bool)
var entrataNA = make(chan int, MAXBUFF) // necessità di accodamento per priorità
var entrataNP = make(chan int, MAXBUFF) // necessità di accodamento per priorità

var entrataSA = make(chan int, MAXBUFF) // necessità di accodamento per priorità
var entrataSP = make(chan int, MAXBUFF) // necessità di accodamento per priorità
var uscitaNA = make(chan int)
var uscitaNP = make(chan int)
var uscitaSA = make(chan int)
var uscitaSP = make(chan int)
var ACKNA [MAXPROC]chan int
var ACKSA [MAXPROC]chan int
var ACKNP [MAXPROC]chan int
var ACKSP [MAXPROC]chan int

// var r int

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



func accesso(myid int, dir int, tipo int) {
	// var time int
	var ts = getTipo(tipo)
	var tt = rand.Intn(5) + 1
	fmt.Printf("inizializzazione %s [%d] direzione %d in secondi %d \n", ts, myid, dir, tt)
	time.Sleep(time.Duration(tt) * time.Second)
	if dir == N && tipo == 10 {
		entrataNA <- myid
		<-ACKNA[myid]
		fmt.Printf("[veicolo %d] entrato %s sul ponte in direzione NORD\n", myid, ts)
		tt = rand.Intn(5)
		time.Sleep(time.Duration(tt) * time.Second)
		uscitaNA <- myid
		fmt.Printf("[veicolo %d] uscito %s dal ponte in direzione NORD\n", myid, ts)
	} else if dir == N && tipo == 1 {
		entrataNP <- myid
		<-ACKNP[myid] // attesa x sincronizzazione
		fmt.Printf("[veicolo %d] entrato %s sul ponte in direzione NORD\n", myid, ts)
		tt = rand.Intn(5)
		time.Sleep(time.Duration(tt) * time.Second)
		uscitaNP <- myid
		fmt.Printf("[veicolo %d] uscito %s dal ponte in direzione NORD\n", myid, ts)
	} else if dir == S && tipo == 1 {
		entrataSP <- myid
		<-ACKSP[myid] // attesa x sincronizzazione
		fmt.Printf("[veicolo %d] entrato %s sul ponte in direzione SUD\n", myid, ts)
		tt = rand.Intn(5)
		time.Sleep(time.Duration(tt) * time.Second)
		uscitaSP <- myid
		fmt.Printf("[veicolo %d] uscito %s dal ponte in direzione SUD\n", myid, ts)
	} else if dir == S && tipo == 10 {
		entrataSA <- myid
		<-ACKSA[myid] // attesa x sincronizzazione
		fmt.Printf("[veicolo %d] entrato %s sul ponte in direzione SUD\n", myid, ts)
		tt = rand.Intn(5)
		time.Sleep(time.Duration(tt) * time.Second)
		uscitaSA <- myid
		fmt.Printf("[veicolo %d] uscito %s dal ponte in direzione SUD\n", myid, ts)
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
	var contNA int = 0
	var contNP int = 0
	var contSA int = 0
	var contSP int = 0
	var tot int = 0
	for {
		select {
		//il pedone può entrare da sud se:
		// -non ci sono auto nel verso opposto e se il totale <MAX
		case x := <-when((tot < MAX) && (contNA == 0), entrataSP):
			contSP++
			tot += 1
			fmt.Printf("contNA=%d\ncontNP=%d\ncontSA=%d\ncontSP=%d\ntot=%d\n",contNA,contNP,contSA,contSP,tot)
			ACKSP[x] <- 1
		// il pedone entra da Nord se:
		// non ci sono macchine da sud
		// tot < MAX
		// non ci sono pedoni da Sud in attesa
		case x := <-when((tot < MAX) && (len(entrataSP) == 0) && (contSA == 0), entrataNP):
			contNP++
			tot += 1
			fmt.Printf("contNA=%d\ncontNP=%d\ncontSA=%d\ncontSP=%d\ntot=%d\n",contNA,contNP,contSA,contSP,tot)
			ACKNP[x] <- 1 // termine "call"
		// la macchina da SUD entra se :
		// tot+10<=MAX
		// non ci sono pedoni da NORD
		// non ci sono pedoni in attesa da SUD o NORD
		case x := <-when((tot+10 <= MAX) && (len(entrataNP) == 0) && (len(entrataSP) == 0) && (contNP == 0), entrataSA):
			contSA += 1
			tot += 10
			fmt.Printf("contNA=%d\ncontNP=%d\ncontSA=%d\ncontSP=%d\ntot=%d\n",contNA,contNP,contSA,contSP,tot)
			ACKSA[x] <- 1

		case x := <-when((tot+10 <= MAX) && (len(entrataNP) == 0) && (len(entrataSP) == 0) && (contSP == 0) && (contSA == 0), entrataNA):
			contNA += 1
			tot += 10
			fmt.Printf("contNA=%d\ncontNP=%d\ncontSA=%d\ncontSP=%d\ntot=%d\n",contNA,contNP,contSA,contSP,tot)
			ACKNA[x] <- 1
		case <-uscitaNA:
			contNA--
			tot -= 10
			fmt.Printf("contNA=%d\ncontNP=%d\ncontSA=%d\ncontSP=%d\ntot=%d\n",contNA,contNP,contSA,contSP,tot)
		case <-uscitaSA:
			contSA--
			tot -= 10
		case <-uscitaSP:
			contSP--
			tot--
			fmt.Printf("contNA=%d\ncontNP=%d\ncontSA=%d\ncontSP=%d\ntot=%d\n",contNA,contNP,contSA,contSP,tot)
		case <-uscitaNP:
			contNP--
			tot--
			fmt.Printf("contNA=%d\ncontNP=%d\ncontSA=%d\ncontSP=%d\ntot=%d\n",contNA,contNP,contSA,contSP,tot)
		case <-termina: // quando tutti i processi hanno finito
			fmt.Println("FINE !!!!!!")
			fmt.Printf("contNA=%d\ncontNP=%d\ncontSA=%d\ncontSP=%d\ntot=%d\n",contNA,contNP,contSA,contSP,tot)
			done <- true
			return
		}
	}
}

func main() {
	var VN int
	var VS int
	var PS int
	var PN int

	fmt.Printf("\n quanti veicoli NORD (max %d)? \n", MAXPROC)
	fmt.Scanf("%d\n", &VN)
	fmt.Printf("\n quanti veicoli SUD (max %d)? \n", MAXPROC)
	fmt.Scanf("%d\n", &VS)

	fmt.Printf("\n quanti pedoni NORD (max %d)? \n", MAXPROC)
	fmt.Scanf("%d\n", &PN)
	fmt.Printf("\n quanti pedoni SUD (max %d)? \n", MAXPROC)
	fmt.Scanf("%d\n", &PS)
	//inizializzazione canali
	for i := 0; i < VN+PN; i++ {
		ACKNA[i] = make(chan int, MAXBUFF)
	}
	for i := 0; i < VN+PN; i++ {
		ACKNP[i] = make(chan int, MAXBUFF)
	}

	//inizializzazione canali
	for i := 0; i < VS+PS; i++ {
		ACKSP[i] = make(chan int, MAXBUFF)
	}

	for i := 0; i < VS+PS; i++ {
		ACKSA[i] = make(chan int, MAXBUFF)
	}

	rand.Seed(time.Now().Unix())
	go server()

	for i := 0; i < VS; i++ {
		go accesso(i, S, AUTO)
	}
	for i := 0; i < VN; i++ {
		go accesso(i, N, AUTO)
	}

	for i := 0; i < PS; i++ {
		go accesso(i, S, PEDONE)
	}
	for i := 0; i < PN; i++ {
		go accesso(i, N, PEDONE)
	}

	var tot = VN + VS + PS + PN

	for i := 0; i < tot; i++ {
		<-done
	}
	termina <- true
	<-done
	fmt.Printf("\n HO FINITO ")
}

package main

import (
	"fmt"
	"time"
	"math/rand/v2"
)

type Bici struct { tipo, idx int }


const NB = 10
const NE = 5

const MAXPROC = 30
const MAXRES = NB+NE

var richiestBT = make(chan Bici)
var richiestBE = make(chan Bici)
var richiestFLEX = make(chan Bici)
var rilascio = make(chan int) //comunica il tipo di bici rilasciata
var done = make(chan int)
var termina = make(chan int)
var risorsa [MAXPROC]chan int

func intToType(tipo int)string{
	if tipo==1{
		return "normale"
	} else if tipo==2 {
		return "ebike"
	}else{
		return "flex"
	}
}

func client(i, req int){
	var request = Bici{tipo: req , idx: i}
	var tipo = intToType(request.tipo) 
	fmt.Printf("\n [Client %d] richiesta bici tipo %s",request.idx,tipo)
	switch tipo {
		case "normale":
			richiestBT <- request
		case "ebike":
			richiestBE <- request
		case "flex":
			richiestFLEX <- request
		}
	// richiesta <- request
	r := <-risorsa[i]
	fmt.Printf("\n [client %d] uso della risorsa %s\n", i, intToType(r))
	time.Sleep(time.Duration(rand.IntN(3)+1) * time.Second) // simula il giro in bici
	rilascio <- r
	done <- i
}

func when(b bool, c chan Bici) chan Bici {
	if !b {
		return nil
	}
	return c
}


func server(ncli,nris int){
	var ebike_disp=NE
	var norm_disp=NB
	var tot_disp=ebike_disp+norm_disp

	fmt.Printf("\nsono disponibili %d bici in totale", tot_disp)


	for {
		// time.Sleep(time.Second * 1)
		fmt.Println("\n\nnuovo ciclo server")
		select {
			case p := <- when(norm_disp>0, richiestBT):
				norm_disp--
				risorsa[p.idx] <- 1
			case p := <- when(ebike_disp>0,richiestBE):
				ebike_disp--
				risorsa[p.idx] <- 2
			
			case p := <- when(ebike_disp>0 || norm_disp > 0, richiestFLEX):
				if ebike_disp>0 {
					ebike_disp--
					risorsa[p.idx] <- 2
				} else if norm_disp>0 {
					norm_disp--
					risorsa[p.idx] <-1
				} else {break}
			case res := <-rilascio:
				if res==1{
					norm_disp++
					fmt.Printf("[server]  restituita tradizionale: %d  \n", res)
				} else if res==2{
					ebike_disp++
					fmt.Printf("[server]  restituita ebike: %d  \n", res)
				}
			case <-termina:
				fmt.Println("Il server ha finito  !\n\n")
				done <- 1
				return
		}
	}
}


func main() {
	var cli, res int
	fmt.Printf("\n quanti clienti (max %d)? ", MAXPROC)
	fmt.Scanf("%d", &cli)
	fmt.Println("clienti:", cli)
	res=MAXRES
	fmt.Println("risorse da gestire:\n", res)

	//inizializzazione canali
	for i := 0; i < MAXPROC; i++ {
		risorsa[i] = make(chan int) // su questo canale il client riceve il tipo di bici
	}

	for i := 0; i < cli; i++ {
		var req=rand.IntN(3)+1
		go client(i,req)
	}
	go server(cli,res) //passo il numero dei clienti per avere la dimensione dei bloccati

	for i := 0; i < cli; i++ {
		<-done
	}
	termina <- 1 //terminazione server
	<-done
}

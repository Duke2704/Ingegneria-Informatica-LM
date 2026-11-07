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

var richiesta = make(chan Bici)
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
	richiesta <- request
	r := <-risorsa[i]
	fmt.Printf("\n [client %d] uso della risorsa %s\n", i, intToType(r))
	time.Sleep(time.Duration(rand.IntN(3)+1) * time.Second) // simula il giro in bici
	rilascio <- r
	done <- i
}



func server(ncli,nris int){
	var ebike_disp=NE
	var norm_disp=NB
	var tot_disp=ebike_disp+norm_disp
	fmt.Printf("\nsono disponibili %d bici in totale", tot_disp)
	var bloccati_ebike []int //coda Go
	var bloccati_norm []int
	var res int
	var prossimoID int


	for {
		// time.Sleep(time.Second * 1)
		fmt.Println("\n\nnuovo ciclo server")
		select {
			case p := <-richiesta:
				if p.tipo==1{
					if norm_disp>0{
						norm_disp--
						risorsa[p.idx] <- 1 //non è importante l'indice delle bici credo
						fmt.Printf("[Server] allocata bici normale a cliente %d\n", p.idx)
					} else {
						bloccati_norm =append(bloccati_norm,p.idx) //metto in coda la richiesta
					}
				}else if p.tipo==2 {
					if ebike_disp>0{
						ebike_disp--
						risorsa[p.idx] <- 2 // restituisce il tipo di bici
						fmt.Printf("[Server] allocata bici ebike a cliente %d\n", p.idx)
					} else{
						bloccati_ebike=append(bloccati_ebike,p.idx) //metto in coda la richiesta
					}
				} else if p.tipo==3 {
					if ebike_disp>0{
						ebike_disp--
						risorsa[p.idx] <- 2
						fmt.Printf("[Server] allocata bici ebike a cliente %d\n", p.idx)
					} else if norm_disp>0{
						norm_disp--
						risorsa[p.idx] <- 1 //non è importante l'indice delle bici credo
						fmt.Printf("[Server] allocata bici normale a cliente %d\n", p.idx)
					} else{
						bloccati_ebike=append(bloccati_ebike,p.idx) //metto in coda la richiesta
					}
				}
			case res = <-rilascio:
				if res==1{
					if len(bloccati_norm)>0{
						prossimoID = bloccati_norm[0]   // prendi il primo elemento
						bloccati_norm = bloccati_norm[1:]
						fmt.Printf("[server]  risveglio un tradizionale: %d  \n", prossimoID)
						risorsa[prossimoID] <- 1
					} else{
						norm_disp++
						fmt.Printf("[server]  restituita tradizionale: %d  \n", res)
					}
				} else if res==2{
					if len(bloccati_ebike)>0{
						prossimoID = bloccati_ebike[0]   // prendi il primo elemento
						bloccati_ebike = bloccati_ebike[1:]
						fmt.Printf("[server]  risveglio una ebike: %d  \n", prossimoID)
						risorsa[prossimoID] <- 2
					} else{
						ebike_disp++
						fmt.Printf("[server]  restituita ebike: %d  \n", res)
					}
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

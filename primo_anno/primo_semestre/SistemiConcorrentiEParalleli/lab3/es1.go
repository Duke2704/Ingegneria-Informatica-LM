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

var richiesta = make(chan int)
var rilascio = make(chan Bici)
var ebike_disp, norm_disp int
var done = make(chan int)
var termina = make(chan int)
var req int // 1=normale; 2=ebike; 3=flex

func client(i, req int){

	richiesta <- i
	r := <-risorsa[i]
	fmt.Printf("\n [client %d] uso della risorsa %d\n", i, r)
	rilascio <- r
	done <- i



}

func main() {
	var cli, res int
	fmt.Printf("\n quanti clienti (max %d)? ", MAXPROC)
	fmt.Scanf("%d", &cli)
	fmt.Println("clienti:", cli)
	fmt.Println("risorse da gestire:", MAXPROC)

	//inizializzazione canali
	for i := 0; i < MAXPROC; i++ {
		risorsa[i] = make(chan int)
	}

	for i := 0; i < cli; i++ {
		req=rand.Intn(3)+1
		go client(i,req)
	}
	go server(res)

	for i := 0; i < cli; i++ {
		<-done
	}
	termina <- 1 //terminazione server
	<-done
}

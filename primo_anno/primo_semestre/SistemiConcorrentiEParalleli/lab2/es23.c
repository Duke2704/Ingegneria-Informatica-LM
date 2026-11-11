#include <pthread.h>
#include <semaphore.h>
#include <stdio.h>
#include <string.h>
#include <stdlib.h>
#include <math.h>
#include <time.h>
#include <unistd.h>

#define NUM_THREADS 5
#define MaxP 5
#define MaxA 2
#define PMAX 3

typedef struct{
    int posti_liberi;
    int auto_libere; //monopattini disponibili
    int arrivati;//traccia quanti processi si sono presentati all'ingresso
    int sospesi;
    sem_t S[PMAX];
    int gruppi_sospesi[NUM_THREADS];
    pthread_mutex_t m;
    int att;
} parco;

parco P;

void init(parco *p) {
	int i;
    p->att=-1;
	p->posti_liberi=MaxP;
    p->auto_libere=MaxA;
    for(int i=0;i<NUM_THREADS;i++){
        p->gruppi_sospesi[i]=0;
    }
    p->arrivati=0;
    sem_init(&(p->S),0,0); //sem. condizione --> v.i.0
    p->sospesi=0;
    pthread_mutex_init(&p->m, NULL);
}


int primo_in_coda(int idx){
    for(int i=0;i<NUM_THREADS;i++){
        if(P.gruppi_sospesi[i]>0)
            return P.gruppi_sospesi[i];
    }
    return idx;
}

void entra(parco *p, int posti, int idx) {
    pthread_mutex_lock(&p->m);
    p->arrivati++;
    int arrivati=p->arrivati;
    int trovato=0;
    printf("TENTA di entrare il gruppo n. %d da %d persone\n\n", idx, posti);
    printf("STATUS %d:\nposti liberi: %d/%d\nauto libere: %d/%d\nsospesi:%d\narrivati: %d\n---------------------------------\n\n",idx,p->posti_liberi,MaxP,p->auto_libere,MaxA,p->sospesi,p->arrivati);
    printf("coda %d:\n",idx);
    for(int i=0;i<NUM_THREADS;i++){
        printf("| %d ",p->gruppi_sospesi[i]);
    }
    printf("|\n\n");
    int gruppoAttuale=idx;
    int idxAtt=0; //indice nell'array del primo gruppo da riattivare
    
    gruppoAttuale=primo_in_coda(idx);
    while(p->posti_liberi<posti || p->auto_libere<1 ||  gruppoAttuale!=idx ){ 
        p->sospesi++;
        if(trovato==0){
            p->gruppi_sospesi[arrivati-1]=idx;
            trovato=1;
        }
        // STAMPA
        // printf("STATUS %d:\nposti liberi: %d/%d\nauto libere: %d/%d\nsospesi:%d\narrivati: %d\n---------------------------------\n\n",idx,p->posti_liberi,MaxP,p->auto_libere,MaxA,p->sospesi,p->arrivati);
        printf("coda %d \n",idx);
        for(int i=0;i<NUM_THREADS;i++){
            printf("| %d ",p->gruppi_sospesi[i]);
        }
        printf("|\n\n");

        pthread_mutex_unlock(&p->m);
        sleep(1);
        sem_wait(&(p->S)); // sospensione sul semaforo condizione
        pthread_mutex_lock(&p->m);
        for(int i=0;i<NUM_THREADS;i++){
            if(p->gruppi_sospesi[i]>0){
                gruppoAttuale=p->gruppi_sospesi[i];
                idxAtt=i;
                break;
            }
        }
        p->sospesi--;
    }
    printf("ENTRA gruppo n. %d da %d persone\n\n",idx,posti);
    printf("gruppoAtt= %d\nidxAtt= %d\n\n",gruppoAttuale,idxAtt);
    p->gruppi_sospesi[arrivati-1]=-idx;
    p->posti_liberi-=posti;
    p->auto_libere--;
    printf("STATUS %d:\nposti liberi: %d/%d\nauto libere: %d/%d\nsospesi:%d\narrivati: %d\n---------------------------------\n\n",idx,p->posti_liberi,MaxP,p->auto_libere,MaxA,p->sospesi,p->arrivati);
    printf("coda %d:\n",idx);
    for(int i=0;i<NUM_THREADS;i++){
        printf("| %d ",p->gruppi_sospesi[i]);
    }
    printf("|\n\n");
    pthread_mutex_unlock (&p->m);
 }




void esci(parco *p, int posti, int idx)
{   int i,k;
    pthread_mutex_lock(&p->m);
    p->posti_liberi+=posti;
    p->auto_libere++;
    for (i=0; i<p->sospesi; i++)
        sem_post(&p->S); // risveglio tutti
    printf("uscito il gruppo n. %d in %d\n\n", idx, posti);
    printf("STATUS:\nposti liberi: %d/%d\nauto libere: %d/%d\nsospesi:%d\narrivati: %d\n---------------------------------\n\n",P.posti_liberi,MaxP,P.auto_libere,MaxA,P.sospesi,P.arrivati);
    printf("coda %d:\n",idx);
    for(int i=0;i<NUM_THREADS;i++){
        printf("| %d ",p->gruppi_sospesi[i]);
    }
    printf("|\n\n");
    pthread_mutex_unlock (&p->m);
}

void *visitatore(void *t) // gruppo visitatore-> t è il numero di componenti
{	
    int TH=(int)t;
	int quanti=1+rand()%5;
    entra(&P, quanti, TH); // richiesta entrata con un mezzo scelto casualmente (0/1)
    sleep(rand()%3);
    esci(&P,quanti, TH);
}


int main (int argc, char *argv[]){  
    pthread_t thread[NUM_THREADS];
    int rc, num;
    long t;
    float media, max;
    void *status;

    srand(time(NULL));
    init(&P);

    for(t=0; t<NUM_THREADS; t++) {
            rc = pthread_create(&thread[t], NULL, visitatore, (void*)t+1);
            if (rc) {
                printf("ERRORE: %d\n", rc);
                exit(-1);
            }
        }
        for(t=0; t<NUM_THREADS; t++) {
            rc = pthread_join(thread[t], &status);
            if (rc)
                printf("ERRORE join thread %ld codice %d\n", t, rc);
    }
    return 0;
}


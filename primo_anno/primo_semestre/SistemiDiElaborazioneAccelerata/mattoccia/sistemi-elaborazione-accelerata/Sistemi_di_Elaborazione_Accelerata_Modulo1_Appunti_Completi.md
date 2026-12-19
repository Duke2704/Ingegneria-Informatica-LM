# Sistemi di Elaborazione Accelerata — Modulo 1 (Appunti Completi)

**Corso:** Sistemi di Elaborazione Accelerata, Modulo 1  
**Anno Accademico:** 2026/2027  
**Docente:** Prof. Stefano Mattoccia — Università di Bologna  

> **Nota editoriale:** Questo documento raccoglie e spiega in modo organico, rigoroso e completo **tutti** gli argomenti trattati nei cinque pacchetti di slide del Modulo 1 (302 slide complessive), includendo le immagini originali estratte dalle slide, tutte le tabelle, i codici sorgenti, i benchmark, i collegamenti esterni e lo svolgimento completo degli esercizi e delle domande di riflessione. Dove nelle slide originali sono presenti piccoli refusi di battitura, il contenuto è riportato fedelmente accompagnato da una breve nota chiarificatrice.

---

## Indice Generale

1. [Parte 1 — Memorie e Cache](#parte-1--memorie-e-cache)
   - [1.1 Gerarchia delle memorie e divario CPU–Memoria](#11-gerarchia-delle-memorie-e-divario-cpumemoria)
   - [1.2 Static RAM (SRAM) vs Dynamic RAM (DRAM)](#12-static-ram-sram-vs-dynamic-ram-dram)
   - [1.3 Layout e organizzazione interna di una DRAM](#13-layout-e-organizzazione-interna-di-una-dram)
   - [1.4 Introduzione alle memorie Cache e principio di località](#14-introduzione-alle-memorie-cache-e-principio-di-località)
   - [1.5 Architetture di Cache: Fully-Associative, Direct-Mapped e Set-Associative](#15-architetture-di-cache-fully-associative-direct-mapped-e-set-associative)
   - [1.6 Politiche di rimpiazzamento, bit di stato, le 3 "C" e cache multilivello](#16-politiche-di-rimpiazzamento-bit-di-stato-le-3-c-e-cache-multilivello)
   - [1.7 Casi di studio: Fetch del codice, Vettori, Matrici e Moltiplicazione tra Matrici](#17-casi-di-studio-fetch-del-codice-vettori-matrici-e-moltiplicazione-tra-matrici)
2. [Parte 2 — Principles of Image Acquisition and 3D Sensing](#parte-2--principles-of-image-acquisition-and-3d-sensing)
   - [2.1 Introduzione, telecamere e pixel](#21-introduzione-telecamere-e-pixel)
   - [2.2 Rolling Shutter vs Global Shutter](#22-rolling-shutter-vs-global-shutter)
   - [2.3 Spettro elettromagnetico, percezione del colore e tipologie di sensori](#23-spettro-elettromagnetico-percezione-del-colore-e-tipologie-di-sensori)
   - [2.4 Filtro di Bayer, deBayering (demosaicing) ed esercizio svolto](#24-filtro-di-bayer-debayering-demosaicing-ed-esercizio-svolto)
   - [2.5 Event Cameras](#25-event-cameras)
   - [2.6 3D Sensing: Stereo Vision, Active Stereo Triangulation e Time-of-Flight (ToF)](#26-3d-sensing-stereo-vision-active-stereo-triangulation-e-time-of-flight-tof)
3. [Parte 3 — Field Programmable Gate Array (FPGA)](#parte-3--field-programmable-gate-array-fpga)
   - [3.1 Introduzione ed evoluzione storica delle FPGA](#31-introduzione-ed-evoluzione-storica-delle-fpga)
   - [3.2 Architettura interna: CLB, Slice, Logic Cell, LUT, BRAM, DSP e I/O](#32-architettura-interna-clb-slice-logic-cell-lut-bram-dsp-e-io)
   - [3.3 Tecnologie di configurazione e confronto tra famiglie commerciali](#33-tecnologie-di-configurazione-e-confronto-tra-famiglie-commerciali)
   - [3.4 Frequenza di clock, data rate video, blanking e parallelismo](#34-frequenza-di-clock-data-rate-video-blanking-e-parallelismo)
   - [3.5 Flussi di progettazione: HDL, HLS, Soft-core CPU, SoC FPGA ed Evaluation Boards](#35-flussi-di-progettazione-hdl-hls-soft-core-cpu-soc-fpga-ed-evaluation-boards)
   - [3.6 Caso applicativo: Convoluzione di immagini in streaming su FPGA (AXI4-Stream, Pipelining e HLS)](#36-caso-applicativo-convoluzione-di-immagini-in-streaming-su-fpga-axi4-stream-pipelining-e-hls)
4. [Parte 4 — Dealing with Real Numbers](#parte-4--dealing-with-real-numbers)
   - [4.1 Precision vs Accuracy](#41-precision-vs-accuracy)
   - [4.2 Rappresentazione Fixed-Point](#42-rappresentazione-fixed-point)
   - [4.3 Rappresentazione Floating-Point, ULP ed errori di arrotondamento](#43-rappresentazione-floating-point-ulp-ed-errori-di-arrotondamento)
   - [4.4 Numeri Subnormal, valori speciali e operazioni Floating-Point](#44-numeri-subnormal-valori-speciali-e-operazioni-floating-point)
   - [4.5 MAC vs FMA, insidie del Floating-Point e `-ffast-math`](#45-mac-vs-fma-insidie-del-floating-point-e--ffast-math)
   - [4.6 Lo standard IEEE 754 e l'arrotondamento Round-to-Even (bit G, R, S)](#46-lo-standard-ieee-754-e-larrotondamento-round-to-even-bit-g-r-s)
5. [Parte 5 — Single Instruction Multiple Data (SIMD)](#parte-5--single-instruction-multiple-data-simd)
   - [5.1 Da SISD e Pipelining al paradigma SIMD](#51-da-sisd-e-pipelining-al-paradigma-simd)
   - [5.2 Evoluzione delle estensioni SIMD: x86, ARM e RISC-V](#52-evoluzione-delle-estensioni-simd-x86-arm-e-risc-v)
   - [5.3 Intrinsics, tipi SSE, gestione memoria, allineamento, cache e performance counters](#53-intrinsics-tipi-sse-gestione-memoria-allineamento-cache-e-performance-counters)
   - [5.4 Manipolazione dati nei registri, confronti, maschere e programmazione branchless](#54-manipolazione-dati-nei-registri-confronti-maschere-e-programmazione-branchless)
   - [5.5 Aritmetica SIMD, saturazione, operazioni orizzontali, SAD e moltiplicazioni](#55-aritmetica-simd-saturazione-operazioni-orizzontali-sad-e-moltiplicazioni)
   - [5.6 Caso di studio: somma degli elementi di un array di byte unsigned](#56-caso-di-studio-somma-degli-elementi-di-un-array-di-byte-unsigned)
   - [5.7 Intrinseci universali ed esercizi svolti](#57-intrinseci-universali-ed-esercizi-svolti)
   - [5.8 Appendice: Overflow su 4 bit (somme e sottrazioni unsigned e signed)](#58-appendice-overflow-su-4-bit-somme-e-sottrazioni-unsigned-e-signed)

---

# Parte 1 — Memorie e Cache

*(Riferimento: `1.1 - Memorie e Cache.pdf`, 44 slide)*

## 1.1 Gerarchia delle memorie e divario CPU–Memoria

In un moderno sistema di elaborazione non esiste una singola tecnologia di memoria in grado di offrire contemporaneamente massima velocità, massima capacità e minimo costo per bit. Per questo motivo i calcolatori impiegano una **gerarchia delle memorie**, organizzata in livelli con caratteristiche complementari in termini di **capacità**, **tempo di accesso** e **costo per bit**.

![Gerarchia delle memorie](images/01_mem_p002.png)

| Livello gerarchico | Tecnologia | Capacità tipica | Tempo di accesso tipico | Costo per bit |
| --- | --- | --- | --- | --- |
| CPU (Registri) | Registri on-chip | $\approx 100\text{ byte}$ | $\approx 1\text{ ns}$ | Altissimo (massimo) |
| Cache | SRAM (Static RAM) | $\approx \text{KB} / \text{MB}$ | $\approx 10\text{ ns}$ | Alto |
| Memoria centrale | DRAM (Dynamic RAM) | $\approx \text{GB}$ | $\approx 50\text{ ns}$ | Medio |
| Memoria di massa (SSD) | Memoria Flash (SSD) | $\approx \text{TB}$ | $\approx 50\ \mu\text{s}$ | Basso |
| Memoria di massa (HDD) | Hard-Disk magnetico | $\approx \text{TB}$ | $\approx 5\text{ ms}$ | Minimo |

### Il divario prestazionale tra CPU e Memoria

Idealmente, la CPU dovrebbe poter accedere alla memoria alla stessa velocità con cui elabora i dati. Tuttavia, a partire dagli anni '80, la frequenza delle CPU è cresciuta a un ritmo di circa **+60%/anno**, mentre la velocità di accesso alla memoria centrale DRAM è cresciuta solo di circa **+9%/anno**.

Intorno al 2005 la crescita della frequenza dei singoli core ha incontrato il cosiddetto **Frequency wall** (limiti termici e di dissipazione di potenza), spingendo l'industria verso architetture **multicore**. Nonostante il rallentamento della frequenza di clock, il divario tra prestazioni di calcolo della CPU e latenza della RAM è rimasto enorme e continua a rappresentare uno dei principali colli di bottiglia dei sistemi di elaborazione.

![Confronto prestazioni CPU vs Memoria](images/01_mem_p003.png)

---

## 1.2 Static RAM (SRAM) vs Dynamic RAM (DRAM)

Esistono due tecnologie principali per realizzare dispositivi di memoria RAM (Random Access Memory):

1. **Static RAM (SRAM):**
   - L'elemento base per memorizzare un singolo bit è un **latch** (tipicamente realizzato con **6 transistor**, concettualmente analogo a un latch SR con due porte NOR incrociate con ingressi $R, S$ e uscite $Q, \bar{Q}$).
   - Mantiene l'informazione stabilmente finché è presente alimentazione, senza bisogno di operazioni periodiche di rigenerazione.
2. **Dynamic RAM (DRAM):**
   - L'elemento base per memorizzare un singolo bit è costituito da **1 condensatore e 1 transistor**.
   - L'informazione binaria è rappresentata dalla **quantità di carica elettrica** immagazzinata nel condensatore (`1` = condensatore carico, `0` = condensatore scarico).
   - Poiché il condensatore ha una capacità molto piccola e immagazzina poche cariche, tende a scaricarsi velocemente per correnti di dispersione (*leakage*): per non perdere i dati è indispensabile un **refresh periodico** (più volte al secondo) realizzato tramite un apposito circuito che legge e rigenera continuamente la carica in ciascun condensatore.

![SRAM vs DRAM: celle elementari](images/01_mem_p004.png)

![Confronto area per bit tra SRAM e DRAM](images/01_mem_p005.png)

| Caratteristica | SRAM (Static RAM) | DRAM (Dynamic RAM) |
| --- | --- | --- |
| Elemento base (1 bit) | Latch (es. 6 transistor) | 1 condensatore + 1 transistor |
| Densità / Area per bit | Bassa (circa 6× l'area di una DRAM) | Molto elevata (es. 1/6 dei transistor a parità di area) |
| Costo per bit | Elevato | Favorevole (molto più basso) |
| Tempo di accesso | Molto veloce (es. $\approx 10\text{ ns}$) | Più lenta (es. $10\times$ rispetto a SRAM, $50+\text{ ns}$) |
| Refresh periodico | Non necessario | Indispensabile (più volte al secondo tramite circuito dedicato) |
| Consumo per bit | Più alto | Favorevole, nonostante la necessità del refresh periodico |
| Impiego tipico | Memorie Cache (L1, L2, L3) | Memoria centrale (RAM di sistema) |

### Considerazioni architetturali

Idealmente si vorrebbero memorie contemporaneamente **capienti** (come le DRAM) e **veloci** (come le SRAM). Tuttavia, l'elevata latenza delle DRAM ($50+\text{ ns}$) costringe la CPU a introdurre numerosi **cicli di WAIT** (stallo). La strategia adottata per superare questa limitazione consiste nell'interporre una veloce memoria **cache in tecnologia SRAM** tra la CPU e la DRAM. Prima di comprendere il funzionamento della cache, è però fondamentale analizzare come è organizzata internamente una DRAM.

---

## 1.3 Layout e organizzazione interna di una DRAM

### Layout a moduli paralleli

Le CPU moderne dispongono di bus dati molto ampi (es. **64 bit**) e di bus indirizzi con più di 32 linee (es. **36 bit**). Per incrementare la capacità di trasferimento dati, un modulo di memoria è composto da più dispositivi DRAM a **8 bit** operanti in parallelo.

- **Esempio:** una memoria da **16 GB** può essere costruita combinando **8 chip (moduli) da 2 GB**, ciascuno dotato di un bus dati a 8 bit: in questo modo ogni accesso trasferisce contemporaneamente $8 \times 8 = 64\text{ bit}$.
- Risorsa video di approfondimento citata nelle slide: https://youtu.be/7J7X7aZvMXQ?si=5QPrKxwYVjURjbAt

![Layout di un modulo DRAM da 16 GB](images/01_mem_p007.png)

### Elemento di memoria DRAM e decadimento della carica

In una memoria DDR/DRAM ogni singolo bit è conservato come carica nel condensatore. Come mostrato nei grafici della carica in funzione del tempo $t$, lo stato logico `1` decade progressivamente nel tempo e deve essere periodicamente rigenerato dal circuito di refresh prima che scenda sotto la soglia di lettura; lo stato `0` corrisponde invece a condensatore scarico.

![Elemento di memoria in una DRAM](images/01_mem_p008.png)

### Organizzazione interna di un dispositivo DRAM da 2 GB

Consideriamo uno dei chip da **2 GB** ($2^{31}\text{ byte}$, quindi indirizzabile con un indirizzo a **31 bit**). La decodifica dell'indirizzo avviene in tre stadi gerarchici:

1. **Selezione del Banco (Bank) — 5 bit più significativi:**
   - La memoria da 2 GB è suddivisa in **32 banchi** (*bank*, $2^5 = 32$).
   - I **5 bit più significativi** dell'indirizzo a 31 bit alimentano il **Bank Decoder** (decodifica di primo livello), selezionando il banco desiderato.

   ![Organizzazione DRAM 1/4: Banchi](images/01_mem_p009.png)

2. **Selezione della Riga (Row) — 16 bit successivi:**
   - All'interno di ciascun banco, le celle sono disposte in una matrice di **$65\,536$ righe** ($2^{16}$), selezionate dai **16 bit successivi** tramite il **Row Decoder**.
   - Ogni riga contiene **$1024 \times 8 = 8192\text{ bit}$** (ossia 1024 byte).
   - **Fase critica:** individuare e predisporre l'accesso ai dati della riga selezionata (*row open* / attivazione della riga) è la **fase più lenta** dell'intero accesso alla DRAM (non solo a causa della dimensione del decoder a 16 bit, ma anche per la fisica di lettura/precarica delle celle capacitive).

   ![Organizzazione DRAM 2/4: Righe](images/01_mem_p010.png)

3. **Selezione della Colonna (Column) e accessi Burst — 10 bit meno significativi:**
   - I rimanenti **10 bit** dell'indirizzo selezionano una delle $1024$ colonne ($0 \dots 1023$) tramite un **Column Multiplexer** (realizzato fisicamente con dei *transceiver* bidirezionali) che porta il byte selezionato sul bus `D[7..0]`.
   - **Accessi Burst:** una volta che la riga è stata aperta (*row open*), le fasi lente precedenti non vanno ripetute; è quindi possibile accedere molto rapidamente a dati multipli consecutivi nella stessa riga generando automaticamente gli indirizzi di colonna. Gli accessi **burst** sono il meccanismo fondamentale che permette di riempire rapidamente le linee di cache (**line-fill**).

   ![Organizzazione DRAM 3/4: Colonne e Burst](images/01_mem_p011.png)

4. **Priorità alla CPU e Line-fill in background:**
   - Quando la CPU richiede un determinato byte/dato (evidenziato in verde nello schema), la **priorità assoluta** è reperire subito quel dato e inviarlo immediatamente alla CPU (*critical word first*), così da sbloccarla e farle proseguire il proprio lavoro senza ulteriori attese.
   - Successivamente, **in background e senza l'intervento diretto della CPU**, il sistema esegue un **line-fill** trasferendo in burst tutti gli altri dati contigui appartenenti alla stessa linea di cache, sfruttando il principio di località nell'ipotesi che verranno utilizzati a breve.

   ![Organizzazione DRAM 4/4: Priorità CPU e Line-fill in background](images/01_mem_p012.png)

| Campo dell'indirizzo (31 bit per chip da 2 GB) | Numero di bit | Numero di elementi indirizzati | Circuito di decodifica | Caratteristica temporale |
| --- | --- | --- | --- | --- |
| Bank (bit più significativi) | 5 bit | 32 banchi | Bank Decoder | Decodifica di livello banco |
| Row (bit intermedi) | 16 bit | 65\,536 righe (da 1024 B = 8192 bit) | Row Decoder | **Fase più lenta** (*row open*) |
| Column (bit meno significativi) | 10 bit | 1024 colonne (da 8 bit ciascuna) | Column Multiplexer (transceiver) | **Molto veloce**; abilita accessi *burst* |

---

## 1.4 Introduzione alle memorie Cache e principio di località

### Il Memory Wall e il ruolo della Cache

Una CPU che non riesce ad accedere rapidamente ai dati rimane bloccata in attesa (**WAIT**): una memoria lenta abbatte drasticamente l'efficienza computazionale. Questo fenomeno è noto come **Memory wall**. Le **cache** sono memorie piccole e veloci in tecnologia **SRAM** interposte tra la CPU e la memoria centrale **DRAM** per abbattere il memory wall e far apparire la memoria centrale quasi veloce come una SRAM.

![Memory wall e cache SRAM tra CPU e RAM](images/01_mem_p015.png)

### Il principio di località

Per decidere quale piccolo sottoinsieme dei dati in RAM mantenere nella cache SRAM, si sfruttano due proprietà empiriche fondamentali dei programmi:

- **Località spaziale (*Spatial Locality*):** se il programma accede a un dato a un certo indirizzo di memoria, è altamente probabile che a breve acceda anche a dati collocati a indirizzi contigui o vicini.
  - *Esempi:* prelievo sequenziale del codice macchina, scansione di elementi consecutivi di un array.
- **Località temporale (*Temporal Locality*):** se il programma accede a un determinato dato, è altamente probabile che in un istante successivo acceda nuovamente allo stesso dato.
  - *Esempi:* istruzioni all'interno di un ciclo (`loop`), funzioni chiamate frequentemente, variabili di controllo o elementi di un array riutilizzati più volte.

### Funzionamento dell'accesso in presenza di Cache

Una cache è una **memoria associativa** (memorizza sia gli **indirizzi** sia i relativi **dati**) organizzata in **linee** (*cache lines*) di lunghezza costante (es. 64 o 256 byte). Ogni linea conserva l'indirizzo base dei dati contigui che ospita (esclusi i bit meno significativi necessari a identificare il singolo byte all'interno della linea).

Il processo di accesso è orchestrato dal **controller della memoria**, che analizza indirizzi e segnali di controllo e invia la richiesta ai dispositivi di memoria, incluse le cache:

- **Cache Hit:** l'indirizzo richiesto è presente in cache. L'accesso avviene direttamente alla velocità della SRAM (nessun accesso alla DRAM).
- **Cache Miss:** l'indirizzo non è presente in cache. Si accede alla memoria di livello inferiore (più lenta) per reperire il dato richiesto e, confidando nel principio di località, si esegue un trasferimento **burst** per caricare l'intera linea in cache (**line-fill**).

![Accesso alla memoria in presenza di cache](images/01_mem_p017.png)

---

## 1.5 Architetture di Cache: Fully-Associative, Direct-Mapped e Set-Associative

Esistono tre architetture fondamentali per organizzare l'associazione tra gli indirizzi di memoria principale e le linee di cache.

### 1. Cache Fully-Associative

In una cache **fully-associative**, un qualsiasi blocco di memoria può essere collocato in **qualunque linea libera** della cache, senza alcun vincolo di posizione.

- Poiché la linea cercata potrebbe trovarsi ovunque, per mantenere l'accesso veloce è necessario confrontare l'indirizzo richiesto con l'indirizzo di **tutte le linee simultaneamente**, usando **un comparatore dedicato per ogni linea**.
- Se ogni linea contiene $2^K$ byte, i $K$ bit meno significativi dell'indirizzo costituiscono l'**Offset** (individuano il singolo byte dentro la linea), mentre tutti i bit restanti formano il **TAG**.
- **Esempio numerico (slide 20):**
  - CPU con bus indirizzi a **36 bit** (`A35..A0`).
  - Cache da **128 KB** organizzata in **512 linee** da **256 byte** ($256 = 2^8 \implies K = 8$).
  - **Offset:** $K = 8\text{ bit}$ (`A7..A0`).
  - **TAG:** $36 - 8 = 28\text{ bit}$ (`A35..A8`).
  - **Hardware richiesto:** **512 comparatori a 28 bit** operanti in parallelo.
- **Svantaggio:** quando tutte le linee sono occupate, per il principio di località temporale bisognerebbe rimuovere la linea presente da più tempo (o usata meno di recente), il che richiede contatori e ulteriore logica di confronto. L'elevato costo e consumo dei numerosi comparatori rende le cache fully-associative poco utilizzate (salvo piccole strutture specializzate come i TLB).

![Cache Fully-Associative](images/01_mem_p019.png)

### 2. Cache Direct-Mapped

Nella cache **direct-mapped**, gli $m$ bit meno significativi del TAG vengono estratti per formare l'**INDEX**, che identifica **univocamente** l'unica linea di cache in cui quell'indirizzo può essere memorizzato.

- **Esempio numerico (slide 22):**
  - CPU a **36 bit**, cache da **128 KB** con **512 linee** da **256 byte** ($512 = 2^9$).
  - **Offset:** $8\text{ bit}$ (`A7..A0`).
  - **INDEX:** $m = 9\text{ bit}$ (`A16..A8`), inviati a un **Decoder a 9 bit**.
  - **TAG:** $36 - 8 - 9 = 19\text{ bit}$ (`A35..A17`).
- **Pro:** richiede **1 solo decoder** e **1 solo comparatore** (estremamente semplice, veloce ed economica); non si pone mai il problema di scegliere quale linea rimpiazzare.
- **Contro:** **poco flessibile** — indirizzi diversi che condividono lo stesso INDEX collidono continuamente sulla stessa linea (*conflict miss*), anche se il resto della cache è vuoto.

![Cache Direct-Mapped](images/01_mem_p022.png)

### 3. Cache Set-Associative a $V$ vie

Le cache **set-associative** combinano i vantaggi delle due strategie precedenti:

- Come nelle direct-mapped, l'**INDEX** (decodificato da 1 solo decoder) individua univocamente un insieme (**set** / riga).
- Tuttavia, per ogni set esistono **$V$ vie (linee)** parallele (es. $V = 4$ vie nell'esempio delle slide).
- Mantenendo invariati i parametri dell'esempio precedente (INDEX a 9 bit, TAG a 19 bit, linee da 256 byte) con $V = 4$, la capacità totale della cache aumenta di un fattore $V$ ($128\text{ KB} \times 4 = 512\text{ KB}$).
- **Pro:** richiede sempre **1 solo decoder** ed è molto più flessibile di una direct-mapped (riduce drasticamente le collisioni).
- **Contro:** più complessa della direct-mapped perché richiede **$V$ comparatori** in parallelo e una politica di rimpiazzamento per decidere quale delle $V$ vie sostituire quando il set è pieno.

![Cache Set-Associative a V vie](images/01_mem_p023.png)

### Tabella riassuntiva delle architetture di Cache (esempio CPU 36 bit, linee da 256 B)

| Architettura | Offset | INDEX | TAG | Numero Decoder | Numero Comparatori | Scelta linea da rimpiazzare | Flessibilità / Collisioni |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Fully-Associative (512 linee, 128 KB) | 8 bit | 0 bit | 28 bit | 0 | 512 (a 28 bit) | Necessaria su tutte le 512 linee | Massima (nessuna collisione per index) |
| Direct-Mapped (512 linee, 128 KB) | 8 bit | 9 bit | 19 bit | 1 (9 bit) | 1 (a 19 bit) | Non necessaria (linea univoca) | Minima (alte collisioni a parità di INDEX) |
| Set-Associative ($V=4$, 512 set, 512 KB) | 8 bit | 9 bit | 19 bit | 1 (9 bit) | 4 (a 19 bit) | Necessaria tra le $V=4$ vie del set | Alta (ottimo compromesso costo/prestazioni) |

---

## 1.6 Politiche di rimpiazzamento, bit di stato, le 3 "C" e cache multilivello

### Politiche di rimpiazzamento

Quando un set (o l'intera cache fully-associative) è pieno e occorre caricare una nuova linea, la scelta della linea vittima (problema inesistente nelle direct-mapped) può seguire varie strategie:

- **Random:** scelta casuale; estremamente semplice da implementare in hardware ma sorprendentemente efficace nella pratica.
- **LRU (*Least Recently Used*):** rimpiazza la linea usata meno di recente, tracciata tramite contatori o strutture di stato (coerente con il principio di località temporale).
- Altre varianti (es. Pseudo-LRU, FIFO, ecc.).

### Bit di stato in ogni linea di cache

Oltre al TAG e ai dati, ogni linea di cache memorizza metadati di controllo fondamentali:

- **Dirty bit:** indica se la linea è stata modificata dalla CPU rispetto alla copia presente nel livello inferiore (nelle cache *write-back*). Se il dirty bit è `0`, al momento del rimpiazzamento la linea può essere semplicemente sovrascritta senza doverla riscrivere nel livello gerarchico inferiore.
- **Invalid bit (o Valid bit):** indica se la linea contiene dati validi. All'accensione o dopo un'invalidazione evita che la CPU utilizzi dati mai caricati e quindi privi di significato.

### Le 3 "C" dei Cache Miss

I fenomeni che causano un cache miss vengono classicamente classificati in tre categorie (le **3 "C"**):

| Categoria di Miss | Definizione e causa |
| --- | --- |
| **Compulsory** (*cold start* / *first-reference misses*) | Si verifica al **primo accesso** assoluto a qualunque blocco (linea) di memoria che non è mai stato caricato in cache. È inevitabile a meno di prefetching. |
| **Capacity** | La cache non è abbastanza grande da contenere tutti i blocchi necessari all'esecuzione del programma: il **working set** supera la capacità dell'intera cache, per cui un blocco viene scartato e poi richiamato subito dopo. |
| **Conflict** (*collision misses*) | Dovuto alle restrizioni di posizionamento delle cache non fully-associative (direct-mapped o set-associative): un numero di blocchi contemporaneamente utilizzati con lo **stesso INDEX** supera l'associatività $V$, costringendo a scartare blocchi che serviranno immediatamente dopo anche se esistono linee libere in altri set. |

### Cache a più livelli (L1, L2, L3)

Nei processori reali sono integrati direttamente sul chip più livelli di cache (**L1**, **L2**, **L3**) tra la CPU e la RAM:

- I livelli superiori (più vicini alla CPU, es. L1) sono più piccoli e più veloci e contengono tipicamente un sottoinsieme delle informazioni presenti nei livelli inferiori (più grandi ma più lenti).
- La presenza di più copie degli stessi dati in diversi livelli (e tra diversi core) introduce problemi di **coerenza della cache**, gestiti da appositi protocolli hardware (es. MESI/MOESI).
- Nei sistemi **multicore**, la cache di livello più basso (tipicamente **L3**, o L2 in architetture come Apple M2) è **condivisa (*shared*)** tra tutti i core.

![Cache a più livelli L1, L2, L3](images/01_mem_p026.png)

---

## 1.7 Casi di studio: Fetch del codice, Vettori, Matrici e Moltiplicazione tra Matrici

### Caso di studio I: Fetch del codice

Le istruzioni di un programma vengono prelevate dalla memoria a **indirizzi consecutivi**. Questo andamento regolare viene interrotto solo da salti condizionati o incondizionati (come le chiamate a funzione `JAL` e i ritorni `J R31`) o da interrupt; tuttavia, anche dopo aver modificato il Program Counter (PC), l'esecuzione riprende sequenzialmente dal nuovo indirizzo. Sia la località spaziale sia quella temporale risultano quindi molto forti; per questo motivo le CPU adottano tipicamente una **cache istruzioni (I-cache)** separata dalla **cache dati (D-cache)**.

Considerando un singolo livello di cache (slide 28):
1. Fetch a indirizzo `x` (`Istr. #1`): **Miss** → *line-fill* che porta in cache `I#1`, `#2`, `JAL`, `#4`.
2. `x+4` (`#2`): **Hit**.
3. `x+8` (`function() - JAL`): **Hit** (salta a `y`).
4. `y` (`Istr. #100`): **Miss** → *line-fill* che porta in cache `#100`, `#101`, `J R31`.
5. `y+4` (`#101`): **Hit**.
6. `y+8` (`return - J R31`): **Hit** (ritorna a `x+12`).
7. `x+12` (`Istr. #4`): **Hit** (era già stata caricata nel primo line-fill!).

![Caso di studio I: Fetch del codice](images/01_mem_p028.png)

> **Domanda aperta della slide 28:** *Esiste un modo (ragionevole) di scrivere codice per rendere inefficace la presenza di una cache?*  
> **Risposta:** In un programma ben strutturato è difficile rendere del tutto inefficace la I-cache, perché le istruzioni dentro ogni blocco base sono comunque contigue. Tuttavia, si può degradare sensibilmente l'efficacia della I-cache scrivendo codice con **chiamate a funzioni piccolissime sparse in indirizzi distanti** (o con chiamate indirette/virtuali molto frequenti), oppure eseguendo un **loop unrolling eccessivo** che fa superare al codice del ciclo la capacità della L1 I-cache (*capacity miss*), o ancora causando *conflict miss* posizionando funzioni richiamate alternativamente su indirizzi che mappano sullo stesso INDEX.

### Memorizzazione di vettori e matrici in memoria

- **Vettori (slide 29):** elementi consecutivi di un array sono memorizzati a indirizzi consecutivi (`x, x+1, x+2, ...`). L'**allineamento dei dati in memoria** è cruciale per le prestazioni e, in alcune architetture (come il processore didattico **DLX**), è addirittura indispensabile per eseguire accessi corretti.
- **Matrici (slide 30):** in C/C++ le matrici sono memorizzate in **row-major order** *(nota: la slide riporta il refuso "raw major order")*: a partire dalla prima riga, tutti gli elementi di una riga vengono collocati a indirizzi consecutivi, seguiti immediatamente dagli elementi della seconda riga e così via. Ad esempio, per una matrice di byte con 16 colonne, la riga 0 occupa gli indirizzi `x..x+15`, la riga 1 occupa `x+16..x+31`, la riga 2 inizia a `x+32`, la riga 3 a `x+48`.

![Memorizzazione delle matrici in Row Major Order](images/01_mem_p030.png)

### Caso di studio II: Accesso a un vettore

Scandendo un vettore sequenzialmente dall'elemento `0` a `N-1`, si verifica un **Miss** (con conseguente *line-fill*) solo sul primo elemento di ciascuna linea di cache, seguito da una serie di **Hit** per tutti gli altri elementi già caricati nella stessa linea.

> **Domanda aperta della slide 31:** *Nel caso di vettori sarebbe facile scrivere del codice che rende meno efficace lo sfruttamento della cache. Come?*  
> **Risposta:** È facilissimo: basta accedere al vettore con uno **stride (passo) grande**, maggiore o uguale alla dimensione di una linea di cache (es. `a[i * 64]` su array di byte con linee da 64 B), oppure con **accessi casuali** (es. tramite indici indiretti o *pointer chasing* su liste collegate allocate sparsamente). In tal modo ogni accesso genera un cache miss e si spreca l'intera banda del *line-fill*.

### Caso di studio III: Accesso a una matrice (per righe vs per colonne)

Assumendo per semplicità che una riga della matrice abbia la stessa dimensione di una linea di cache:

- **Accesso per righe (slide 34):** il primo elemento di ogni riga genera un **Miss** (*line-fill* dell'intera riga), mentre tutti i restanti elementi della stessa riga generano **Hit**. Ottimo sfruttamento della località spaziale.
- **Accesso per colonne (slide 35):** ogni elemento della colonna appartiene a una riga diversa, quindi genera un **Miss** (e un *line-fill* quasi del tutto inutilizzato). Poiché il numero di linee di cache è **finito**, se il numero di righe della matrice supera il numero di linee disponibili in cache, prima di completare la prima colonna le prime righe vengono **espulse** (*eviction*) per far spazio alle nuove; passando alla seconda colonna si verificano di nuovo solo **Miss** (*thrashing* continuo).

![Accesso a una matrice per righe](images/01_mem_p034.png)

### Caso di studio IV: Moltiplicazione tra matrici

La moltiplicazione tra matrici è un'operazione fondamentale in molti ambiti (primo fra tutti l'**Intelligenza Artificiale**), ma diventa critica per le cache quando le matrici sono grandi.

Date due matrici $A[M \times N]$ e $B[N \times P]$, il prodotto $C[M \times P]$ *(nota: la slide 36 contiene i refusi `B[§NxP]` e `C[MxN]` al posto di `B[NxP]` e `C[MxP]`)* è definito come:

$$C[i][j] = \sum_{k=0}^{N-1} A[i][k] \cdot B[k][j]$$

#### 1. Versione base (`IJK`)

```c
for (int i = 0; i < M; i++)
    for (int j = 0; j < P; j++)
        for (int k = 0; k < N; k++)
            C[i][j] += A[i][k] * B[k][j];
```

In questa versione, al variare del ciclo più interno `k`, la matrice `A` viene letta per righe (cache-friendly), ma la matrice `B` viene letta **per colonne** (`B[k][j]`). Se l'intera matrice `B` non riesce a stare in cache, si verificano continui **capacity miss**.

#### 2. Ottimizzazione tramite Loop Interchange (`IKJ`)

Invertendo i due cicli più interni (`k` e `j`), i valori di `C` vengono accumulati progressivamente accedendo sia a `B[k][j]` sia a `C[i][j]` **per righe**, mentre `A[i][k]` rimane costante nel ciclo interno. Il *working set* attivo si riduce drasticamente e la cache viene sfruttata molto meglio:

```c
for (int i = 0; i < M; i++)
    for (int k = 0; k < N; k++)
        for (int j = 0; j < P; j++)
            C[i][j] += A[i][k] * B[k][j];
```

#### Benchmark dei 6 possibili ordini dei cicli (slide 40)

Test eseguito su **MacBook Air M2**, compilato con `gcc -O0` (nessuna ottimizzazione del compilatore):

| Ordine dei cicli (*Loop order*) | Tempo di esecuzione `[sec]` | Note sull'accesso in memoria nel ciclo interno |
| --- | --- | --- |
| `IJK` | 5.1 | `B` acceduta per colonne (peggiore) |
| `IKJ` | 3.6 | `B` e `C` accedute per righe (migliore) |
| `KIJ` | 3.6 | `B` e `C` accedute per righe (migliore) |
| `KJI` | 3.7 | `A` e `C` accedute per colonne, ma `B[k][j]` fisso |
| `JKI` | 3.7 | `A` e `C` accedute per colonne, ma `B[k][j]` fisso |
| `JIK` | 5.1 | `B` acceduta per colonne (peggiore) |

#### 3. Ottimizzazione tramite Loop Tiling (o Loop Blocking)

Una strategia ancora più efficace consiste nel suddividere le matrici in sotto-blocchi (*tile* / *block*) di dimensioni tali da stare comodamente nella cache L1, riducendo il *working set* ai soli dati del blocco corrente. Si introducono tre cicli esterni sui blocchi (`iB, jB, kB`) e tre cicli interni (`i, j, k`):

```c
for (int iB = 0; iB < M; iB = iB + BLOCK_SIZE_i)
    for (int jB = 0; jB < P; jB = jB + BLOCK_SIZE_j)
        for (int kB = 0; kB < N; kB = kB + BLOCK_SIZE_k)
            for (int i = iB; i < iB + BLOCK_SIZE_i; i++)
                for (int j = jB; j < jB + BLOCK_SIZE_j; j++)
                    for (int k = kB; k < kB + BLOCK_SIZE_k; k++)
                        C[i][j] += A[i][k] * B[k][j];
```

![Strategia di Loop Tiling / Blocking](images/01_mem_p041.png)

#### Risultati sperimentali del Loop Tiling (slide 44)

- **Piattaforma:** MacBook Air con processore **Apple M2**, 16 GB RAM, compilazione con `gcc -O0`.
- **Cache (dati stimati non ufficiali online):** L1 Data Cache 128 KB (linee da 128 byte, 8-way set-associative), L2 16 MB *shared*.
- **Dimensione matrici (interi):** $A[512 \times 1024]$, $B[1024 \times 512] \rightarrow C[512 \times 512]$.

| Configurazione blocchi `[i, j, k]` | Tempo di esecuzione | Speed-up |
| --- | --- | --- |
| `[1, 1, 1]` (peggior risultato) | $\approx 1.96\text{ s}$ | $1.00\times$ (baseline) |
| `[128, 512, 32]` (miglior risultato) | $\approx 0.54\text{ s}$ | **$\approx 3.63\times$** |

![Benchmark Loop Tiling su Apple M2](images/01_mem_p044.png)

> **Osservazione conclusiva:** il *loop tiling* rende l'accesso ai dati molto più *cache-friendly*, ma la cache è solo uno degli aspetti da considerare nei sistemi accelerati. Ad esempio, in presenza di unità **SIMD**, la disposizione per colonne dei dati nella matrice `B` non è comunque ottimale per il caricamento vettoriale (dove spesso conviene trasporre o impacchettare `B` in memoria).

---

# Parte 2 — Principles of Image Acquisition and 3D Sensing

*(Riferimento: `1.2 - Principles of image acquisition and 3D sensing.pdf`, 30 slide)*

## 2.1 Introduzione, telecamere e pixel

Le telecamere sono dispositivi di acquisizione (*sensing*) ubiquitari, impiegati in moltissimi campi applicativi come **robotica**, **realtà aumentata (AR)** e **guida autonoma**. L'elaborazione massiva richiesta dagli algoritmi di visione artificiale e dalle reti neurali necessita quasi sempre di **tecniche di calcolo parallelo**, un requisito ulteriormente aggravato al crescere del **frame rate** (numero di immagini acquisite al secondo, ad esempio **30+ FPS**).

### Funzionamento di una telecamera

Una telecamera agisce essenzialmente come un **convertitore analogico-digitale** tra la scena reale (analogica) e l'immagine digitale:

- Attraverso una **lente**, raccoglie la luce emessa o riflessa da ogni punto della scena e la concentra su una griglia di minuscole aree fotosensibili (**pixel**) presenti su un piccolo sensore d'immagine (ad esempio, il sensore **Aptina/ON da 1/3"** ha una diagonale di appena **$\approx 6\text{ mm}$**).
- Ogni pixel converte l'intensità luminosa ricevuta in uno o più valori discreti, tipicamente a **8 bit** nell'intervallo **$[0, 255]$**.

![Funzionamento di una telecamera: lente e sensore](images/02_img_p003.png)

### Immagini e Pixel

Un pixel collocato alle coordinate $(x, y)$ può essere rappresentato da:
- **1 valore a 8 bit** → immagine **monocromatica / in scala di grigi (*monochrome / greyscale*)**;
- **3 valori a 8 bit** → immagine **a colori (*color / RGB*)**;
- **più di 3 valori a 8 bit** → immagine **multispettrale (*multi-spectral*)**.

- Riferimento immagine della slide 4: https://www.pexels.com/photo/red-panda-perching-on-tree-during-daytime-146102/

![Immagine e composizione dei pixel](images/02_img_p004.png)

---

## 2.2 Rolling Shutter vs Global Shutter

La fase di acquisizione dei pixel di un frame può avvenire secondo due tecnologie distinte:

| Tecnologia | Modalità di acquisizione | Effetti su scene dinamiche | Diffusione |
| --- | --- | --- | --- |
| **Rolling Shutter** | Progressiva, riga per riga, dal pixel in alto a sinistra ($t_0$) a quello in basso a destra ($t_0 + \Delta$) | Genera **artefatti geometrici** (es. deformazione delle pale di un ventilatore) in presenza di oggetti in movimento o di *ego-motion* della camera | Meno diffusa oggi ma ancora utilizzata (soprattutto in sensori economici/consumer) |
| **Global Shutter** | **Simultanea** per tutti i pixel del sensore nello stesso istante | Nessuna distorsione geometrica dovuta a differenze temporali di esposizione tra righe | Oggi è lo standard **mainstream** (specie in robotica e visione industriale) |

- Fonte di riferimento della slide 5: https://www.flir.com/

![Rolling Shutter vs Global Shutter](images/02_img_p005.png)

---

## 2.3 Spettro elettromagnetico, percezione del colore e tipologie di sensori

### Lo spettro visibile

I segnali elettromagnetici coprono uno spettro amplissimo (onde radio, microonde, infrarosso, luce visibile, ultravioletto, raggi X, raggi gamma). Tuttavia, l'occhio umano percepisce solo una minuscola porzione chiamata **spettro visibile**, compresa tra **400 nm e 700 nm** (dal violetto a ~400 nm, blu ~450 nm, ciano ~475 nm, verde ~550 nm, giallo ~580 nm, arancione ~600 nm, fino al rosso ~700 nm).

![Spettro elettromagnetico e luce visibile](images/02_img_p006.png)

### Percezione del colore

Il colore percepito dall'occhio umano corrisponde esclusivamente alla componente dello spettro visibile **riflessa** da uno specifico materiale (ad esempio il rosso per una mela, il verde per una foglia), mentre le altre lunghezze d'onda vengono assorbite.

![Percezione del colore nello spettro visibile](images/02_img_p007.png)

### Formazione di immagini Greyscale, Color e Multispectral

I sensori di immagine possono raccogliere:
- **Tutte le componenti luminose** dello spettro visibile insieme → immagini **greyscale / monochrome**;
- **3 bande spettrali (R, G, B)** → immagini **a colori**;
- **4 o più bande spettrali** → dispositivi **multispettrali**, capaci di estrarre molta più informazione dalla scena rispetto a una normale camera RGB. Sono molto utili in campi come **agricoltura di precisione**, **medical imaging** e **controllo/ispezione di qualità**.

- Risorsa di riferimento della slide 8: http://digital.ni.com/public.nsf/allkb/8AAAE9435D30CEB886256F80007A39AD

---

## 2.4 Filtro di Bayer, deBayering (demosaicing) ed esercizio svolto

### Il filtro di Bayer (*Bayer Filter*)

Anziché impiegare tre sensori separati (uno per ciascuna banda R, G, B, soluzione costosa e ingombrante), nella maggior parte delle telecamere a colori si utilizza **un singolo sensore d'immagine** dotato di **microlenti** e di un mosaico ciclico di filtri colore **Rosso (R), Verde (G) e Blu (B)** noto come **filtro di Bayer** (pattern $2 \times 2$ con due filtri verdi — per rispecchiare la maggiore sensibilità dell'occhio umano al verde — uno rosso e uno blu).

Conseguenza fondamentale:
- Ogni singolo pixel misura fisicamente **una sola componente cromatica** (R, G oppure B).
- Le altre **2 componenti su 3** vengono sempre ricostruite tramite **interpolazione** dei pixel adiacenti secondo uno schema ciclico, operazione chiamata **deBayering** (o *demosaicing*).
- Di conseguenza, il colore ottenuto ha un'**accuratezza ridotta** rispetto a una misura diretta.

![Filtro di Bayer su singolo sensore](images/02_img_p010.png)

### I tre schemi ricorrenti di deBayering

Per ricostruire la terna `[R, G, B]` di ciascun pixel si applicano tre schemi di interpolazione a seconda del colore effettivamente misurato nel pixel centrale:

| Tipo di pixel nel mosaico Bayer | Componente misurata direttamente | Componenti interpolate dai vicini |
| --- | --- | --- |
| **Pixel R** | `R` (valore diretto del pixel) | `G` = media dei **4 vicini ortogonali** (su, giù, sx, dx); `B` = media dei **4 vicini diagonali** |
| **Pixel G** | `G` (valore diretto del pixel) | `R` = media dei **2 vicini** (verticali o orizzontali a seconda della riga); `B` = media degli altri **2 vicini** (orizzontali o verticali) |
| **Pixel B** | `B` (valore diretto del pixel) | `G` = media dei **4 vicini ortogonali** (su, giù, sx, dx); `R` = media dei **4 vicini diagonali** |

![I tre schemi di interpolazione del deBayering](images/02_img_p012.png)

### Esempio reale: immagini raw del rover NASA Perseverance su Marte

Le immagini raw acquisite dal rover **NASA Perseverance** su Marte mostrano chiaramente, ingrandendo l'immagine prima del demosaicing, il tipico pattern a scacchiera del filtro di Bayer.
- Archivio immagini NASA citato nelle slide: https://mars.nasa.gov/mars2020/multimedia/raw-images/

![Zoom su immagine raw con pattern Bayer di NASA Perseverance](images/02_img_p014.png)

### Telecamera a colori o monocromatica?

- **A colori:** indispensabile quando l'informazione cromatica è discriminante (es. selezione e smistamento di frutta o verdura in base al grado di maturazione).
- **Monocromatica:** poiché nelle camere a colori 2 canali su 3 sono interpolati (riducendo nitidezza e accuratezza geometrica), in applicazioni di **metrologia** (misure di precisione su componenti meccanici, ispezione industriale) una **camera monocromatica** rappresenta spesso la scelta più appropriata.

---

### Esercizio svolto: DeBayering con soli interi e operazioni aritmetico/logiche (slide 16)

**Traccia:** *Descrivere come eseguire il deBayering (demosaicing) utilizzando solo dati interi e operazioni aritmetico/logiche. A tale scopo, è necessario calcolare la media di due o quattro pixel, ciascuno nell'intervallo $[0, 255]$:*
- *i) due pixel: `67, 188`*
- *ii) quattro pixel: `67, 188, 245, 177`*

**Soluzione dettagliata:**

Poiché la divisione intera per una potenza di 2 ($2^k$) corrisponde a uno **shift logico a destra di $k$ bit (`>> k`)**, possiamo calcolare la media senza mai usare divisioni costose né numeri in virgola mobile, prestando però attenzione alla **dimensione dei registri** (per evitare overflow durante la somma) e all'**arrotondamento**.

1. **Caso i) Media di 2 pixel (`67` e `188`):**
   - La somma massima di due byte unsigned è $255 + 255 = 510$, che richiede **9 bit** (quindi in C/hardware usiamo un intero a 16 bit, es. `uint16_t`).
   - Somma: $67 + 188 = 255 = \texttt{0000\,0000\,1111\,1111}_2$.
   - **Senza arrotondamento (troncamento):** `(67 + 188) >> 1 = 255 >> 1 = 127` (valore esatto: $127.5$).
   - **Con arrotondamento al più vicino (consigliato):** si somma `1` ($= 2^{1-1}$) prima dello shift:  
     `(67 + 188 + 1) >> 1 = 256 >> 1 = 128`.
   - *(Nota: nelle istruzioni SIMD SSE, l'istruzione `_mm_avg_epu8(a, b)` calcola esattamente `(a + b + 1) >> 1` in un singolo ciclo senza overflow!)*

2. **Caso ii) Media di 4 pixel (`67`, `188`, `245`, `177`):**
   - La somma massima di quattro byte unsigned è $4 \times 255 = 1020$, che richiede **10 bit** (anche qui basta un `uint16_t`).
   - Somma: $67 + 188 + 245 + 177 = 677 = \texttt{0000\,0010\,1010\,0101}_2$.
   - **Senza arrotondamento (troncamento):** `(67 + 188 + 245 + 177) >> 2 = 677 >> 2 = 169` (valore esatto: $677 / 4 = 169.25$).
   - **Con arrotondamento al più vicino:** si somma `2` ($= 2^{2-1}$) prima dello shift:  
     `(67 + 188 + 245 + 177 + 2) >> 2 = 679 >> 2 = 169` (poiché $0.25 < 0.5$, arrotonda comunque a `169`).

---

## 2.5 Event Cameras

Negli ultimi anni le **event cameras** (camere neuromorfiche / a eventi) si sono affermate come un nuovo paradigma di acquisizione visiva:

- Anziché acquisire frame completi a intervalli fissi, ogni pixel cattura in modo asincrono e continuo le **variazioni di luminosità** nella scena.
- Il flusso di output (*event stream*) consiste in un'informazione binaria per ciascun evento $(x, y, t, p)$: **incremento** o **decremento** di luminosità (spesso visualizzati in rosso e blu).
- Video dimostrativo del confronto tra camera convenzionale e event camera (disco rotante): https://www.youtube.com/watch?v=LauQ6LWTkxM&t=30s
- Tutorial di riferimento (D. Scaramuzza, UZH): https://rpg.ifi.uzh.ch/docs/scaramuzza/2019.07.11_Scaramuzza_Event_Cameras_Tutorial.pdf

![Confronto tra camera convenzionale ed event camera](images/02_img_p018.png)

### Vantaggi e vincoli rispetto alle telecamere convenzionali

| Aspetto | Event Camera | Telecamera convenzionale (frame-based) |
| --- | --- | --- |
| Risoluzione temporale | Al **microsecondo** (latenza bassissima) | Limitata dal frame rate (es. 30–120 FPS, decine di ms) |
| Motion blur | **Assente** (non integra su un tempo di esposizione fisso) | Presente con oggetti veloci o camera in movimento |
| Dynamic range | **Molto più elevato** | Più limitato (rischio saturazione / sottoesposizione) |
| Consumo energetico | **Basso consumo** | Più elevato (acquisisce anche pixel statici ridondanti) |
| Densità dei dati | Dati **sparsi** (solo dove cambia la luminosità) | Dati **densi** (ogni pixel ha un valore ad ogni frame) |
| Elaborazione | Metodi *learning-based* abilitano *depth perception* e *pose estimation* al microsecondo, ma con **vincoli di sparsità dei dati** e **requisiti computazionali** specifici | Ampio ecosistema consolidato di algoritmi e reti neurali |

---

## 2.6 3D Sensing: Stereo Vision, Active Stereo Triangulation e Time-of-Flight (ToF)

Il **3D sensing** ha l'obiettivo di inferire la **geometria tridimensionale** della scena osservata per ottenere una **point cloud** (nuvola di punti 3D). È una tecnologia cardine per la **navigazione autonoma** (es. https://waymo.com/), la **realtà aumentata** e la **robotica**.

![3D sensing con telecamere e point cloud](images/02_img_p022.png)

### 1. Visione Stereoscopica (*Stereo Vision*)

Le telecamere standard/RGB (ed anche le event cameras) consentono la ricostruzione 3D tramite strategie come la **stereo vision** o la *monocular depth perception* (impiegata ad esempio anche sui rover su Marte).

Nella **stereo vision**:
1. Due telecamere osservano la stessa scena da due punti di vista separati da una distanza nota (*baseline* $b$).
2. Si cercano le **corrispondenze** tra i punti dell'immagine sinistra e dell'immagine destra; la differenza di posizione orizzontale è la **disparità** $d$.
3. Dall'insieme delle disparità si costruisce la **disparity map**, dalla quale si ricava direttamente la **point cloud** 3D.

![Stereo vision: disparity map e ricostruzione 3D](images/02_img_p024.png)

### 2. Active Stereo Triangulation

Per superare le difficoltà di trovare corrispondenze su superfici prive di texture, si può sostituire una delle due camere con un emettitore ottico attivo (es. un **emettitore laser** o un proiettore di pattern IR noto) a distanza di *baseline* $b$ dalla telecamera.

La profondità $Z$ di un punto della scena si calcola per **triangolazione** come:

$$Z = \frac{b \cdot f}{d}$$

dove:
- $b$ è la **baseline** (distanza tra emettitore e telecamera);
- $f$ è la **lunghezza focale** (*focal length*) della telecamera;
- $d$ è la **disparità** misurata sul sensore.

![Active stereo triangulation: geometria e formula](images/02_img_p025.png)

#### Applicazioni notevoli di Active Stereo
- **Microsoft Kinect 1:** proietta sulla scena un **pattern 2D infrarosso noto** (punti pseudo-casuali); la telecamera IR osserva la deformazione del pattern e calcola la profondità per triangolazione.
- **Robot aspirapolvere:** utilizzano moduli di active stereo per mappare gli ambienti domestici ed evitare ostacoli.
- **Apple Face ID / Face unlock:** si basa sullo stesso principio tecnologico del Kinect 1, proiettando una griglia di punti infrarossi sul volto per ricavarne una mappa di profondità / point cloud 3D accurata e robusta ai tentativi di spoofing con foto 2D.

![Microsoft Kinect 1: proiezione pattern 2D](images/02_img_p026.png)

![Apple Face ID basato su active stereo](images/02_img_p028.png)

### 3. Sensori di profondità attivi e principio Time-of-Flight (ToF)

Sebbene le telecamere siano economiche e ad alta risoluzione, presentano alcune limitazioni (dipendenza da illuminazione, baseline, calcolo delle corrispondenze). La geometria 3D può essere acquisita anche tramite **sensori dedicati**, come i **LiDAR** (es. integrati su iPhone — https://apple.com/ — o sui veicoli autonomi Waymo — https://waymo.com/), la maggior parte dei quali si basa sul principio del **Time-of-Flight (ToF)**.

- La velocità della luce nel vuoto/aria è circa **$v = c \approx 300\,000\text{ km/s} = 3 \times 10^8\text{ m/s}$** *(nota: la slide 30 riporta il refuso "300000 m/s" al posto di "300000 km/s"; il tempo indicato subito dopo, **$\approx 3.34\text{ ns}$ per percorrere 1 metro**, conferma esattamente $3 \times 10^8\text{ m/s}$, poiché $1 / (2.9979 \times 10^8) \approx 3.3356\text{ ns}$!)*.
- Misurando tramite un clock ad altissima precisione il tempo di volo impiegato da un impulso (es. un impulso laser emesso da un **emettitore** e rilevato da un **ricevitore** dopo il rimbalzo sull'oggetto), si stima la distanza:

$$Z = v \cdot t$$

dove $t$ (come indicato nello schema della slide 30, che riporta $t$ sul percorso di andata e $t$ sul percorso di ritorno) è il **tempo di sola andata**, pari a metà del tempo totale di andata e ritorno misurato ($t = t_{\text{round-trip}} / 2$).

![Principio Time-of-Flight e LiDAR](images/02_img_p030.png)

---

# Parte 3 — Field Programmable Gate Array (FPGA)

*(Riferimento: `1.3 - Field Programmable Gate Array (FPGA).pdf`, 64 slide)*

## 3.1 Introduzione ed evoluzione storica delle FPGA

I sistemi di elaborazione convenzionali (**CPU** e **GPU**) offrono al programmatore un'**architettura hardware fissa** che viene utilizzata scrivendo software. Al contrario, nei dispositivi **FPGA (*Field Programmable Gate Array*)**, **l'architettura di elaborazione stessa è definita dal progettista via software** in base alle specifiche esigenze del problema.

Questa differenza sostanziale comporta un maggiore impegno iniziale (progettazione dell'architettura hardware ed eventuale sviluppo software), ma consente di realizzare piattaforme su misura con **significativi vantaggi in termini di prestazioni e consumi energetici**. Tutte le fasi di sviluppo si svolgono al calcolatore tramite linguaggi dedicati (**HDL** come VHDL/Verilog) o linguaggi ad alto livello (**C/C++ con HLS**) e compilatori che generano la descrizione dell'hardware.

### Evoluzione storica (slide 3)

Le FPGA rappresentano l'evoluzione dei primi dispositivi elettronici integrati:

| Decennio | Generazione tecnologica | Caratteristiche principali | Esempi storici |
| --- | --- | --- | --- |
| **1970s** | Logica discreta e SSI/MSI/LSI | Porte logiche, flip-flop, contatori, memorie discrete | 74LS00 (NAND), 74LS74 (Flip-Flop) |
| **1980s** | Dispositivi programmabili | PROM, EPROM, PAL, PLA, PLD | Intel 2716 EPROM (1977), Lattice ispLSI PLD (anni '80) |
| **1990s** | CPLD e prime FPGA | Prime architetture riconfigurabili complesse | Xilinx XC9500 (CPLD, 1995), Altera FLEX 10K (FPGA, 1996) |
| **2000s** | FPGA a elevata integrazione | Milioni di porte equivalenti, moduli DSP dedicati, Block RAM | Xilinx Virtex-4 (2004), Altera Stratix II (2005) |
| **2010s** | FPGA moderne | Transceiver seriali ad alta velocità, ampie risorse memoria e DSP | Xilinx Kintex-7 (2012), Intel/Altera Arria 10 (2014) |
| **2020s** | FPGA di ultima generazione | Accelerazione AI/ML, high-speed I/O ($\ge 112\text{G}$), HBM, architettura chiplet | Xilinx Versal ACAP (2020), Intel Agilex (2021) |

![Evoluzione storica delle FPGA](images/03_fpga_p003.png)

### Caratteristiche distintive delle FPGA

- Composte da **CLB (*Configurable Logic Blocks*)** interconnessi, programmabili e **riprogrammabili sul campo** (teoricamente "infinite" volte).
- Relativamente poco costose (nelle fasce entry-level), con **rapido time-to-market**.
- Supportate da linguaggi **HDL** (VHDL, Verilog) e **HLS** (C/C++).
- Ideali per **prototipazione rapida** (anche per lo sviluppo e il testing di nuove CPU) e per **dispositivi a basso consumo**.
- Offrono un **elevato livello di astrazione**: permettono di implementare in hardware non solo reti logiche tradizionali, ma interi **algoritmi**, descrivendone il comportamento anziché la struttura a livello di porte.

---

## 3.2 Architettura interna: CLB, Slice, Logic Cell, LUT, BRAM, DSP e I/O

Una FPGA integra sul silicio diversi moduli specializzati:
- Un numero molto elevato di **CLB (*Configurable Logic Blocks*)**;
- Memoria RAM interna distribuita in blocchi: **Block RAM (BRAM)**;
- **Blocchi di I/O** lungo il perimetro del chip;
- Moduli aritmetici dedicati: **sommatori e moltiplicatori / DSP**;
- Una fitta rete di **interconnessioni programmabili**.

![Moduli principali interni di una FPGA](images/03_fpga_p006.png)

### Gerarchia dei CLB: Logic Cell → Slice → CLB

1. **Logic Cell (LC) — l'elemento base (slide 9):**
   - **LUT (*Look-Up Table*):** una rete combinatoria completamente programmabile (es. ingressi `A, B, C, D` → uscita `LUT_OUT`). Può anche essere configurata come **shift-register** oppure come piccola memoria (**distributed RAM**).
   - **Flip-Flop D (FFD):** dotato di segnali `SET`, `RES`, `CLK` per memorizzare lo stato (logica sequenziale).
   - **MUX:** controllato dal segnale di configurazione `SEL`, sceglie se portare in uscita `OUT` il segnale combinatorio diretto della LUT oppure quello registrato dal FFD.

   ![Struttura di una Logic Cell (LC)](images/03_fpga_p009.png)

2. **Funzioni combinatorie e Look-Up Table (slide 10):**
   - Una LUT può realizzare **qualsiasi funzione combinatoria** di $n$ ingressi semplicemente memorizzando i $2^n$ bit della sua **tabella di verità** (e viceversa). Ad esempio, per 3 ingressi $(A, B, C)$ bastano 8 bit di configurazione per implementare una rete di porte NOT/AND/OR qualsiasi. *(Nota: nella tabella illustrativa della slide 10 l'ultima colonna mostra un esempio didattico di mappatura tabella → LUT).*

   ![Funzioni combinatorie e Look-Up Table](images/03_fpga_p010.png)

3. **Slice e CLB (slide 11–12):**
   - Più Logic Cell (es. `LC #1`, `LC #2`) vengono raggruppate per formare uno **Slice**.
   - Più Slice (es. `Slice #1`, `Slice #2`) vengono raggruppati per formare un **CLB (*Configurable Logic Block*)**.

   ![CLB come combinazione di Slice e Logic Cell](images/03_fpga_p012.png)

### Connessioni programmabili e moduli addizionali

- **Routing e ritardi (slide 13):** le interconnessioni configurabili tra i CLB sono molto numerose ma **non infinite**; possono sorgere problemi di *routing* e differenze nei ritardi di propagazione tra percorsi corti e percorsi lunghi attraverso il chip.
- **Moduli addizionali (slide 14):** tra le colonne di CLB sono intercalate colonne di **Block RAM (BRAM)** e di **moltiplicatori / DSP**.

![CLB, interconnessioni, BRAM e DSP](images/03_fpga_p014.png)

### Block RAM (BRAM)

- Piccole memorie interne dotate tipicamente di **1 porta di lettura e 1 porta di scrittura**, spesso **divisibili** (es. una BRAM da 36 Kb divisibile in due BRAM da 18 Kb).
- **Perché tante piccole memorie invece di una sola memoria grande?** Una singola memoria condivisa avrebbe poche porte e sarebbe un collo di bottiglia; disporre di centinaia/migliaia di BRAM indipendenti consente **accessi multipli simultanei in lettura e scrittura**, requisito essenziale per ottenere un **elevato parallelismo**.

### Moltiplicatori / DSP (*Digital Signal Processor*)

- Sebbene qualsiasi operazione aritmetica possa essere sintetizzata usando CLB, esistono blocchi hardware dedicati (**DSP**) per operazioni molto frequenti come **Multiply-and-Add** ($P = A \times B + \text{acc}$).
- Sono configurabili via software come ogni altra risorsa FPGA e risultano **molto più veloci** ed efficienti rispetto a logiche equivalenti costruite con CLB.

![Schema di un modulo Moltiplicatore / DSP](images/03_fpga_p016.png)

### Blocchi di I/O

- Le FPGA dispongono di un altissimo numero di pin per scambiare dati con l'esterno → **I/O parallelo ad altissima banda (*high-bandwidth*)**.
- Ciascun pin è configurabile individualmente durante il progetto secondo **specifiche elettriche diverse** (es. standard a 3.3 V su un banco e 1.8 V su un altro), riducendo o eliminando componenti esterni come gli adattatori di livello elettrico. *(Nota: la slide 18 riporta il titolo "Blocchi di I/O 1/2" per refuso anziché "2/2").*

![Blocchi di I/O configurabili](images/03_fpga_p017.png)

### Esempio di soluzione con approccio FPGA (slide 19)

Combinando e interconnettendo CLB, BRAM, DSP e I/O si possono mappare in parallelo sulla stessa FPGA tutti i sottosistemi di un'applicazione complessa — ad esempio il controllo di un **braccio robotico** con moduli hardware dedicati e concorrenti per *Trajectory generation*, *Motor control (PWM)*, *Sensor processing*, *Safety & I/O* e *Communication*.

![Esempio di controllo braccio robotico su FPGA](images/03_fpga_p019.png)

---

## 3.3 Tecnologie di configurazione e confronto tra famiglie commerciali

I produttori di FPGA si differenziano principalmente per la **struttura dei CLB** e per la **tecnologia utilizzata per memorizzare la configurazione delle connessioni e delle LUT** (slide 7–8):

| Tecnologia | Meccanismo di programmazione | Riconfigurabile | Volatile | Uso tipico | Vantaggio principale | Svantaggio principale |
| --- | --- | --- | --- | --- | --- | --- |
| **Fusibili (Antifuse)** | Programmazione ad alta tensione che crea un collegamento permanente | No | No | Applicazioni ad alta affidabilità (spazio, militare) | Molto robusta (immune a radiazioni/disturbi) | Non riconfigurabile |
| **Memorie Flash** | Scrittura in celle Flash (interne o esterne) | Sì (più volte) | No | FPGA a basso/medio costo e generiche | Mantiene la configurazione all'accensione (*instant-on*) | Numero limitato di cicli di riscrittura (comunque sufficienti per uso tipico) |
| **Memorie SRAM** | Caricamento della configurazione in celle SRAM interne | Sì (illimitatamente) | Sì (persa allo spegnimento) | FPGA ad alte prestazioni | Riconfigurazione molto veloce e illimitata | Richiede il caricamento della configurazione (da memoria esterna) ad ogni accensione |

### Esempio 1: FPGA low-cost (2010) — Xilinx Spartan-6 (slide 20)

| Risorsa | XC6SLX4 | XC6SLX9 | XC6SLX16 | XC6SLX45 | XC6SLX75 |
| --- | --- | --- | --- | --- | --- |
| CLB LUT | 3,840 | 9,152 | 14,579 | 43,661 | 74,637 |
| CLB Flip-Flop (FFD) | 4,800 | 11,440 | 38,064 | 54,576 | 93,296 |
| Distributed RAM | 75 Kb | 90 Kb | 136 Kb | 401 Kb | 692 Kb |
| Block RAM (36 Kb) | 8 | 16 | 32 | 58 | 132 |
| Block RAM totale | 288 Kb | 576 Kb | 1.1 Mb | 2.1 Mb | 4.6 Mb |
| DSP (18×18) | 8 | 16 | 32 | 58 | 132 |

### Esempio 2: FPGA low-cost (2026) — AMD Spartan UltraScale+ (slide 21)

| Risorsa | SU10P | SU35P | SU65P | SU100P | SU200P |
| --- | --- | --- | --- | --- | --- |
| CLB LUT | 5,000 | 16,320 | 30,000 | 46,080 | 99,840 |
| CLB Flip-Flop (FFD) | 10,000 | 32,640 | 60,000 | 92,160 | 199,680 |
| Distributed RAM | 0.1 Mb | 0.2 Mb | 0.6 Mb | 0.9 Mb | 2.0 Mb |
| Block RAM (36 Kb) | 48 | 48 | 108 | 144 | 192 |
| Block RAM totale | 1.7 Mb | 1.7 Mb | 3.8 Mb | 5.1 Mb | 6.8 Mb |
| DSP (27×18) | 24 | 48 | 144 | 144 | 384 |

### Esempio 3: FPGA high-end (2026) — AMD Virtex UltraScale+ (slide 22)

| Risorsa | VU3P | VU5P | VU7P | VU9P | VU13P |
| --- | --- | --- | --- | --- | --- |
| CLB LUT | 394k | 601k | 788k | 1,182k | 1,728k |
| CLB Flip-Flop (FFD) | 788k | 1,201k | 1,576k | 2,364k | 3,456k |
| Distributed RAM | 12.0 Mb | 18.3 Mb | 24.1 Mb | 36.1 Mb | 48.3 Mb |
| Block RAM (36 Kb) | 890 | 1,260 | 1,770 | 2,660 | 3,310 |
| Block RAM totale | 25.3 Mb | 36.0 Mb | 50.6 Mb | 75.9 Mb | 94.5 Mb |
| UltraRAM | 90.0 Mb | 132.2 Mb | 180.0 Mb | 270.0 Mb | 360.0 Mb |
| DSP48E2 | 2,280 | 3,474 | 4,560 | 6,840 | 12,288 |

---

## 3.4 Frequenza di clock, data rate video, blanking e parallelismo

A causa della loro flessibilità e delle interconnessioni programmabili, le FPGA non possono raggiungere frequenze di clock superiori a **qualche centinaio di MHz** (contro i diversi GHz di CPU e GPU).

**Come fanno a essere competitive?** Configurando l'hardware per sfruttare al massimo il **parallelismo**: in tal modo ottengono prestazioni eccellenti anche a frequenze limitate, **riducendo drasticamente il consumo di energia**.

### Data rate di telecamere monocromatiche (8 bit/pixel @ 30 FPS) (slide 25)

| Formato | Risoluzione | Byte per frame | Data rate | Frequenza pixel (1 B/ciclo) |
| --- | --- | --- | --- | --- |
| **VGA** | $640 \times 480$ | 307,200 B | 9.2 MB/s (0.074 Gbps) | 9.2 MHz (1 B ogni 108 ns) |
| **HD** | $1280 \times 720$ | 921,600 B | 27.6 MB/s (0.22 Gbps) | 27.6 MHz (1 B ogni 36 ns) |
| **Full HD** | $1920 \times 1080$ | 2,073,600 B | 62.2 MB/s (0.50 Gbps) | 62.2 MHz (1 B ogni 16 ns) |
| **4K UHD** | $3840 \times 2160$ | 8,294,400 B | 248.8 MB/s (1.99 Gbps) | 248.8 MHz (1 B ogni 4.02 ns) |

### Blanking e parallelizzazione del flusso pixel

- **Blanking (slide 26):** in un sensore video reale, il tempo totale del frame $T_{\text{frame}}$ include sia il tempo dei pixel attivi (*Active pixels*) sia gli intervalli di **blanking** (usati anche per regolare il frame rate). Pertanto, durante la finestra attiva, la frequenza reale di arrivo dei pixel è **ancora più alta** rispetto al valore medio riportato in tabella.
- **Parallelizzazione dei pixel (slide 27):** per sostenere l'aumento di risoluzione senza superare la frequenza massima della FPGA, invece di elaborare **1 pixel per ciclo** a frequenza $4f$ (periodo $T$), si elaborano **4 pixel in parallelo per ciclo** con un clock a frequenza **$f$** (periodo $4T$), mantenendo invariato il *throughput* con un clock 4 volte più lento.

![Tempo frame e intervalli di Blanking](images/03_fpga_p026.png)

![Parallelizzazione 4 pixel per ciclo a frequenza f](images/03_fpga_p027.png)

---

## 3.5 Flussi di progettazione: HDL, HLS, Soft-core CPU, SoC FPGA ed Evaluation Boards

### Linguaggi HDL vs High Level Synthesis (HLS)

Una rete logica opera in modo **intrinsecamente parallelo** su segnali multipli contemporanei, mentre i linguaggi di programmazione convenzionali (es. C con `while(1)`) descrivono l'esecuzione **sequenziale** di singole istruzioni.

1. **HDL (*Hardware Description Language* — VHDL, Verilog):**
   - Standardizzati **IEEE**, modellano direttamente il **parallelismo intrinseco** e i **ritardi** dell'hardware.
   - Usati per progettare FPGA, ASIC e processori.
   - Livello di astrazione limitato: occorre descrivere una struttura coerente con la rete logica desiderata.
   - **Flusso di sviluppo (tutto eseguito al calcolatore):**
     1. *Design Entry* (scrittura del codice HDL);
     2. *Simulazione* (verifica funzionale tramite forme d'onda);
     3. *Sintesi, Place & Route e Mapping su FPGA* → generazione del **bitstream** (il file binario di configurazione che definisce la struttura e il comportamento della FPGA). **Per una specifica FPGA, la dimensione del bitstream è sempre costante**, indipendentemente da quanta logica si usa.

   ![Flusso di progettazione con linguaggi HDL](images/03_fpga_p031.png)

2. **HLS (*High Level Synthesis*):**
   - Basata su linguaggi convenzionali (**C/C++**) arricchiti da direttive (`#pragma`).
   - Il compilatore HLS traduce la descrizione comportamentale C/C++ in codice RTL (es. VHDL/Verilog), dal quale si genera il bitstream quasi senza intervento manuale.
   - Garantisce **maggiore velocità di progettazione** e più alto livello di astrazione.

   ![Flusso di progettazione con High Level Synthesis (HLS)](images/03_fpga_p033.png)

### Multitasking, Soft-core CPU e SoC FPGA

- Una singola FPGA non deve essere dedicata a un solo task: può ospitare contemporaneamente elaborazioni non correlate (es. *Image processing* + *Engine control*) e persino **soft-core CPU** (processori implementati usando i CLB della FPGA).
- **SoC FPGA (slide 35):** integrano nello stesso chip un **Processing System (PS)** hard-core (CPU ARM Cortex, cache, periferiche UART/I2C/SPI/GPIO, timer, interrupt, DMA, controller memoria DDR, capace di eseguire un sistema operativo come Linux) e una **Programmable Logic (PL)** (CLB, BRAM, DSP), collegati da bus interni ad alta banda e connessi a DDR4/DDR5 esterna.

![Architettura SoC FPGA: Processing System (PS) e Programmable Logic (PL)](images/03_fpga_p035.png)

### Famiglie commerciali di SoC FPGA

#### SoC FPGA low-cost: AMD Zynq-7000 SoC (slide 36)

| Risorsa | Z-7007S | Z-7010 | Z-7020 | Z-7030 | Z-7045 |
| --- | --- | --- | --- | --- | --- |
| CPU (PS) | 1× Cortex-A9 (667 MHz) | 2× Cortex-A9 (667 MHz) | 2× Cortex-A9 (667 MHz) | 2× Cortex-A9 (667 MHz) | 2× Cortex-A9 (667 MHz) |
| LUT (PL) | 14.4k | 17.6k | 53.2k | 78.6k | 218.6k |
| Flip-Flop (FFD) | 28.8k | 35.2k | 106.4k | 157.2k | 437.2k |
| Distributed RAM | 0.38 Mb | 0.38 Mb | 1.11 Mb | 1.70 Mb | 4.51 Mb |
| Block RAM (36 Kb) | 50 (1.8 Mb) | 59 (2.1 Mb) | 135 (4.9 Mb) | 260 (9.3 Mb) | 535 (19.2 Mb) |
| DSP (25×18 MACC) | 66 | 80 | 220 | 400 | 900 |
| Memoria esterna | DDR3 / DDR3L / DDR2 / LPDDR2 | DDR3 / DDR3L / DDR2 / LPDDR2 | DDR3 / DDR3L / DDR2 / LPDDR2 | DDR3 / DDR3L / DDR2 / LPDDR2 | DDR3 / DDR3L / DDR2 / LPDDR2 |

*(Nota: la slide 36 mostra un piccolo refuso descrittivo indicando "dual-core" anche sul singolo core Z-7007S, che è in realtà single-core `1x Cortex-A9`).*

#### SoC FPGA high-end: AMD Zynq UltraScale+ MPSoC (slide 37)

| Risorsa | ZU3EG | ZU5EG | ZU7EV | ZU9EG | ZU11EG |
| --- | --- | --- | --- | --- | --- |
| CPU (PS) | 4× Cortex-A53 (1.2–1.5 GHz) + 2× Cortex-R5 (533 MHz) | 4× Cortex-A53 + 2× Cortex-R5 | 4× Cortex-A53 + 2× Cortex-R5 | 4× Cortex-A53 + 2× Cortex-R5 | 4× Cortex-A53 + 2× Cortex-R5 |
| LUT (PL) | 154,350 | 256,200 | 504,000 | 599,550 | 653,100 |
| Flip-Flop (FFD) | 308,700 | 512,400 | 1,008,000 | 1,199,100 | 1,306,200 |
| Distributed RAM | 4.8 Mb | 8.0 Mb | 13.1 Mb | 17.0 Mb | 19.1 Mb |
| Block RAM (36 Kb) | 590 (21.1 Mb) | 1,000 (36.0 Mb) | 1,960 (70.6 Mb) | 2,110 (75.9 Mb) | 1,405 (50.6 Mb) |
| DSP (27×24 MACC) | 360 | 728 | 1,728 | 1,968 | 2,928 |
| Memoria esterna | DDR4/LPDDR4 64 bit (fino a 2.4–3.2 GT/s) | DDR4/LPDDR4 64 bit | DDR4/LPDDR4 64 bit | DDR4/LPDDR4 64 bit | DDR4/LPDDR4 64 bit |

### Evaluation Boards (slide 38–39)

Per accelerare la prototipazione e ridurre il *time-to-market*, i produttori mettono a disposizione **evaluation board** complete del progetto elettrico/PCB di riferimento. Una volta validato il prototipo, si progetta la scheda finale rimuovendo i componenti non essenziali.

- **Esempio:** **ZedBoard (Zynq-7000)** — https://digilent.com/reference/programmable-logic/zedboard/start?srsltid=AU7gw4X93dUYMKX5QdQ5dOxpkHCsy46NYfnuGta9bxACKLZVg5w4lFCB

![Evaluation Board ZedBoard (Zynq 7000)](images/03_fpga_p039.png)

---

## 3.6 Caso applicativo: Convoluzione di immagini in streaming su FPGA (AXI4-Stream, Pipelining e HLS)

### Convoluzione 2D di immagini

Un filtro di **convoluzione** elabora un'immagine in ingresso applicando un **kernel** di dimensione $N \times M$ (es. $3 \times 3$), calcolando ogni pixel di uscita come combinazione lineare pesata del suo intorno (fondamentale anche nelle **reti neurali convoluzionali**, dove si calcolano centinaia di filtri).

Esempi di kernel $3 \times 3$ mostrati nelle slide:
- Rilevamento bordi (Prewitt/Sobel): $\begin{bmatrix} -1 & 0 & 1 \\ -1 & 0 & 1 \\ -1 & 0 & 1 \end{bmatrix}$
- Laplaciano: $\begin{bmatrix} 0 & 1 & 0 \\ 1 & -4 & 1 \\ 0 & 1 & 0 \end{bmatrix}$
- Gaussiano: $\begin{bmatrix} 1 & 2 & 1 \\ 2 & 4 & 2 \\ 1 & 2 & 1 \end{bmatrix}$ (con normalizzazione per la somma dei pesi $16$; nell'esempio numerico della slide 42, $I'[1, 3] = 101$).

![Esempio numerico di convoluzione 2D con kernel 3x3](images/03_fpga_p042.png)

### Elaborazione in streaming: Line Buffer e Processing Window

Su FPGA le BRAM interne non bastano normalmente a memorizzare un'intera immagine ad alta risoluzione, e accedere continuamente a una RAM esterna sarebbe inefficiente. Si adotta quindi l'**elaborazione in streaming**, processando i pixel non appena arrivano dal sensore in ordine *raster* (da in alto a sinistra a in basso a destra):

1. **Line Buffer (in BRAM):** memorizza le **$N - 1$ righe precedenti** dell'immagine (es. 2 righe per un kernel $3 \times 3$). Richiede solo $N - 1$ BRAM (assumendo che la larghezza `WIDTH` stia in una BRAM).
2. **Processing Window $N \times M$ (in CLB):** una piccola finestra scorrevole (implementata come shift register) che contiene i pixel dell'intorno corrente accessibili **tutti contemporaneamente**.
3. **Kernel $N \times M$ (in CLB):** matrice dei pesi accessibili tutti in parallelo.

![Architettura streaming con Line Buffer (BRAM) e Processing Window (CLB)](images/03_fpga_p046.png)

### Protocollo di handshake AXI4-Stream (slide 47–49)

Poiché i pixel arrivano in ordine rigorosamente sequenziale da $(0, 0)$ a $(H-1, W-1)$, **non servono indirizzi di memoria**. I moduli all'interno della FPGA comunicano con un protocollo leggero basato su *handshake* chiamato **AXI4-Stream** (il protocollo nativo della telecamera viene facilmente convertito in AXI4-Stream all'ingresso della FPGA):

- `TDATA`: bus dati del pixel corrente (da master/camera a slave/FPGA);
- `TVALID`: il master segnala che il dato su `TDATA` è valido;
- `TREADY`: lo slave segnala che è pronto ad accettare il dato;
- `TLAST`: segnala l'ultimo pixel del flusso/riga/frame.

![Interfaccia AXI4-Stream tra moduli streaming](images/03_fpga_p048.png)

### Pipelining del prodotto scalare $3 \times 3$ (slide 53–56)

Per elaborare **1 pixel per ciclo di clock** (`II = 1`), servono 9 porte di lettura parallele, 9 moltiplicazioni e 8 somme (organizzate ad albero binario di profondità 4: $9 \to 5 \to 3 \to 2 \to 1$, oppure 4 livelli di sommatori):

| Configurazione Pipeline | Latenza (cicli di clock) | Periodo minimo di clock $T_{\min}$ | Osservazioni |
| --- | --- | --- | --- |
| **Senza pipelining** | 1 clock | $T_{\min} = T_{\text{mul}} + 4 \cdot T_{\text{sum}}$ | Percorso critico molto lungo → frequenza bassa |
| **Pipeline a 2 stadi** (1 mul + 1 blocco 4 somme) | 2 clock | $T_{\min} = \max(T_{\text{mul}},\ 4 \cdot T_{\text{sum}})$ | Migliora $f_{\max}$ raddoppiando la latenza |
| **Pipeline a 5 stadi** (1 mul + 4 stadi di somma) | 5 clock | $T_{\min} = \max(T_{\text{mul}},\ T_{\text{sum}})$ | Massima frequenza; per ridurre ancora $T_{\min}$ si mappa la fase più lenta sui **DSP** |

![Prodotto scalare 3x3 senza pipelining](images/03_fpga_p054.png)

![Confronto pipelining a 2 stadi vs 5 stadi](images/03_fpga_p056.png)

### Codice HLS completo della convoluzione in streaming (slide 50, 57–61)

Struttura base dell'interfaccia e delle direttive `#pragma` (slide 50):
- `#pragma HLS INTERFACE axis port=in_img` / `out_img`: specifica il protocollo AXI-Stream basato su handshake.
- `#pragma HLS PIPELINE II=1`: richiede al compilatore un **Iteration Interval (II) pari a 1** (elaborare un nuovo pixel ad ogni ciclo di clock).

#### 1. Strutture dati e partizionamento memoria (slide 57)

```cpp
// line buffer (in BRAM: dim=1 -> 1 porta per riga -> N-1 BRAM)
static pixel line_buffer[N - 1][IMAGE_WIDTH];
#pragma HLS ARRAY_PARTITION variable=line_buffer complete dim=1

// processing window (in CLB: dim=0 -> 1 porta per elemento -> accesso parallelo completo)
static pixel window[N][M];
#pragma HLS ARRAY_PARTITION variable=window complete dim=0

// kernel_config (in CLB: accesso parallelo completo)
static s_int kernel[N][M];
#pragma HLS ARRAY_PARTITION variable=kernel complete dim=0
```

*(Nota: la slide 57 riporta il piccolo refuso testuale `dmin` nella nota esplicativa al posto di `dim`; il parametro corretto nel pragma è `dim=1` per una porta per riga e `dim=0` per una porta per singolo elemento).*

#### 2. Aggiornamento della finestra e del line buffer (slide 58–59)

```cpp
// shift processing window columns
for (int ii = 0; ii < N; ii++)
    for (int jj = 0; jj < M - 1; jj++)
        window[ii][jj] = window[ii][jj + 1];

// copy N - 1 values from line_buffer to processing window
// and update/shift line buffer columns
if (col < WIDTH) // to avoid out of bound access (line buffer)
    for (int ii = 0; ii < N - 1; ii++) {
        window[ii][M - 1] = line_buffer[ii][col];
        if (ii < N - 2)
            line_buffer[ii][col] = line_buffer[ii + 1][col];
    }

// read new input pixel from AXI stream, update processing window and line buffer
if (col < WIDTH && row < HEIGHT) {
    pixel in_temp = in_img[row * WIDTH + col];
    window[KERNEL_HEIGHT - 1][KERNEL_WIDTH - 1] = in_temp;
    line_buffer[KERNEL_HEIGHT - 2][col] = in_temp;
}
```

#### 3. Calcolo del prodotto scalare e aggiornamento output (slide 60–61)

```cpp
pixel pixel_weighted_average(s_int kernel[N][M],
                             s_int kern_sum,
                             s_int kern_off,
                             pixel window[N][M]) // (nota: slide 60 scrive window[N][N])
{
#pragma HLS INLINE
    ap_int<MAC_BITS> out_temp = 0;
    ap_int<MUL_BITS> temp = 0;
#pragma HLS RESOURCE variable=temp core=Mul_LUT

    // dot product
    Edge_i: for (int i = 0; i < N; i++)
        Edge_j: for (int j = 0; j < M; j++) {
            temp = window[i][j] * kernel[i][j];
            out_temp = out_temp + temp;
        }

    // update output, normalize and add offset (estrazione degli 8 bit [7:0])
    return ((out_temp / kern_sum) + kern_off)(7, 0);
}
```

```cpp
// compute output value (gestione della latenza iniziale di riempimento finestra)
if (row >= (N - 1) / 2 && col >= (M - 1) / 2) {
    pixel pixel_out = pixel_weighted_average(kernel, kern_sum, kern_off, window);
    out_img[(row - (N - 1) / 2) * IMG_WIDTH + (col - (M - 1) / 2)] = pixel_out;
}
```

*(Nota: nella slide 61 compaiono due piccole sviste di battitura: la variabile è dichiarata `out` ma scritta come `pixel_out`, e l'offset di colonna usa `(N-1)/2` anziché `(M-1)/2`; per kernel quadrati $N=M$ coincidono).*

### Risorse e Timing su Xilinx Spartan-6 al variare del kernel (slide 62)

| Dimensione Kernel | BRAM ($N-1$) | LUT utilizzate | Andamento DSP48 / FF / Timing |
| --- | --- | --- | --- |
| $3 \times 3$ | 2 | 1,321 | Timing $\approx 20\text{ ns}$; DSP e FF minimi |
| $5 \times 5$ | 4 | 1,491 | Crescita lineare BRAM, quadratica DSP |
| $7 \times 7$ | 6 | 1,726 | Timing $\approx 22\text{ ns}$ |
| $9 \times 9$ | 8 | 2,103 | Risorse ancora molto contenute |
| $11 \times 11$ | 10 | 2,570 | DSP $\approx 121$ |
| $13 \times 13$ | 12 | 2,893 | DSP $\approx 169$ |
| $15 \times 15$ | 14 | 4,287 | Supera la soglia DSP disponibili ($\approx 225$–$240$) → spill su LUT |
| $17 \times 17$ | 16 | 5,933 | FF $\approx 7,000$; Timing $\approx 32\text{ ns}$ |

![Risorse e Timing su Spartan-6 al variare del kernel size](images/03_fpga_p062.png)

### Considerazioni finali sulle FPGA (slide 63–64)

- Un filtro di convoluzione in streaming consuma una **percentuale minima di risorse** anche su FPGA low-cost, permettendo di istanziare **molteplici filtri in parallelo**.
- Il numero di BRAM usate è esattamente **$N - 1$** (righe del kernel meno 1, se una BRAM contiene `WIDTH`).
- Streaming + pipelining consentono di tenere il passo del sensore operando a **basse frequenze** (anche poche decine di MHz) → **consumi energetici drasticamente inferiori rispetto a CPU e GPU**.
- L'integrazione con CPU nei **SoC FPGA** e l'uso di **HLS** rendono lo sviluppo molto più accessibile; lo **svantaggio principale** rimane il **maggior tempo di progettazione** dell'architettura rispetto al solo sviluppo software su CPU/GPU.

---

# Parte 4 — Dealing with Real Numbers

*(Riferimento: `1.4 - Dealing with real numbers.pdf`, 50 slide)*

## 4.1 Precision vs Accuracy

Prima di affrontare le tecniche di rappresentazione dei numeri reali (**fixed-point** e **floating-point**), è essenziale distinguere due concetti fondamentali nelle misure e nella codifica numerica:

- **Precision (*Repeatability*):** quantifica quanto bene un dispositivo di misura riesce a produrre **valori coerenti e ripetibili** della stessa entità attraverso misurazioni ripetute.
- **Accuracy:** quantifica quanto bene il valore misurato o codificato riesce ad **approssimare il valore reale** (dipende dalla codifica dei dati o dalla risoluzione del sensore).

![Precision vs Accuracy: i 4 bersagli](images/04_real_p003.png)

### Esempio sui sensori fotografici (slide 4–6)

- **Accuracy (Risoluzione spaziale):** sensori con risoluzione più alta (pixel più piccoli) catturano più dettagli della stessa scena (es. Fontana del Nettuno a Bologna, foto di Emre Akyol — https://www.pexels.com/photo/fountain-of-neptune-in-bologna-17647393/).
- **Precision (Ripetibilità temporale):** lo stesso sensore, dalla stessa posizione e con le stesse impostazioni, può produrre valori leggermente diversi per lo stesso pixel nel tempo $t$ a causa del rumore.
- **Trade-off della dimensione del pixel:** l'acquisizione fotografica si basa sulla raccolta di fotoni. Un pixel con area più grande (es. $4A$ vs $A$) raccoglie più luce: in **condizioni di scarsa illuminazione**, un sensore con pixel molto piccoli riceve meno fotoni, generando immagini più rumorose → **minore precision**, nonostante la maggiore *accuracy* spaziale potenziale.
  - Riferimento immagine slide 6: https://stockcake.com/i/rainy-city-lights_461935_96232

![Effetto della dimensione del pixel su precision e accuracy](images/04_real_p006.png)

---

## 4.2 Rappresentazione Fixed-Point

Sebbene i tipi interi siano efficienti, ambiti come il calcolo scientifico, il gaming e l'**Intelligenza Artificiale** richiedono numeri reali (interi, frazioni, irrazionali). La rappresentazione **floating-point** è costosa e richiede molti bit; in determinati contesti è quindi utile la rappresentazione **fixed-point**.

Nel formato **fixed-point**, si assegna un **numero costante di cifre** alla parte intera e alla parte frazionaria, con la virgola decimale in **posizione fissa**.

### Esempio a 8 bit: 6 bit interi + 2 bit frazionari (slide 8–9)

- `000000.11₂` $= 0 + 1 \cdot 2^{-1} + 1 \cdot 2^{-2} = \frac{1}{2} + \frac{1}{4} = 0.75_{10}$
- `000001.10₂` $= 1 \cdot 2^{0} + 1 \cdot 2^{-1} + 0 \cdot 2^{-2} = 1 + \frac{1}{2} = 1.5_{10}$
- **Range unsigned (6+2 bit):** $[0,\ +63.75]$
- **Range signed (6+2 bit):** $[-32.0,\ +31.75]$
- **Approssimazioni con 2 bit frazionari:** $0.20_{10}$ viene approssimato a $0.25_{10}$ (`0.01₂`), mentre $0.1_{10}$ viene approssimato a $0.0_{10}$ (valore rappresentabile più vicino).

![Rappresentazione Fixed-Point](images/04_real_p007.png)

### Pro e Contro del Fixed-Point

- **Vantaggi:** **accuratezza costante** su tutto l'intervallo rappresentabile; permette di sostituire costose operazioni reali con **operazioni intere leggere**.
- **Svantaggio principale:** **range dinamico estremamente limitato** ($\approx [-2^k,\ +2^k]$ per numeri signed con $k$ bit interi). Per questo nella pratica generale si preferisce il *floating-point*.

---

## 4.3 Rappresentazione Floating-Point, ULP ed errori di arrotondamento

### Notazione scientifica normalizzata

Un numero è in **notazione scientifica normalizzata** quando ha **una sola cifra intera diversa da zero**, seguita dalla parte frazionaria (finita come $\frac{1}{2}$ o infinita come $\frac{1}{3}$):
- `-2.3443434` → **sì** (normalizzato)
- $7.26752 \cdot 10^{23}$ → **sì** (normalizzato)
- `0.33₁₀` → **no** (cifra intera è 0)
- $16.45_{10} \cdot 10^{-3}$ → **no** (due cifre intere)

Nel paradigma **floating-point**, la posizione della virgola è mobile grazie a un esponente incorporato nella codifica:

$$N = (-1)^S \cdot \text{VAL}_{\text{BASE}} \cdot \text{BASE}^{\text{EXP}}$$

*(con l'eccezione dei numeri subnormali / denormalizzati)*. Ad esempio, il tipo `float` utilizza $\text{BASE} = 2$, $23+1$ bit per $\text{VAL}$ (**mantissa**) e $8$ bit per $\text{EXP}$ (**esponente**), più 1 bit di segno $S$.

### Problemi di approssimazione nella codifica binaria (slide 12–14)

Alcuni numeri decimali sono rappresentabili esattamente in binario con pochi bit:
- $10.75_{10} = 1010.11_2 = 1.01011_2 \cdot 2^3 = (1 + \frac{1}{4} + \frac{1}{16} + \frac{1}{32}) \cdot 2^3$
- $0.125_{10} = 0.001_2 = 1.00000_2 \cdot 2^{-3}$

Tuttavia, **la maggior parte dei numeri decimali non può essere espressa come somma finita di potenze di 2** e subisce quindi un errore di arrotondamento:
- Esempio: **$1.21_{10}$**
  - Con **8 bit frazionari:** `1.00110101₂` $= 1.20703125_{10}$, oppure (arrotondamento migliore) `1.00110110₂` $= 1.21093750_{10}$ → errore assoluto $|1.21 - 1.21093750| = 0.00093750$.
  - Con **23 bit frazionari:** `1.00110101110000101001000₂` $= 1.21000003814697265625_{10}$ → errore assoluto $= 3.814697265625 \times 10^{-8}$.
  - Aumentare i bit migliora l'approssimazione, ma l'errore persiste!

### ULP (*Unit in the Last Place*) e confronto Fixed-Point vs Floating-Point (slide 15–25)

- **ULP (*Unit in the Last Place*):** è il peso associato al bit meno significativo della mantissa.
- L'errore massimo di arrotondamento al valore più vicino è sempre **$\frac{1}{2} \cdot \text{ULP}$** (es. per $1.36_{10}$ con 1 bit frazionario: $1.5$ ha errore relativo $|1.5-1.36|/1.36 \approx 0.10 < 0.26 \approx |1.0-1.36|/1.36$; con 1 bit $\frac{1}{2}\text{ULP} = 0.25$, con 2 bit $\frac{1}{2}\text{ULP} = 0.125$).

![Confronto Fixed-Point vs Floating-Point e ULP](images/04_real_p018.png)

La differenza strutturale tra i due sistemi è profonda:

1. **In Fixed-Point:** intervalli della stessa ampiezza (es. $[1, 2]$ e $[2, 3]$, lunghezza 1) sono sempre divisi nello stesso numero di parti (8 con 3 bit frazionari) → **l'ULP e l'errore massimo di arrotondamento sono costanti** su tutto il range.
2. **In Floating-Point con esponenti positivi:** ogni intervallo $[2^e, 2^{e+1})$ ha lunghezza $2^e$, ma viene sempre diviso nello stesso numero fisso di sotto-intervalli ($2^M$). Pertanto, **ad ogni incremento di $+1$ dell'esponente, il peso dell'ULP raddoppia ($2\times$)**!
   - Con 3 bit frazionari:
     - `exp = 0`: $[1,\ 1.875]$ (lunghezza 1, ULP $= 0.125$)
     - `exp = 1`: $[2,\ 3.75]$ (lunghezza 2, ULP $= 0.25$)
     - `exp = 2`: $[4,\ 7.5]$ (lunghezza 4, ULP $= 0.5$)
     - `exp = 3`: $[8,\ 15.0]$ (lunghezza 8, ULP $= 1.0$)
     - `exp = 4`: $[16,\ 30.0]$ (lunghezza 16, ULP $= 2.0$) → **persino i numeri interi dispari (`17, 19, 21, 23, 25, 27, 29, 31`) non sono più rappresentabili senza arrotondamento!** Lo stesso fenomeno accade nei `float` a 32 bit: ad esempio l'intero dispari **`16777217`** ($2^{24} + 1$) non è rappresentabile esattamente in `float`.
   - Per migliorare l'accuratezza bisogna aumentare i bit della mantissa, al costo di maggiore occupazione di memoria e consumo energetico.

   ![Crescita dell'ULP al crescere dell'esponente positivo](images/04_real_p021.png)

3. **In Floating-Point con esponenti negativi:** avviene il fenomeno opposto — al crescere in modulo dell'esponente negativo, la lunghezza dell'intervallo si **dimezza** a ogni passo ($\frac{1}{2}\times$), aumentando l'accuratezza vicino allo zero:
   - `exp = -1`: $[0.5,\ 0.9375]$, lunghezza $0.5$, ULP $= \frac{1}{8} \cdot 2^{-1} = 0.0625$;
   - `exp = -2`: $[0.25,\ 0.46875]$, lunghezza $0.25$, ULP $= \frac{1}{8} \cdot 2^{-2} = 0.03125$.

   ![Riduzione dell'ULP con esponenti negativi](images/04_real_p024.png)

---

## 4.4 Numeri Subnormal, valori speciali e operazioni Floating-Point

### Numeri Subnormal (o Denormal)

Usando esclusivamente la notazione scientifica normalizzata ($1.M \cdot 2^{e}$), tra $0$ e il più piccolo numero normalizzato $1 \cdot 2^{-\text{exp}_{\min}}$ si creerebbe un "buco" vuoto (*flush to zero*). Per riempire questo gap e garantire un *underflow graduale* vicino allo zero, vengono introdotti i **numeri subnormal (denormal)**: hanno il minimo esponente rappresentabile, ma **non** sono in notazione scientifica (hanno parte intera implicita `0.`):

$$N_{\text{subnormal}} = (-1)^S \cdot 0.M \cdot 2^{-\text{exp}_{\min}}$$

L'intera distribuzione sull'asse reale è perfettamente **simmetrica** per i numeri negativi ($S = 1$).

![Distribuzione Floating-Point e numeri Subnormal](images/04_real_p026.png)

### Valori speciali

Salvo rare eccezioni (come il formato **E4M3** usato in AI), i formati floating-point riservano codifiche specifiche per:
- **Zero con segno ($\pm 0$)**;
- **Infinito ($\pm \infty$):** es. `1/0`, $2^{\text{Inf}}$;
- **NaN (*Not a Number*, $\pm \text{NaN}$):** risultato di forme indeterminate/operazioni non valide come `Inf - Inf`, `Inf / Inf`, `Inf * 0`, `0 / 0`.

### Operazioni aritmetiche Floating-Point (esempi con 8 bit frazionari, slide 29–32)

Gli errori di rappresentazione si propagano durante le operazioni aritmetiche (convertitore citato nelle slide: https://www.rapidtables.com/convert/number/binary-to-decimal.html?x=100110111):

1. **Addizione con esponenti uguali:** $1.21 + 1.22 = 2.43$
   - `1.00110110₂` ($1.2109375$) $+$ `1.00111000₂` ($1.2187500$) $=$ `10.01101110₂`
   - Normalizzando: `1.00110111₂ · 2¹` $= 2.4296875_{10} \neq 2.43$.
2. **Addizione con esponenti diversi (allineamento):** $1.21 + 0.02 = 1.23$
   - $0.02 \approx \texttt{1.01000111}_2 \cdot 2^{-6} = 0.019958496_{10}$.
   - Prima di sommare bisogna **allineare gli esponenti al più grande** ($2^0$): shiftando a destra di 6 posizioni, i bit meno significativi di $0.02$ escono dagli 8 bit frazionari (`0.00000101 | 000111₂ · 2⁰`).
   - Risultato troncato: `1.00111011₂ · 2⁰` $= 1.23046875_{10}$. **Sommare numeri grandi e numeri molto piccoli introduce errori significativi** a causa dello shift di allineamento!
3. **Moltiplicazione:** $1.21 \times 0.02 = 0.0242$
   - L'esponente risultante è la **somma degli esponenti** ($0 + (-6) = -6$).
   - Il significando risultante è il **prodotto dei due significandi** (`1.00110110₂ × 1.01000111₂`), che ha **il doppio dei bit** (16 bit frazionari): `1.100010111111101₂ · 2⁻⁶` (che andrà poi arrotondato al formato di destinazione).

---

## 4.5 MAC vs FMA, insidie del Floating-Point e `-ffast-math`

### Multiply and Accumulate (MAC) vs Fused Multiply Add (FMA) (slide 33–35)

L'operazione $Z = A \times B + C$ è onnipresente in AI, computer graphics e signal processing:

| Approccio | Fasi hardware | Numero di arrotondamenti | Caratteristiche |
| --- | --- | --- | --- |
| **MAC** (convenzionale) | 1) `TEMP = A * B` (1° arrotondamento)<br>2) `Z = TEMP + C` (2° arrotondamento) | **2 arrotondamenti** | Hardware più semplice, errore cumulato maggiore |
| **FMA** (*Fused Multiply Add*) | Unico passo: `Z = A * B + C` usando il prodotto intermedio completo | **1 solo arrotondamento** | Hardware più complesso, **più preciso e generalmente più veloce**, presente in tutte le CPU/GPU moderne |

![Confronto hardware MAC vs FMA](images/04_real_p033.png)

#### Esempio numerico MAC vs FMA (4 bit frazionari, slide 35)
Dati $A = \texttt{1.1011}_2 \cdot 2^0 = 1.6875$, $B = \texttt{1.1101}_2 \cdot 2^0 = 1.8125$, $C = \texttt{1.0100}_2 \cdot 2^{-2} = 0.3125$:
- **Valore esatto:** $Z = 1.6875 \times 1.8125 + 0.3125 = \mathbf{3.37109375}$.
- **Con MAC:**
  - 1° passo: $\text{TEMP} = \texttt{11.00001111}_2 = \texttt{1.100001111}_2 \cdot 2^1 \approx \texttt{1.1000}_2 \cdot 2^1 = \mathbf{3.00}$ (1° arrotondamento).
  - 2° passo: $Z = \texttt{1.1000}_2 \cdot 2^1 + \texttt{0.0010100}_2 \cdot 2^1 = \texttt{1.1010}_2 \cdot 2^1 = \mathbf{3.25}$ (2° arrotondamento; errore $= 0.121$).
- **Con FMA:**
  - Prodotto pieno senza arrotondare: $A \times B = \texttt{1.100001111}_2 \cdot 2^1 = 3.05859375$.
  - Somma con $C$: $\texttt{1.101011111}_2 \cdot 2^1 = 3.37109375 \approx \texttt{1.1011}_2 \cdot 2^1 = \mathbf{3.375}$ (1 solo arrotondamento; errore $= 0.0039$, oltre $30\times$ più piccolo!).

### Insidie del Floating-Point (*Pitfalls*, slide 36–37)

1. **Mai confrontare per uguaglianza esatta (`==` / `!=`):**
   ```c
   double temp_1 = 1.11, temp_2 = 1.21, temp_3 = 2.32;
   if ((temp_1 + temp_2) != temp_3) // VERO a causa delle approssimazioni!
   ```
   Occorre invece verificare che la differenza in valore assoluto sia inferiore a una tolleranza `epsilon`:
   ```c
   if (fabs((temp_1 + temp_2) - temp_3) < epsilon)
   ```
2. **Sottrazione di numeri molto vicini:** può produrre zero o una drastica perdita di cifre significative (*catastrophic cancellation*).
3. **Somma di un numero enorme con uno minuscolo:** il numero piccolo può letteralmente svanire durante l'allineamento degli esponenti.
4. **Proprietà algebriche NON garantite (nemmeno con `double`):**
   - **Associatività:** $(A + B) + C \neq A + (B + C)$
   - **Distributività:** $A \times (B + C) \neq A \times B + A \times C$

### Flag del compilatore `-ffast-math` (slide 38)

Oltre ai normali flag di ottimizzazione (es. `-O3` in GCC), flag come **`-ffast-math`** accelerano notevolmente il codice floating-point, ma **violano lo standard IEEE 754**: tra le altre semplificazioni, ignorano i numeri subnormali azzerandoli (*flush to zero*) e assumono associatività/assenza di `NaN`/`Inf`. Va usato con estrema cautela.
- Approfondimento citato (Simon Byrne): https://simonbyrne.github.io/notes/fastmath/

---

## 4.6 Lo standard IEEE 754 e l'arrotondamento Round-to-Even (bit G, R, S)

Per garantire interoperabilità tra architetture, produttori e compilatori, lo standard **IEEE 754** (prima bozza 1985, aggiornato nel **2008** e nel **2019**) definisce il formato dei numeri in virgola mobile:

- **Sign ($S$, 1 bit):** `0` positivo, `1` negativo.
- **Exponent ($E$ bit):** memorizzato con offset (**BIAS**), quindi l'esponente effettivo per i numeri normalizzati è $E - \text{BIAS}$.
- **Mantissa ($M$ bit):** memorizza solo la parte frazionaria, perché il bit intero `1.` dei numeri normalizzati è **implicito**.

$$N = (-1)^S \cdot 1.M \cdot 2^{E - \text{BIAS}}$$

![Layout dello standard IEEE 754](images/04_real_p039.png)

### Analisi dettagliata del formato FP16 (*Half Precision*, slide 41–45)

In **FP16** ($S = 1$, $E = 5$, $M = 10$, $\text{BIAS} = 15$):
- **Esempio di decodifica:** `0 10011 0111010001`  
  $S = 0$, $E = 10011_2 = 19_{10} \implies 2^{19-15} = 2^4 = 16$,  
  $1.M = 1 + \frac{1}{4} + \frac{1}{8} + \frac{1}{16} + \frac{1}{64} + \frac{1}{1024} = 1.4541015625$,  
  Valore $= 1 \times 16 \times 1.4541015625 = \mathbf{23.265625}$.

![Esempio di codifica FP16](images/04_real_p040.png)

| Categoria FP16 | Bit Segno $S$ | Esponente $E$ (5 bit) | Mantissa $M$ (10 bit) | Valore / Intervallo rappresentato |
| --- | --- | --- | --- | --- |
| **Zero (`+0` / `-0`)** | `0` o `1` | `00000` ($0$) | `0000000000` (tutti 0) | $+0$ oppure $-0$ |
| **Subnormal** | `0` o `1` | `00000` ($0$) | $\neq 0$ | $(-1)^S \cdot 0.M \cdot 2^{1-\text{BIAS}} = (-1)^S \cdot 0.M \cdot 2^{-14}$; range $\pm \frac{1023}{1024} \cdot 2^{-14}$ |
| **Normalizzati** | `0` o `1` | `00001`..`11110` ($1..30$) | Qualsiasi | $(-1)^S \cdot 1.M \cdot 2^{E-15}$ (da $2^{-14}$ a $2^{15}$); range da $\pm 2^{-14} \approx \pm 0.00006103515625$ a $\pm 65504$ |
| **Infinito (`+∞` / `-∞`)** | `0` o `1` | `11111` ($31$) | `0000000000` (tutti 0) | $+\infty$ (`1.0/0.0`) oppure $-\infty$ (`-1.0/0.0`) |
| **NaN (`+NaN` / `-NaN`)** | `0` o `1` | `11111` ($31$) | $\neq 0$ | Risultato non numerico (*Not a Number*) |

### Tabella riassuntiva dei formati IEEE 754 (slide 46–47)

| Formato | Alias | Bit totali | Segno ($S$) | Esponente ($E$) | Mantissa ($M$) | BIAS | Intervallo valori normalizzati positivi `[min, max]` |
| --- | --- | --- | --- | --- | --- | --- | --- |
| **FP16** | Half / binary16 | 16 | 1 | 5 | 10 (+1 impl.) | 15 | $[6.103515625 \cdot 10^{-5},\ 65504]$ |
| **FP32** | Float / binary32 | 32 | 1 | 8 | 23 (+1 impl.) | 127 | $[1.17549435 \cdot 10^{-38},\ 3.40282347 \cdot 10^{+38}]$ |
| **FP64** | Double / binary64 | 64 | 1 | 11 | 52 (+1 impl.) | 1023 | $[2.2250738585072014 \cdot 10^{-308},\ 1.7976931348623158 \cdot 10^{+308}]$ |
| **FP128** | Quadruple / binary128 | 128 | 1 | 15 | 112 (+1 impl.) | 16383 | $\approx [3.36 \cdot 10^{-4932},\ 1.19 \cdot 10^{+4932}]$ |
| **FP256** | Octuple / binary256 | 256 | 1 | 19 | 236 (+1 impl.) | 262143 | $\approx [10^{-78913},\ 10^{+78913}]$ |

### Arrotondamento IEEE 754 con bit Guard (G), Round (R) e Sticky (S) (slide 48–50)

Durante la codifica e i calcoli intermedi, IEEE 754 mantiene **tre bit nascosti** immediatamente a destra del bit meno significativo della mantissa:
- **G (Guard)** e **R (Round):** due bit aggiuntivi esatti subito a destra della mantissa.
- **S (Sticky):** vale `1` se **almeno uno** dei bit ancora più a destra (persi durante uno shift) era `1` (OR logico di tutti i bit scartati).

| G | R | S | Decisione di arrotondamento (**Round to Even**) |
| --- | --- | --- | --- |
| `0` | `x` | `x` | **+0** (la mantissa non cambia) |
| `1` | `1` | `x` | **+1** (arrotonda per eccesso) |
| `1` | `0` | `1` | **+1** (arrotonda per eccesso) |
| `1` | `0` | `0` | **Pareggio (*tie*) → Round to Even:** se l'ultimo bit (LSB) della mantissa è `0` (pari) → **+0**; se è `1` (dispari) → **+1** |

![Regola di arrotondamento IEEE 754 con bit G, R, S](images/04_real_p048.png)

#### I 4 esempi numerici FP16 (slide 49–50)

| Risultato intermedio FP16 ($\cdot 2^{-2}$) | Bit extra (8 bit) | G | R | S (OR ultimi 6 bit) | LSB mantissa | Azione |
| --- | --- | --- | --- | --- | --- | --- |
| `1.0111100101` `01011010` | `01011010` | `0` | `1` | `1` | `1` | **+0** (`G=0`) |
| `1.0111100101` `10011010` | `10011010` | `1` | `0` | `1` | `1` | **+1** (`GRS=101`) |
| `1.0111100101` `10000000` | `10000000` | `1` | `0` | `0` | `1` (dispari) | **+1** (*tie*, round to even) |
| `1.0111100100` `10000000` | `10000000` | `1` | `0` | `0` | `0` (pari) | **+0** (*tie*, round to even) |

---

# Parte 5 — Single Instruction Multiple Data (SIMD)

*(Riferimento: `1.5 - SIMD.pdf`, 114 slide)*

## 5.1 Da SISD e Pipelining al paradigma SIMD

### SISD, Superscalari e Pipelining (slide 2–4)

- **SISD (*Single Instruction Single Data*):** un microprocessore single-core scalare esegue sequenzialmente una singola istruzione sui propri dati (es. `LW R2, 0x8000(R10)` → `ADD R1, R2, R3` → `XOR R5, R1, R3`).
- **Processori superscalari:** leggono ed eseguono contemporaneamente più istruzioni (2 o più) moltiplicando le unità funzionali.
- **Pipelining:** strategia fondamentale per aumentare il **throughput** mantenendo inalterata la **latenza** di ciascuna istruzione, sovrapponendo l'esecuzione di più istruzioni in fasi diverse (es. pipeline a 5 stadi).
  - *Effetti collaterali:* dipendenze tra dati di istruzioni sovrapposte (gestite ad esempio tramite **forwarding**) e stalli se l'accesso alla memoria è lento (risolti con le **cache**).
  - Altre tecniche addizionali: **Out-of-Order Execution**.

![Pipelining a 5 stadi](images/05_simd_p003.png)

### Il paradigma SIMD (slide 5–8)

Una singola istruzione **SIMD (*Single Instruction Multiple Data*)** applica **la medesima operazione contemporaneamente su più dati** compattati all'interno di **registri estesi** della CPU (64, 128, 256, 512 bit).

- **Confronto:**
  - SISD: `ADD R1, R2, R3` → `R1 = R2 + R3` (1 somma)
  - SIMD: `XADD XR1, XR2, XR3` → esegue in parallelo `XR1[0] = XR2[0] + XR3[0]`, `XR1[1] = XR2[1] + XR3[1]`, `XR1[2] = XR2[2] + XR3[2]`, `XR1[3] = XR2[3] + XR3[3]` (4 somme contemporanee).
- **Vantaggi architetturali:** incrementa il **parallelismo a livello di dati (*data-level parallelism*)**, si combina con il pipelining e richiede modifiche hardware modeste rispetto a SISD (ALU addizionali con basso overhead di silicio).
- **Supporto ISA:** presente in quasi tutte le ISA diffuse (**x86, ARM, RISC-V**), con set di istruzioni diversi ma funzionalità analoghe. All'interno della stessa ISA si tende a mantenere retrocompatibilità, anche se alcune estensioni storiche (es. MMX) sono deprecate.

![Paradigma di elaborazione SIMD: registri estesi XADD](images/05_simd_p006.png)

---

## 5.2 Evoluzione delle estensioni SIMD: x86, ARM e RISC-V

Proposto originariamente negli **anni '60** per supercalcolatori paralleli, il paradigma SIMD si è diffuso nelle CPU general-purpose nei **primi anni '90** grazie alla crescita delle applicazioni multimediali (audio, video, encoding, real-time processing).

### Evoluzione x86 (slide 9–14)

| Anno | Estensione | Architettura / CPU | Ampiezza registri | N° Registri | Caratteristiche principali |
| --- | --- | --- | --- | --- | --- |
| **1996** | **Intel MMX** (*MultiMedia eXtension*) | Pentium | 64 bit (1/8 AVX-512) | 8 (ricavati dai registri FP) | 57 istruzioni, solo interi (8, 16, 32, 64 bit); oggi **deprecata** |
| **1998** | **AMD 3DNow!** *(nota: slide 10 riporta typo "1988", slide 13 riporta correttamente "1998")* | AMD K6 | 64 bit | 8 | Prima estensione con supporto **floating-point**; oggi **deprecata** |
| **1999** *(2000 su slide 13)* | **Intel SSE** (*Streaming SIMD Extensions*) | Pentium III | 128 bit (1/4 AVX-512) | 8 (32-bit) / 16 (64-bit) | 70 nuove istruzioni, supporto floating-point |
| **2000** | **Intel SSE2** | Pentium 4 | 128 bit | 8 / 16 | 144 nuove istruzioni, supporto floating-point |
| **2004** | **Intel SSE3** | Pentium 4 | 128 bit | 8 / 16 | 13 nuove istruzioni, supporto FP e **operazioni orizzontali** intra-registro |
| **2007** | **Intel SSE4*** | Intel Core | 128 bit | 8 / 16 | 54 nuove istruzioni, supporto FP e interi avanzati |
| **2008** | **Intel AVX** (*Advanced Vector Extensions*) | Sandy Bridge | 256 bit (1/2 AVX-512) | 8 / 16 | Registri a 256 bit, supporto floating-point |
| **2013** | **Intel AVX2** | Haswell | 256 bit | 8 / 16 | Registri a 256 bit, esteso anche agli **interi** |
| **2016** | **Intel AVX-512** | Skylake | 512 bit | **32** | **400+ istruzioni** |

![Timeline evoluzione SIMD per CPU x86](images/05_simd_p013.png)

- **Tipi di dato x86:** byte (8 bit), int16, int32 (signed e unsigned), single precision FP (32 bit), double precision FP (64 bit). In generale nell'ISA x86 **non c'è molta ortogonalità** (non tutte le istruzioni supportano tutti i tipi di dato).
- Risorse Intel citate (slide 14):
  - https://www.intel.com/content/www/us/en/support/articles/000005779/processors.html
  - https://www.intel.com/content/www/us/en/docs/cpp-compiler/developer-guide-reference/2021-10/intrinsics.html

### ARM e RISC-V (slide 15–16)

- **ARM:**
  - **NEON:** inizialmente registri a 32/64 bit, attualmente fino a **128 bit**; supporta interi a 8, 16, 32, 64 bit (signed/unsigned) e FP a 16 e 32 bit.
  - **SVE / SVE2** (per HPC): vettori di lunghezza variabile da **128 a 2048 bit** con step di 128 bit.
  - Risorsa ARM: https://developer.arm.com/documentation/100076/0100/Instruction-Set-Overview/Overview-of-the-Arm-Architecture/Advanced-SIMD?lang=en
- **RISC-V:**
  - **RVV (*RISC-V Vector Extension*):** definisce **32 registri** di dimensione pari a una potenza di 2 **non prefissata** ma configurabile dai progettisti della CPU; dati di taglia potenza di 2 ($\ge 8$ bit).
  - Risorsa RISC-V: https://eupilot.eu/wp-content/uploads/2022/11/RISC-V-VectorExtension-1-1.pdf

---

## 5.3 Intrinsics, tipi SSE, gestione memoria, allineamento, cache e performance counters

### Assembly vs Intrinsics (slide 17–18)

Le operazioni SIMD comuni includono: lettura/scrittura veloce, packing/unpacking, interleaving/de-interleaving, operazioni aritmetiche (somme, sottrazioni, moltiplicazioni), min/max, replica/broadcast, saturazione e **SAD** (*Sum of Absolute Differences*).

Anziché scrivere codice inline assembly, si usano normalmente gli **Intrinsics**: funzioni *inline* che corrispondono a singole (o brevi sequenze di) istruzioni assembly SIMD.
- **Vantaggio:** codice molto più leggibile e semplice da scrivere/mantenere.
- **Svantaggio:** minore controllo a bassissimo livello rispetto all'assembly puro (es. non si può scegliere esplicitamente quale registro fisico della CPU utilizzare).

### Tipi di dato x86 SSE a 128 bit (slide 19–20)

| Tipo C/C++ SSE | Contenuto / Elementi compattati | Suffisso tipico negli intrinsics |
| --- | --- | --- |
| `__m128i` | 16 × 8 bit (interi signed / unsigned) | `epi8` (signed), `epu8` (unsigned) |
| `__m128i` | 8 × 16 bit (interi signed / unsigned) | `epi16` (signed), `epu16` (unsigned) |
| `__m128i` | 4 × 32 bit (interi signed / unsigned) | `epi32` (signed), `epu32` (unsigned) |
| `__m128i` | 2 × 64 bit (interi signed) | `epi64` |
| `__m128` | 4 × 32 bit (float singola precisione) | `ps` (*packed single*) |
| `__m128d` | 2 × 64 bit (double doppia precisione) | `pd` (*packed double*) |

![Tipi di dati in x86 SSE a 128 bit](images/05_simd_p020.png)

### Lettura, scrittura, allineamento e allocazione dinamica (slide 21–30)

- **Load allineati (16 byte):**
  - `__m128i _mm_load_si128(__m128i const* mem_addr)`
  - `__m128 _mm_load_ps(float const* mem_addr)`
  - `__m128d _mm_load_pd(double const* mem_addr)`
- **Store allineati (16 byte):**
  - `void _mm_store_si128(__m128i* mem_addr, __m128i a)`
  - `void _mm_store_ps(float* mem_addr, __m128 a)`
  - `void _mm_store_pd(double* mem_addr, __m128d a)`

![Scrittura di un registro esteso SSE in memoria](images/05_simd_p024.png)

- **Allineamento con le linee di cache:** poiché i trasferimenti passano attraverso le cache (organizzate in linee allineate a potenze di 2), accedere a indirizzi **disallineati** causa penalità prestazionali o addirittura *fault*. In C/C++ si forza l'allineamento statico con:
  ```c
  int A[8] __attribute__((aligned(16))); // allineato a 16 byte (128 bit)
  ```
- **Accessi non allineati** (da evitare se possibile; preferire sempre dati allineati):
  - `__m128i _mm_loadu_si128(__m128i const* mem_addr)`
  - `void _mm_storeu_si128(__m128i* mem_addr, __m128i a)`
- **Allocazione dinamica allineata:**
  ```c
  void* _mm_malloc(size_t size, size_t align);
  void  _mm_free(void* mem_addr);

  char *SIMD_array = (char *) _mm_malloc(1024, 16);
  // ...
  _mm_free(SIMD_array);
  ```
- **Controllo della cache e istruzioni Stream (SSE 4.1):**
  - `void _mm_clflush(void const* p)`: invalida in **tutti** i livelli di cache la linea contenente `p` (attenzione: forte impatto negativo sulle prestazioni!).
  - `void _mm_prefetch(char const* p, int i)`: suggerimento (*hint*) al compilatore/CPU per precaricare i dati secondo 4 strategie (`i = 0, 1, 2, 3`, dove `3` suggerisce non-temporal / no caching).
  - `__m128i _mm_stream_load_si128(void* mem_addr)`: carica 128 bit **senza inquinare la cache** (a meno che il dato non sia già in cache). **Richiede allineamento a 16 byte**, altrimenti genera eccezione.

### Esempio completo: copia di un vettore con SSE (slide 31–34)

```cpp
#include <stdio.h>
#include <immintrin.h>
#define VECTOR_LENGTH 32
#define SSE_DATA_LANE 16
#define DATA_SIZE 1

void print_output(char *A, char *B, int length) {
    for (int i = 0; i < VECTOR_LENGTH; i++) {
        printf("A[%d]=%d, B[%d]=%d\n", i, A[i], i, B[i]);
    }
}

int main() {
    char A[VECTOR_LENGTH] __attribute__((aligned(SSE_DATA_LANE)));
    char B[VECTOR_LENGTH] __attribute__((aligned(SSE_DATA_LANE)));
    __m128i *p_A = (__m128i*) A;
    __m128i *p_B = (__m128i*) B;
    __m128i XMM_SSE_REG;

    for (int i = 0; i < VECTOR_LENGTH; i++) { A[i] = i; B[i] = 0; }

    printf("\nInput data:\n");
    print_output(A, B, VECTOR_LENGTH);

    for (int i = 0; i < VECTOR_LENGTH * DATA_SIZE / SSE_DATA_LANE; i++) {
        XMM_SSE_REG = _mm_load_si128(p_A + i);
        _mm_store_si128(p_B + i, XMM_SSE_REG);
    }

    printf("\nOutput data:\n");
    print_output(A, B, VECTOR_LENGTH);
}
```

- **Compilazione:** `g++ -msse4 copy_array.cpp -o copy_array` (`-msse4` opzionale in questo caso).
- **Ambienti alternativi** (es. per utenti Apple Silicon M):
  - Programiz: https://www.programiz.com/c-programming/online-compiler/
  - Compiler Explorer: https://godbolt.org/

### Performance Counters (`__rdtsc`) e Autovettorizzazione (slide 35–39)

Le CPU x86 integrano contatori *free-running* a 64 bit incrementati ad ogni ciclo di clock, leggibili tramite `unsigned __int64 __rdtsc()`:

```cpp
#include <stdio.h>
#include <immintrin.h>
#ifdef _WIN32
#include <intrin.h>
#else
#include <x86intrin.h>
#endif

int main() {
    uint64_t clock_counter_start = __rdtsc();
    // porzione di codice da valutare
    uint64_t clock_counter_end = __rdtsc();
    printf("\nElapsed clocks: %lu\n", (unsigned long)(clock_counter_end - clock_counter_start));
}
```

- **Autovettorizzazione in GCC/G++:**
  - `-O0` (nessuna ottimizzazione), `-O1`, `-O2`, `-O3` (massima ottimizzazione; abilita di default `-ftree-vectorize`).
  - Esempio completo: `g++ -O3 -msse2 -ftree-vectorize -ftree-loop-linear code.cpp -o code_ex`.
  - Sebbene i compilatori siano efficaci su cicli semplici, difficilmente sostituiscono la progettazione manuale SIMD su algoritmi complessi.

---

## 5.4 Manipolazione dati nei registri, confronti, maschere e programmazione branchless

### Predisposizione, estrazione, inserimento e operazioni bitwise (slide 40–44, 54)

- **Caricamento esplicito (poco efficiente):** `__m128i _mm_set_epi32(int e3, int e2, int e1, int e0)` — **attenzione all'ordine dei parametri** rispetto alla collocazione nei bit `[127..0]` (il primo parametro va nella lane più alta `[127..96]`, l'ultimo in `[31..0]`).
- **Estrazione singolo elemento:** `int _mm_extract_epi32(__m128i a, const int imm8)` (disponibile per 8, 16, 32 bit).
- **Copia con inserimento di un elemento:** `__m128i _mm_insert_epi16(__m128i a, int i, const int imm8)` (es. `dest = _mm_insert_epi16(a, 68, 3)`).
- **Operazioni logiche bitwise:**
  - `_mm_and_si128(a, b)`, `_mm_or_si128(a, b)`, `_mm_xor_si128(a, b)`
  - `_mm_andnot_si128(a, b)` → calcola `NOT(a) AND b` (molto utile per mascheramenti).

![Operazioni logiche bitwise AND, OR, XOR](images/05_simd_p043.png)

### Shift, Shuffling, Packing, Unpacking, Conversione e Blending (slide 45–53)

| Categoria | Intrinsics principali | Comportamento ed esempi |
| --- | --- | --- |
| **Shift** (16, 32, 64 bit: SLL, SRL, SRA) | `_mm_slli_epi16(a, imm8)`<br>`_mm_sll_epi16(a, count)`<br>`_mm_slli_si128(a, imm8)` | Shift per elemento con immediato o registro `count`; `_mm_slli_si128` shifta l'intero registro a 128 bit di `imm8` **byte** |
| **Shuffling** | `_mm_shuffle_epi32(a, imm8)` | Smista le lane secondo `imm8` (es. `imm8 = 27 = 00011011₂` trasforma `A3 A2 A1 A0` → `A0 A1 A2 A3`) |
| **Packing unsigned** (con saturazione) | `_mm_packus_epi16(a, b)` (16→8)<br>`_mm_packus_epi32(a, b)` (32→16) | Impacchetta due registri saturando al range unsigned (es. `132000` → `65535`, `255` → `255`) |
| **Packing signed** (con saturazione) | `_mm_packs_epi16(a, b)` (16→8)<br>`_mm_packs_epi32(a, b)` (32→16) | Impacchetta due registri saturando al range signed (es. `-132000` → `-32768`, `180245` → `32767`) |
| **Unpacking** (interleaving) | `_mm_unpacklo_epi32(a, b)`<br>`_mm_unpackhi_epi32(a, b)` | Intercala le metà basse (`B1 A1 B0 A0`) o alte di `a` e `b` (disponibile per 8, 16, 32, 64 bit) |
| **Conversione (estensione)** | `_mm_cvtepi8_epi16(a)` | Estende con segno gli **8 byte meno significativi** di `a` a 8 interi signed a 16 bit |
| **Blending** | `_mm_blend_epi16(a, b, imm8)` (solo 16 bit)<br>`_mm_blendv_epi8(a, b, mask)` (solo 8 bit) | Seleziona elementi da `a` o `b` in base ai bit di `imm8` (es. `11001010`) oppure al **bit più significativo (MSB)** di ogni byte in `mask` (es. `80h` prende `b`, `00h` prende `a`) |

![Shift SIMD _mm_slli_epi16](images/05_simd_p045.png)

![Packing unsigned con saturazione _mm_packus_epi32](images/05_simd_p048.png)

![Unpacking / Interleaving _mm_unpacklo_epi32](images/05_simd_p050.png)

![Blending con registro maschera _mm_blendv_epi8](images/05_simd_p053.png)

### Confronti, Maschere, Programmazione Branchless e Min/Max (slide 55–65)

In SIMD esiste **un solo flusso di istruzioni**: non è possibile eseguire salti condizionati (*branch*) diversi per ciascuna lane. Al loro posto si usano **istruzioni di confronto** che producono **maschere** (`FFFFh` / tutti `1` se vero, `0000h` / tutti `0` se falso):

- **EQ:** `_mm_cmpeq_epi8/16/32/64`
- **GT (signed):** `_mm_cmpgt_epi8/16/32/64`
- **LT (signed):** `_mm_cmplt_epi8/16/32`

#### Esempio branchless: selezione dei minimi tra `prev_mins` e `new_data` (8× int16 signed, slide 58–62)

Poiché `_mm_blendv` **non esiste per interi a 16 bit**, si usano maschere e operazioni logiche bitwise:
1. `mask = _mm_cmplt_epi16(new_data, prev_mins);` (`FFFFh` dove `new_data < prev_mins`, `0000h` altrimenti).
2. `temp_1 = _mm_and_si128(mask, new_data);` (mantiene solo i nuovi minimi).
3. `temp_2 = _mm_andnot_si128(mask, prev_mins);` (mantiene solo i vecchi minimi rimasti validi; *(nota: la slide 61 scrive `_mm_pandnot_si128` / `_mm_por_si128`, i nomi standard degli intrinsics SSE sono `_mm_andnot_si128` e `_mm_or_si128`)*).
4. `prev_mins = _mm_or_si128(temp_1, temp_2);` (fonde i due risultati).

![Confronto senza branch e maschere SIMD](images/05_simd_p058.png)

#### Scrittura condizionata in memoria e istruzioni dedicate Min/Max
- **Scrittura condizionata (solo byte, latenza 6 clock, anche non allineata):**  
  `void _mm_maskmoveu_si128(__m128i a, __m128i mask, char* mem_addr)` — scrive in memoria solo i byte per cui l'MSB del corrispondente byte in `mask` è `1`, lasciando invariati gli altri.
- **Istruzioni dedicate Min/Max (8, 16, 32 bit signed e unsigned):**  
  `_mm_max_epi8/16/32`, `_mm_max_epu8/16/32` (e analoghe `_mm_min_*`).
- **Minimo con indice (`minpos`, solo 16 bit unsigned):**  
  `__m128i _mm_minpos_epu16(__m128i a)` — trova il minimo tra gli 8 elementi uint16 e restituisce il **valore minimo nei bit `[15..0]`** e il suo **indice nei bit `[18..16]`**.

---

## 5.5 Aritmetica SIMD, saturazione, operazioni orizzontali, SAD e moltiplicazioni

### Signed vs Unsigned e Saturazione (slide 67–75)

- Uno stesso byte (es. `10001111₂`) rappresenta `143` in unsigned ($[0, 255]$) oppure `-113` in signed ($[-128, +127]$). Le operazioni di somma e sottrazione usano le **stesse ALU**; inoltre la maggior parte delle istruzioni SIMD x86 **non modifica i FLAG della CPU**.
- **Saturazione:** elimina gli errori di wrap-around da overflow bloccando il risultato al valore estremo rappresentabile (es. in audio/video: `-100 + (-50) = -128` in byte signed).
- **Add/Sub su byte:**
  - Senza saturazione (signed o unsigned): `_mm_add_epi8(a, b)`, `_mm_sub_epi8(a, b)` (wrap-around in caso di overflow).
  - Con saturazione (**solo signed** `epi8` e `epi16`): `_mm_adds_epi8(a, b)`, `_mm_subs_epi8(a, b)`.

### Valore assoluto, Operazioni orizzontali, SAD, Media e Sign (slide 76–79, 88–90)

- **Valore assoluto (signed 8, 16, 32 bit):** `_mm_abs_epi8/16/32(a)`.

![Valore assoluto SIMD _mm_abs_epi32](images/05_simd_p076.png)

- **Add/Sub orizzontali** (sommano/sottraggono coppie di elementi adiacenti intra-registro):
  - Senza saturazione (signed 16 e 32 bit): `_mm_hadd_epi16/32(a, b)`, `_mm_hsub_epi16/32(a, b)`.
  - Con saturazione (**solo signed 16 bit**): `_mm_hadds_epi16(a, b)`, `_mm_hsubs_epi16(a, b)`.
  - Le somme/sottrazioni verticali esistono anche per registri a 64 bit (`__m64`).
- **SAD (*Sum of Absolute Differences*):** istruzioni dedicate molto usate in *computer vision* per misurare la similarità tra due immagini o patch.

![SAD — Sum of Absolute Differences](images/05_simd_p079.png)

- **Media approssimata (`avg`, solo unsigned 8 e 16 bit, latenza 1 clock):**  
  `_mm_avg_epu8(a, b)`, `_mm_avg_epu16(a, b)` — somma gli elementi corrispondenti e shifta a destra di 1 bit *(nota: nello standard Intel SSE, `PAVGB`/`PAVGW` calcola `(a + b + 1) >> 1` arrotondando per eccesso; le slide mostrano concettualmente `(a + b) >> 1` evidenziando la divisione per 2 via shift)*.
- **Cambio di segno condizionato (`sign`, signed 8, 16, 32 bit):**  
  `_mm_sign_epi8/16/32(a, b)` → `dest[i] = 0` se `b[i] == 0`; `a[i]` se `b[i] > 0`; `-a[i]` se `b[i] < 0`.

### Moltiplicazioni intere SIMD (slide 91–95)

Poiché il prodotto di due interi a $N$ bit richiede **$2N$ bit**, SSE offre diverse strategie:

| Intrinsic | Tipi supportati | Comportamento |
| --- | --- | --- |
| `_mm_mul_epu32(a, b)` / `_mm_mul_epi32(a, b)` | 32 bit (unsigned / signed) | Moltiplicazione **completa** $32 \times 32 \to 64\text{ bit}$, ma solo sulle **2 lane pari** (indici 0 e 2) |
| `_mm_mullo_epi16(a, b)` / `_mm_mullo_epi32(a, b)` | 16 o 32 bit | Moltiplica **tutte le lane** mantenendo solo la **parte bassa** (tronca i bit più significativi) |
| `_mm_mulhi_epu16(a, b)` / `_mm_mulhi_epi16(a, b)` | Solo 16 bit (unsigned / signed) | Moltiplica tutte le 8 lane mantenendo solo i **16 bit più significativi** del prodotto a 32 bit |
| `_mm_mulhrs_epi16(a, b)` (*Multiply High Round Scale*, **latenza 5 clock**) | Solo 16 bit signed | 1) Prodotto $16 \times 16 \to 32\text{ bit}$; 2) shift a destra di 14 bit (`>> 14`, tiene 18 bit); 3) somma `+1` per arrotondare; 4) memorizza i bit **`[16..1]`**. Esempio: $2000 \times 1000 = 2\,000\,000 \to \mathbf{61_{10}}$ |

![Moltiplicazione _mm_mulhrs_epi16](images/05_simd_p094.png)

---

## 5.6 Caso di studio: somma degli elementi di un array di byte unsigned

*(Slide 80–87)*

**Problema:** calcolare `unsigned int sum = 0; for (i = 0; i < length; i++) sum += A[i];` con `unsigned char A[length]`.

1. **Estensione 8 → 16 bit:** la somma di due byte richiede 9 bit (max $255 + 255 = 510$). Si convertono quindi i 16 byte di `XMM_1` in due registri da 8 elementi a 16 bit (`XMM_2` e `XMM_3`) usando `_mm_unpacklo_epi8` e `_mm_unpackhi_epi8` con un registro di tutti zeri `XMM_0`.

![Estensione 8->16 bit con unpack per la somma di un array](images/05_simd_p081.png)

2. **Confronto `add` verticale vs `hadd` orizzontale (slide 82–85):**

| Istruzione | Architetture di riferimento (Alderlake, Icelake Xeon, Sapphire Rapids, Skylake) | Latenza (clock) | Throughput (CPI) | Tipo risultato |
| --- | --- | --- | --- | --- |
| `_mm_add_epi16` (verticale) | Tutte le microarchitetture moderne Intel | **1** | **0.33** | Unsigned/Signed (stessa ALU) |
| `_mm_hadd_epi16` (orizzontale) | Tutte le microarchitetture moderne Intel | **2 – 3** | **1 – 2** | **Signed** |

Risulta nettamente più vantaggiosa **`_mm_add_epi16`** (minore latenza e miglior throughput/CPI).

3. **Gestione dell'overflow a 16 bit:**
   - Ogni lane a 16 bit unsigned può accumulare al massimo $65\,535$. Sommando coppie di byte ($\le 510$), dopo **128 addizioni** ($128 \times 16 = 2048$ byte) si raggiunge al massimo $128 \times 510 = 65\,280 \le 65\,535$; alla **129ª addizione** si può avere $129 \times 510 = 65\,790 > 65\,535$ (**overflow**!).
   - Se `length <= 2048`: accumulo diretto a 16 bit in sicurezza.
   - Se `length > 2048`, esistono **due soluzioni**:
     1. **Accumulo a blocchi di max 2048 elementi** in accumulatori a 16 bit, scaricati periodicamente in un accumulatore a **32 bit** (overhead di gestione del doppio loop, ma **meno istruzioni di unpack** e **maggiore parallelismo** a 8 vie).
     2. **Estensione diretta a 32 bit** in un unico ciclo: riduce il parallelismo a 4 vie, ma sposta il limite di overflow oltre $2^{32} / 2^{10} \times 4$ byte.
   - **Riduzione finale:** al termine del ciclo si sommano i 4 accumulatori a 32 bit in `XMM_4` tramite `unpack` + `add` e/o `_mm_extract_epi32`.

---

## 5.7 Intrinseci universali ed esercizi svolti

### Intrinseci universali (slide 97)

Per scrivere codice SIMD **portabile e indipendente dall'ISA target** (x86, ARM NEON/SVE, RISC-V RVV), esistono librerie di astrazione ad alte prestazioni:
- **OpenCV Universal Intrinsics:** https://docs.opencv.org/4.9.0/d6/dd1/tutorial_univ_intrin.html
- **Google Highway** (*Efficient and performance-portable vector software*): https://github.com/google/highway

### Sintesi e guida alla risoluzione degli esercizi proposti nelle slide

1. **Esercizio Copia Vettore (slide 36):**
   - Allocazione dinamica allineata: sostituire gli array statici con `char *A = (char*)_mm_malloc(N, 16);` (e `_mm_free`).
   - Misura con `__rdtsc()` prima e dopo il ciclo di copia.
   - Vettori non allineati: `_mm_load_si128` su puntatore non multiplo di 16 genera **Segmentation Fault (SIGSEGV)**; occorre passare a `_mm_loadu_si128` / `_mm_storeu_si128` (con lieve penalità).
   - Da `char` a `int`: impostare `DATA_SIZE = sizeof(int) = 4`, così ogni registro contiene 4 interi invece di 16 byte (`N * 4 / 16` iterazioni).
   - `_mm_clflush`: invalidando tutte le linee di cache prima del ciclo, il tempo di copia cresce drasticamente (tutti *cache miss* → accesso DRAM); invalidando subito dopo ogni lettura si evita l'inquinamento della cache ma si paga il costo dell'istruzione `clflush`.
2. **Esercizi Minimo in vettore di byte signed (slide 66):**
   - *Esercizio 1:* (i) Scalare: ciclo `if (A[i] < min) min = A[i];`; (ii) Maschere: `mask = _mm_cmplt_epi8(cur, mins)` + `AND` / `ANDNOT` / `OR`; (iii) Blending: qui **è possibile** usare `_mm_blendv_epi8(mins, cur, mask)` perché `blendv` supporta i byte!; (iv) Istruzione dedicata: `mins = _mm_min_epi8(mins, cur)` (la più veloce, 1 sola istruzione per 16 byte!).
   - *Esercizio 2 (Minimo + Indice):* mantenere un registro `idx_mins` e un registro `cur_idx` (incrementato di 16 a ogni iterazione o usando l'indice del blocco) aggiornando `idx_mins` con la **stessa maschera** (`_mm_blendv_epi8` o `AND`/`ANDNOT`/`OR`) generata da `_mm_cmplt_epi8(cur, mins)`.
3. **Esercizio Prodotto scalare tra vettori di 4 byte signed (slide 96):**
   - Caricare 16 byte (4 vettori da 4 byte `<u0,v0>`, `<u1,v1>`, `<u2,v2>`, `<u3,v3>`) da ciascun array; estendere i byte signed a 16 bit con `_mm_cvtepi8_epi16` (parte bassa e parte alta dopo shift di 8 byte); moltiplicare con `_mm_mullo_epi16` (il prodotto di due byte signed è in $[-16129, +16384]$, quindi **sta sempre in 16 bit signed senza overflow!**); sommare i 4 prodotti di ciascun vettore con due passi di `_mm_hadd_epi16` (o estendere a 32 bit prima della somma finale se serve evitare overflow su $4 \times 16384 = 65536 > 32767$!).

---

## 5.8 Appendice: Overflow su 4 bit (somme e sottrazioni unsigned e signed)

*(Slide 98–114)*

Per comprendere come l'hardware rileva l'overflow e applica la saturazione, le slide analizzano sistematicamente **16 casi su operandi a 4 bit**:
- **Range 4 bit unsigned:** $[0,\ 15]$ (`0000₂` .. `1111₂`).
- **Range 4 bit signed (Complemento a 2):** $[-8,\ +7]$ (`1000₂` .. `0111₂`).

### 1. Somme tra dati unsigned (4 bit) — Regola overflow: $C_{\text{out}} = 1$

| Operazione | Operando A | Operando B | Risultato 4 bit | $C_{\text{out}}$ | Overflow? | Risultato con saturazione |
| --- | --- | --- | --- | --- | --- | --- |
| `12 + 7` | `1100` (12) | `0111` (7) | `0011` (3) | `1` | **Sì** ($C_{\text{out}} = 1$) | **15** (`1111`) |
| `7 + 8` | `0111` (7) | `1000` (8) | `1111` (15) | `0` | No ($C_{\text{out}} = 0$) | 15 (`1111`) |
| `7 + 1` | `0111` (7) | `0001` (1) | `1000` (8) | `0` | No ($C_{\text{out}} = 0$) | 8 (`1000`) |
| `7 + 9` | `0111` (7) | `1001` (9) | `0000` (0) | `1` | **Sì** ($C_{\text{out}} = 1$) | **15** (`1111`) |

![Esempio somma unsigned 4 bit: 7 + 8](images/05_simd_p100.png)

### 2. Sottrazioni tra dati unsigned (4 bit, via C2 esteso a 5 bit) — Regola overflow: risultato negativo su 5 bit

| Operazione | Calcolo in C2 | Risultato 4 bit | Segno a 5 bit | Overflow? | Risultato con saturazione |
| --- | --- | --- | --- | --- | --- |
| `8 - 1` | `1000 + (1)C2` | `0111` (7) | `0` (positivo) | No | 7 (`0111`) |
| `1 - 7` | `0001 + (7)C2` | `1010` (10) | `1` (negativo) | **Sì** (underflow) | **0** (`0000`) |
| `14 - 12` | `1110 + (12)C2` | `0010` (2) | `0` (positivo) | No | 2 (`0010`) |
| `7 - 7` | `0111 + (7)C2` | `0000` (0) | `0` (positivo) | No | 0 (`0000`) |

### 3. Somme tra dati signed (4 bit C2) — Regola overflow: $C_{\text{in}} \oplus C_{\text{out}} = 1$

*(dove $C_{\text{in}}$ è il riporto in ingresso al bit di segno MSB e $C_{\text{out}}$ è il riporto in uscita dall'MSB)*

| Operazione | Operando A | Operando B | Risultato 4 bit | $C_{\text{in}}$ | $C_{\text{out}}$ | $C_{\text{in}} \oplus C_{\text{out}}$ | Overflow? | Risultato con saturazione |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `-8 + (-1)` | `1000` (-8) | `1111` (-1) | `0111` (+7) | `0` | `1` | `1` | **Sì** | **-8** (`1000`) |
| `-7 + (-1)` | `1001` (-7) | `1111` (-1) | `1000` (-8) | `1` | `1` | `0` | No | -8 (`1000`) |
| `+7 + (+1)` | `0111` (+7) | `0001` (+1) | `1000` (-8) | `1` | `0` | `1` | **Sì** | **+7** (`0111`) |
| `+7 + (-7)` | `0111` (+7) | `1001` (-7) | `0000` (0) | `1` | `1` | `0` | No | 0 (`0000`) |

![Esempio somma signed 4 bit: +7 + (+1) con overflow](images/05_simd_p109.png)

### 4. Sottrazioni tra dati signed (4 bit C2) — Regola overflow: $C_{\text{in}} \oplus C_{\text{out}} = 1$

| Operazione | Calcolo in C2 | Risultato 4 bit | $C_{\text{in}}$ | $C_{\text{out}}$ | $C_{\text{in}} \oplus C_{\text{out}}$ | Overflow? | Risultato con saturazione |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `-8 - (-1)` | `1000 + (-1)C2` (`0001`) | `1001` (-7) | `0` | `0` | `0` | No | -7 (`1001`) |
| `-7 - (-1)` | `1001 + (-1)C2` (`0001`) | `1010` (-6) | `0` | `0` | `0` | No | -6 (`1010`) |
| `-5 - (+5)` | `1011 + (+5)C2` (`1011`) | `0110` (+6) | `0` | `1` | `1` | **Sì** | **-8** (`1000`) |
| `+7 - (-7)` | `0111 + (-7)C2` (`0111`) | `1110` (-2) | `1` | `0` | `1` | **Sì** | **+7** (`0111`) |

*(Nota: nella slide 111 il testo introduttivo scrive per refuso `8 - (-1)` invece di `-8 - (-1)`, ma lo svolgimento binario utilizza correttamente `-8 = 1000₂`).*

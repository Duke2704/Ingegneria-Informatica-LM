#include <stdio.h>
#include <stdlib.h>
#include <cuda_runtime.h>
#include <string.h>
#include <time.h>
#include <sys/stat.h>
#include <sys/types.h>

// Include STB image libraries
#define STB_IMAGE_IMPLEMENTATION
#include "stb_image.h"
#define STB_IMAGE_WRITE_IMPLEMENTATION
#include "stb_image_write.h"

// Error checking macro
#define CHECK(call) \
{ \
    const cudaError_t error = call; \
    if (error != cudaSuccess) \
    { \
        fprintf(stderr, "Error: %s:%d, ", __FILE__, __LINE__); \
        fprintf(stderr, "code: %d, reason: %s\n", error, cudaGetErrorString(error)); \
        exit(1); \
    } \
}

// Kernel grayscale con loop sui frame (2D grid)
// Ogni thread processa un pixel in TUTTI i frame
__global__ void grayscale_loop(unsigned char* d_rgb, unsigned char* d_output,
                                int width, int height, int num_frames)
{
    
    int ix = blockIdx.x * blockDim.x + threadIdx.x; // Calcola la coordinata x del pixel
    int iy = blockIdx.y * blockDim.y + threadIdx.y; // Calcola la coordinata y del pixe
    int frames=num_frames;
    if (ix < width && iy < height) {
        for(int z=0;z<frames;z++){ //counter dei frame
            int pixelIdx = z * (width * height) + (iy * width + ix);
            int rgbOffset = pixelIdx * 3;
            int grayOffset = pixelIdx;

            unsigned char r = d_rgb[rgbOffset]; // Legge il valore rosso
            unsigned char g = d_rgb[rgbOffset + 1]; // Legge il valore verde
            unsigned char b = d_rgb[rgbOffset + 2]; // Legge il valore blu

            d_output[grayOffset] = (unsigned char)(0.299f * r + 0.587f * g + 0.114f * b);
        }
    }
}

// Kernel grayscale con griglia 3D
// Ogni thread processa UN pixel in UN frame
__global__ void grayscale_3D(unsigned char* d_rgb, unsigned char* d_output,
                              int width, int height, int num_frames)
{
    int ix = blockIdx.x * blockDim.x + threadIdx.x; // Calcola la coordinata x del pixel
    int iy = blockIdx.y * blockDim.y + threadIdx.y; // Calcola la coordinata y del pixel
    int iz = blockIdx.z * blockDim.z + threadIdx.z; // Calcola la coordinata z del pixel
    

    if (ix < width && iy < height && iz < num_frames) {
        int pixelIdx = iz * (width * height) + (iy * width + ix);
        int rgbOffset = pixelIdx * 3;
        int grayOffset = pixelIdx;

        unsigned char r = d_rgb[rgbOffset]; // Legge il valore rosso
        unsigned char g = d_rgb[rgbOffset + 1]; // Legge il valore verde
        unsigned char b = d_rgb[rgbOffset + 2]; // Legge il valore blu

        d_output[grayOffset] = (unsigned char)(0.299f * r + 0.587f * g + 0.114f * b);
    }
}

// Versione CPU per confronto
void grayscale_cpu(unsigned char* rgb, unsigned char* output,
                   int width, int height, int num_frames)
{
    for(int z=0; z < num_frames;z++){
        for (int y = 0; y < height; y++) { // Ciclo su tutte le righe dell'immagine
            for (int x = 0; x < width; x++) { // Ciclo su tutti i pixel di una riga
                int idx= z*width*height + (y*width + x);
                int rgbOffset = idx *3; // Calcola l'offset per il pixel RGB
                int grayOffset = idx; // Calcola l'offset per il pixel in scala di grigi
                unsigned char r = rgb[rgbOffset]; // Legge il valore rosso
                unsigned char g = rgb[rgbOffset + 1]; // Legge il valore verde
                unsigned char b = rgb[rgbOffset + 2]; // Legge il valore blu
                
                output[grayOffset] = (unsigned char)(0.299f * r + 0.587f * g + 0.114f * b); // RGB->Gray
            }
        }
    }
}

// Funzione per verificare correttezza
bool verifyResults(unsigned char* cpu_result, unsigned char* gpu_result, 
                   int size, const char* label)
{
    int errors = 0;
    for (int i = 0; i < size; i++) {
        // Tolleriamo differenze di ±1 dovute ad arrotondamenti
        int diff = abs((int)cpu_result[i] - (int)gpu_result[i]);
        if (diff > 1) {
            errors++;
            if (errors <= 5) {
                printf("Mismatch at index %d: CPU=%d, %s=%d (diff=%d)\n", 
                       i, cpu_result[i], label, gpu_result[i], diff);
            }
        }
    }
    
    if (errors > 0) {
        printf("Total errors: %d / %d (%.2f%%)\n", 
               errors, size, 100.0f * errors / size);
    }
    
    return errors == 0;
}

// Funzione per caricare "video" (sequenza di immagini)
unsigned char* loadVideoFrames(const char* pattern, int* width, int* height, 
                               int* num_frames, int max_frames)
{
    unsigned char** frames = (unsigned char**)malloc(max_frames * sizeof(unsigned char*));
    int channels;
    int frame_count = 0;
    
    printf("Caricamento frame:\n");
    for (int i = 0; i < max_frames; i++) {
        char filename[256];
        snprintf(filename, sizeof(filename), pattern, i);
        
        int w, h, c;
        unsigned char* frame = stbi_load(filename, &w, &h, &c, 3);  // Forza RGB
        
        if (!frame) {
            if (i == 0) {
                printf("Errore: impossibile caricare il primo frame %s\n", filename);
                free(frames);
                return NULL;
            }
            break;  // Fine dei frame
        }
        
        // Verifica dimensioni consistenti
        if (i == 0) {
            *width = w;
            *height = h;
        } else {
            if (w != *width || h != *height) {
                printf("Errore: frame %d ha dimensioni diverse (%dx%d vs %dx%d)\n", 
                       i, w, h, *width, *height);
                stbi_image_free(frame);
                break;
            }
        }
        
        frames[frame_count++] = frame;
        printf("  Frame %d: %dx%d\n", i, w, h);
    }
    
    if (frame_count == 0) {
        free(frames);
        return NULL;
    }
    
    *num_frames = frame_count;
    
    // Crea buffer contiguo per tutti i frame
    size_t frame_size = (*width) * (*height) * 3;
    size_t total_size = frame_size * frame_count;
    unsigned char* video = (unsigned char*)malloc(total_size);
    
    for (int i = 0; i < frame_count; i++) {
        memcpy(video + i * frame_size, frames[i], frame_size);
        stbi_image_free(frames[i]);
    }
    
    free(frames);
    return video;
}

int main(int argc, char **argv) 
{
    if (argc < 4) {
        printf("Usage: %s <frame_pattern> <block_size> <method> [max_frames]\n", argv[0]);
        printf("Method: loop (2D grid + loop) or 3d (3D grid)\n");
        printf("Max_frames: numero massimo di frame da processare (default: 1000)\n");
        printf("Example: %s \"../Videos/frame_%%03d.jpg\" 16 loop 100\n", argv[0]);
        printf("         %s \"../Videos/frame_%%03d.jpg\" 16 3d 50\n", argv[0]);
        return 1;
    }

    const char* framePattern = argv[1];
    int blockSize = atoi(argv[2]);
    const char* method = argv[3];
    int max_frames = (argc >= 5) ? atoi(argv[4]) : 1000;
    
    bool use_3d = (strcmp(method, "3d") == 0);

    // ========== Caricamento video ==========
    int width, height, num_frames;
    unsigned char* h_input = loadVideoFrames(framePattern, &width, &height, 
                                             &num_frames, max_frames);
    if (!h_input) {
        printf("Error loading video frames\n");
        return 1;
    }
    
    printf("\nVideo caricato: %d frame di %dx%d\n", num_frames, width, height);
    printf("Metodo: %s\n", use_3d ? "Griglia 3D" : "Loop 2D");

    // ========== Allocazione memoria ==========

    int frame_size=height * width;
    int video_size=frame_size * num_frames;
    int num_bytes= video_size * 3;
    unsigned char *gpu_out = (unsigned char *)malloc(num_bytes);
    unsigned char *cpu_out = (unsigned char *)malloc(num_bytes);
    dim3 grid, block;

    if(!use_3d){
        block=dim3(blockSize, blockSize);
        grid=dim3((width + block.x - 1) / block.x, (height + block.y - 1) / block.y);
    }
    else{
        block=dim3(blockSize, blockSize, 4);
        grid=dim3((width + block.x - 1) / block.x, (height + block.y - 1) / block.y, (num_frames + block.z - 1) / block.z);
    }

    printf("\n\nesecuzione GPU...\n");
    unsigned char *d_in, *d_out;
    CHECK(cudaMalloc((void **)&d_in, num_bytes));
    CHECK(cudaMalloc((void **)&d_out, video_size));

    CHECK(cudaMemcpy(d_in,h_input, num_bytes, cudaMemcpyHostToDevice));
    
    // ========== Esecuzione GPU ==========

    if(!use_3d){
        grayscale_loop<<<grid, block>>>(d_in,d_out,width,height,num_frames);
    }
    else{
        grayscale_3D<<<grid, block>>>(d_in,d_out,width,height,num_frames);
    }

    CHECK(cudaGetLastError()); // Utile per intercettare eventuali errori di lancio kernel
    CHECK(cudaDeviceSynchronize());
    CHECK(cudaMemcpy(gpu_out, d_out, video_size, cudaMemcpyDeviceToHost));

    // ========== Esecuzione CPU ==========
    printf("\nEsecuzione CPU...\n");
    
    clock_t cpu_start = clock();
    grayscale_cpu(h_input, cpu_out, width, height, num_frames);
    clock_t cpu_end = clock();
    
    double cpu_time = ((double)(cpu_end - cpu_start)) / CLOCKS_PER_SEC * 1000.0;
    printf("Tempo CPU: %.3f ms\n", cpu_time);

    // ========== Verifica correttezza ==========
    printf("\nVerifica correttezza...\n");
    bool correct = verifyResults(cpu_out, gpu_out, video_size, "GPU");
    
    if (correct) {
        printf("✓ Test PASSATO: GPU e CPU producono lo stesso risultato\n");
    } else {
        printf("✗ Test FALLITO: GPU e CPU producono risultati diversi\n");
    }

    // ========== Salvataggio frame output ==========
    printf("\nSalvataggio frame output...\n");
    
    // Crea directory output (ignora errore se esiste già)
    #ifdef _WIN32
        system("mkdir output_frames 2>nul");
    #else
        system("mkdir -p output_frames 2>/dev/null");
    #endif
    
    // Salva alcuni frame di esempio
    int frames_to_save = (num_frames < 10) ? num_frames : 10;
    for (int i = 0; i < frames_to_save; i++) {
        char filename[256];
        snprintf(filename, sizeof(filename), "output_frames/frame_%03d_gpu.png", i);
        
        unsigned char* frame_data = gpu_out + i * width * height;
        stbi_write_png(filename, width, height, 1, frame_data, width);
        
        if (i == 0) {
            printf("  Salvato frame %d", i);
        } else if (i == frames_to_save - 1) {
            printf(", ..., %d\n", i);
        }
    }
    
    printf("Frame salvati in: output_frames/\n");
    printf("Total frames processed: %d\n", num_frames);
    printf("Compression ratio: %.2fx (RGB -> Grayscale)\n", 
           (float)num_bytes / video_size);

    // ========== Cleanup ==========
    stbi_image_free(h_input);
    free(cpu_out);
    free(gpu_out);
    CHECK(cudaFree(d_in));
    CHECK(cudaFree(d_out));
    CHECK(cudaDeviceReset());
    return 0;
}

// NON TESTATO
#include <stdio.h>
#include <stdlib.h>
#include <cuda_runtime.h>
#include <string.h>
#include <time.h>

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

__global__ void downsample2x2(unsigned char* d_input, unsigned char* d_output,
                               int width, int height, int channels)
{
    int ix = blockIdx.x * blockDim.x + threadIdx.x; // Calcola la coordinata x del pixel
    int iy = blockIdx.y * blockDim.y + threadIdx.y; // Calcola la coordinata y del pixe

    if(ix<width && iy <height){
        int idx=iy*width + ix
        int p1=channels*2*(iy * width + ix);
        int p2=channels*2*(iy * width + ix+1)
        int p3=channels*2*(iy * width + ix);
        int p4=channels*2*((iy+1) * width + ix+1)
        unsigned char r[4], g[4], b[4];
        unsigned char rf,gf,bf;
        r[0]=d_input[p1];
        r[1]=d_input[p2];
        r[2]=d_input[p3];
        r[3]=d_input[p4];
        
        g[0]=d_input[p1+1];
        g[1]=d_input[p2+1];
        g[2]=d_input[p3+1];
        g[3]=d_input[p4+1];
        
        b[0]=d_input[p1+2];
        b[1]=d_input[p2+2];
        b[2]=d_input[p3+2];
        b[3]=d_input[p4+2];

        for(int i=0;i<4;i++){
            rf+=r[i];
            gf+=g[i];
            bf+=b[i];
        }

        rf=rf/4;
        gf=gf/4;
        bf=bf/4;

        d_output[idx]=(unsigned char)(0.299f * rf + 0.587f * gf + 0.114f * bf);
    }
}

// Versione CPU naive per confronto
void downsample2x2_cpu(unsigned char* input, unsigned char* output,
                       int input_width, int input_height, int channels)
{
    int out_width = input_width / 2;
    int out_height = input_height / 2;

    for (int y = 0; y < out_height; y++) {
        for (int x = 0; x < out_width; x++) {
            int in_x = x * 2;
            int in_y = y * 2;

            // Indici dei 4 pixel nell'immagine originale (2x2)
            int p1 = (in_y * input_width + in_x) * channels;             // Alto-Sinistra
            int p2 = (in_y * input_width + (in_x + 1)) * channels;       // Alto-Destra
            int p3 = ((in_y + 1) * input_width + in_x) * channels;       // Basso-Sinistra
            int p4 = ((in_y + 1) * input_width + (in_x + 1)) * channels; // Basso-Destra

            int out_idx = (y * out_width + x) * channels;

            // Calcola la media per ogni canale (1 per grayscale, 3 per RGB)
            for (int c = 0; c < channels; c++) {
                int sum = input[p1 + c] + input[p2 + c] + input[p3 + c] + input[p4 + c];
                output[out_idx + c] = (unsigned char)(sum / 4);
            }
        }
    }

}

// Funzione per verificare correttezza
bool verifyResults(unsigned char* cpu_result, unsigned char* gpu_result, 
                   int size)
{
    int errors = 0;
    for (int i = 0; i < size; i++) {
        // Tolleriamo differenze di ±1 dovute ad arrotondamenti
        int diff = abs((int)cpu_result[i] - (int)gpu_result[i]);
        if (diff > 1) {
            errors++;
            if (errors <= 5) {
                printf("Mismatch at index %d: CPU=%d, GPU=%d (diff=%d)\n", 
                       i, cpu_result[i], gpu_result[i], diff);
            }
        }
    }
    
    if (errors > 0) {
        printf("Total errors: %d / %d (%.2f%%)\n", 
               errors, size, 100.0f * errors / size);
    }
    
    return errors == 0;
}

int main(int argc, char **argv) 
{
    if (argc < 3) {
        printf("Usage: %s <input_image> <block_size>\n", argv[0]);
        printf("Example: %s input.png 16\n", argv[0]);
        printf("Note: Input image dimensions must be even numbers\n");
        return 1;
    }

    const char* inputFile = argv[1];
    int blockSize = atoi(argv[2]);

    // ========== Caricamento immagine ==========
    int width, height, channels;
    unsigned char* h_input = stbi_load(inputFile, &width, &height, &channels, 0);
    if (!h_input) {
        printf("Error loading image %s\n", inputFile);
        return 1;
    }
    printf("Image loaded: %dx%d with %d channels\n", width, height, channels);

    // Verifica che le dimensioni siano pari
    if (width % 2 != 0 || height % 2 != 0) {
        printf("Warning: Image dimensions should be even for 2x downsampling\n");
        printf("Output will use dimensions: %dx%d\n", width/2, height/2);
    }

    // ========== Allocazione memoria ==========
    
    
    int frame_size=height * width;
    int num_bytes= frame_size * channels;
    int num_bytes_out = (height/2) * (width /2) * channels;
    unsigned char *gpu_out = (unsigned char *)malloc(num_bytes_out);
    unsigned char *cpu_out = (unsigned char *)malloc(num_bytes_out);
    dim3 grid, block;

    
    block=dim3(blockSize, blockSize);
    grid=dim3((width/2 + block.x - 1) / block.x, (height/2 + block.y - 1) / block.y);

    printf("\n\nesecuzione GPU...\n");
    unsigned char *d_in, *d_out;
    CHECK(cudaMalloc((void **)&d_in, num_bytes));
    CHECK(cudaMalloc((void **)&d_out, num_bytes_out));

    CHECK(cudaMemcpy(d_in,h_input, num_bytes, cudaMemcpyHostToDevice));
    // ========== Esecuzione GPU ==========

    
    downsample2x2<<<block,grid>>>(d_in,d_out,width,height,channels);
    CHECK(cudaGetLastError()); // Utile per intercettare eventuali errori di lancio kernel
    CHECK(cudaDeviceSynchronize());
    CHECK(cudaMemcpy(gpu_out, d_out, num_bytes_out, cudaMemcpyDeviceToHost));


    // ========== Esecuzione CPU ==========
    printf("\nEsecuzione CPU...\n");
    
    clock_t cpu_start = clock();
    downsample2x2_cpu(h_input, h_output_cpu, width, height, channels);
    clock_t cpu_end = clock();
    
    double cpu_time = ((double)(cpu_end - cpu_start)) / CLOCKS_PER_SEC * 1000.0;
    printf("Tempo CPU: %.3f ms\n", cpu_time);

    // ========== Verifica correttezza ==========
    printf("\nVerifica correttezza...\n");
    bool correct = verifyResults(h_output_cpu, h_output_gpu, output_size);
    
    if (correct) {
        printf("✓ Test PASSATO: GPU e CPU producono lo stesso risultato\n");
    } else {
        printf("✗ Test FALLITO: GPU e CPU producono risultati diversi\n");
    }

    // ========== Salvataggio immagini ==========
    stbi_write_png("output_gpu.png", output_width, output_height, channels, 
                   h_output_gpu, output_width * channels);
    stbi_write_png("output_cpu.png", output_width, output_height, channels, 
                   h_output_cpu, output_width * channels);
    printf("\nImmagini salvate: output_gpu.png, output_cpu.png\n");
    printf("Dimensioni output: %dx%d (%.1f%% dell'originale)\n", 
           output_width, output_height, 
           100.0 * output_size / input_size);

    // ========== Cleanup ==========
    
    stbi_image_free(h_input);
    free(cpu_out);
    free(gpu_out);
    CHECK(cudaFree(d_in));
    CHECK(cudaFree(d_out));
    CHECK(cudaDeviceReset());
    return 0;
    
}

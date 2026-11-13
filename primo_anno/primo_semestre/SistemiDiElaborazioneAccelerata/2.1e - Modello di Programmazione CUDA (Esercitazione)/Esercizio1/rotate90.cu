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

// Kernel unico per rotazione 90° oraria o antioraria
// direction = 1 → clockwise, -1 → counterclockwise
__global__ void rotate90(unsigned char* in, unsigned char* out, int width, int height, int channels, int direction)
{
    int ix = blockIdx.x * blockDim.x + threadIdx.x; // Calcola la coordinata x del pixel
    int iy = blockIdx.y * blockDim.y + threadIdx.y;
    if (ix < width && iy < height) {
        int src = (iy * width + ix) * 3; // dove LEGGO
        int dst = (ix * height + iy) * 3; // dove SCRIVO
        out[dst] = in[src]; // R
        out[dst + 1] = in[src + 1]; // G
        out[dst + 2] = in[src + 2]; // B
    }

}

// Versione CPU unica per entrambe le direzioni
void rotate90_cpu(unsigned char* in, unsigned char* out,
                  int width, int height, int channels, int direction)
{
    for(int y=0;y<height;y++){
        for(int x=0;x<height;x++){
            int rgbOffset = (y * width + x) * 3; // Calcola l'offset per il pixel RGB
            unsigned char r = in[rgbOffset]; // Legge il valore rosso
            unsigned char g = in[rgbOffset + 1]; // Legge il valore verde
            unsigned char b = in[rgbOffset + 2]; // Legge il valore blu
            out[dst] = in[src]; // R
            out[dst + 1] = in[src + 1]; // G
            out[dst + 2] = in[src + 2]; // B
        }
    }
}

// Verifica correttezza
bool verifyResults(unsigned char* cpu_result, unsigned char* gpu_result, int size)
{
    for (int i = 0; i < size; i++) {
        if (cpu_result[i] != gpu_result[i]) {
            printf("Mismatch at index %d: CPU=%d, GPU=%d\n",
                   i, cpu_result[i], gpu_result[i]);
            return false;
        }
    }
    return true;
}

int main(int argc, char **argv)
{
    if (argc < 4) {
        printf("Usage: %s <input_image> <block_size> <direction>\n", argv[0]);
        printf("  direction: cw (clockwise) or ccw (counterclockwise)\n");
        printf("Example: %s input.png 16 cw\n", argv[0]);
        printf("Example: %s input.png 16 ccw\n", argv[0]);
        return 1;
    }

    const char* inputFile = argv[1];
    int blockSize = atoi(argv[2]);
    const char* dirStr = argv[3];

    int direction;
    if (strcmp(dirStr, "cw") == 0) {
        direction = 1;
        printf("Rotazione: senso orario (cw)\n");
    } else if (strcmp(dirStr, "ccw") == 0) {
        direction = -1;
        printf("Rotazione: senso antiorario (ccw)\n");
    } else {
        printf("Errore: direzione non valida. Usare 'cw' o 'ccw'\n");
        return 1;
    }

    // Caricamento immagine
    int width, height, channels;
    unsigned char* h_input = stbi_load(inputFile, &width, &height, &channels, 0);
    if (!h_input) {
        printf("Error loading image %s\n", inputFile);
        return 1;
    }
    printf("Image loaded: %dx%d with %d channels\n", width, height, channels);

    // Allocazione memoria
    int image_size=width*height
    int rgb_size= image_size*3
    unsigned char *gpu_out = (unsigned char *)malloc(rgb_size);
    unsigned char *cpu_out = (unsigned char *)malloc(rgb_size);

    // TODO

    // Configurazione kernel
    dim3 block(32, 32); // Dimensione del blocco: 32x32 thread (altre dimensioni possibili)
    dim3 grid((width + block.x - 1) / block.x, (height + block.y - 1) / block.y);


    // TODO

    // GPU
    printf("\nEsecuzione GPU...\n");
    unsigned char *d_in, *d_out;
    CHECK(cudaMalloc((void **)&d_in, rgbSize)); // Alloca memoria GPU per l'immagine RGB
    CHECK(cudaMalloc((void **)&d_out, rgb_size)); // Alloca memoria GPU per l'output
    // Trasferisce i dati dall'host al device
    CHECK(cudaMemcpy(d_in, h_input, rgbSize, cudaMemcpyHostToDevice));

    // TODO

    // CPU
    printf("\nEsecuzione CPU...\n");
    clock_t cpu_start = clock();
    rotate90_cpu(h_input, h_output_cpu, width, height, channels, direction);
    clock_t cpu_end = clock();
    double cpu_time = ((double)(cpu_end - cpu_start)) / CLOCKS_PER_SEC * 1000.0;
    printf("Tempo CPU: %.3f ms\n", cpu_time);

    // Verifica
    printf("\nVerifica correttezza...\n");
    bool correct = verifyResults(h_output_cpu, h_output_gpu, output_size);
    printf(correct ? "✓ Test PASSATO\n" : "✗ Test FALLITO\n");

    // Salvataggio
    stbi_write_png("output_gpu.png", height, width, channels, h_output_gpu, height * channels);
    stbi_write_png("output_cpu.png", height, width, channels, h_output_cpu, height * channels);
    printf("\nImmagini salvate: output_gpu.png, output_cpu.png\n");

    // Cleanup

    stbi_image_free(h_input);
    free(cpu_out);
    free(gpu_out);
    CHECK(cudaFree(d_in));
    CHECK(cudaFree(d_out));
    // Resetta il device CUDA
    CHECK(cudaDeviceReset());
    return 0;

    return 0;
}

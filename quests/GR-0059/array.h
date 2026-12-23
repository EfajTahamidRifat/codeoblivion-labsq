#ifndef ARRAY_H
#define ARRAY_H
#include <stdbool.h>
#include <stddef.h>

typedef struct {
    int *data;
    size_t length;
    size_t capacity;
} Array;

/* Makes an empty array with no memory. */
void array_init(Array *a);
/* Adds a value at the end. Returns false if there is no memory, and then the array is unchanged. */
bool array_push(Array *a, int value);
/* Puts the value at index in *out. Returns false if index is outside the array. */
bool array_get(const Array *a, size_t index, int *out);
/* Frees the memory. The array is empty afterwards. */
void array_free(Array *a);

#endif

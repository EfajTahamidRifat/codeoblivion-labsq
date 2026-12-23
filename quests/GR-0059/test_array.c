#include "array.h"
#include <stdio.h>
#include <stdlib.h>

#define CHECK(x) do { if (!(x)) { printf("FAILED line %d: %s\n", __LINE__, #x); exit(1); } } while (0)

int main(void) {
    Array a;
    int v = -7;
    array_init(&a);
    CHECK(a.length == 0 && a.capacity == 0 && a.data == NULL);
    CHECK(!array_get(&a, 0, &v) && v == -7);

    size_t grew = 0, before = 0;
    for (int i = 0; i < 10000; i++) {
        CHECK(array_push(&a, i * 3));
        CHECK(a.length == (size_t)i + 1 && a.capacity >= a.length);
        if (a.capacity != before) {
            CHECK(before == 0 || a.capacity == before * 2);
            before = a.capacity;
            grew++;
        }
    }
    CHECK(grew < 20);
    CHECK(array_get(&a, 0, &v) && v == 0);
    CHECK(array_get(&a, 9999, &v) && v == 29997);
    v = -7;
    CHECK(!array_get(&a, 10000, &v) && v == -7);

    array_free(&a);
    CHECK(a.length == 0 && a.capacity == 0 && a.data == NULL);
    CHECK(array_push(&a, 5) && array_get(&a, 0, &v) && v == 5);
    array_free(&a);
    array_free(&a);
    puts("All checks passed");
    return 0;
}

# Build a dynamic array

Edit `array.c`. The functions are described in `array.h`. The tests run with memory checks, so leaks and bad access fail.

- Start with no memory. Double the capacity when it is full.
- `array_get` returns false for an index outside the array and leaves `out` alone.
- After `array_free` the array is empty and can be used again.

#!/usr/bin/env bash
set -euo pipefail
cc -std=c11 -Wall -Wextra -Werror -g -fsanitize=address,undefined array.c test_array.c -o /tmp/test_array
/tmp/test_array

#!/usr/bin/env bash
set -euo pipefail
rm -rf build && mkdir build
javac -d build Bank.java BankTest.java
java -cp build BankTest

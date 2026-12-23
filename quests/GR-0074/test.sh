#!/usr/bin/env bash
set -euo pipefail
php -d zend.assertions=1 -d assert.exception=1 test.php

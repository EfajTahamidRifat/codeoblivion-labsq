# Build a CLI argument parser

Edit `src/lib.rs`. Write `parse(args: &[String]) -> Result<Config, String>`. The program name is not in the list.

- `--verbose` or `-v` sets `verbose`.
- `--count N` or `-n N` sets `count`. The default is 1. N must be a whole number above 0.
- One file name is required. It may come before or after the options.
- An unknown option, a missing value, a missing file or a second file returns an `Err` with a helpful text that is not empty.
- Never panic.

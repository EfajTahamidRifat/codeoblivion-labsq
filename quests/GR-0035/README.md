# Build a command-line bank

Edit `Bank.java`. The menu is up to you; the rules are tested. Amounts are whole cents in a `long`.

- `open(name)` creates an account with 0. Opening the same name twice throws `IllegalArgumentException`.
- `deposit(name, cents)` and `withdraw(name, cents)` need an amount above 0, or they throw `IllegalArgumentException`.
- Taking out more than the balance throws `IllegalStateException`.
- `transfer(from, to, cents)` follows the same rules. If it fails, neither account changes.
- `balance(name)` returns the cents. An unknown name always throws `IllegalArgumentException`.

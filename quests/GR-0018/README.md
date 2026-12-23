# Catch the mutable default bug

`cart.py` has a famous bug: every customer shares one shopping cart. Fix both functions.

- `add_item(item, cart=None)` adds the item and returns the cart. Without a cart it starts a new, empty one.
- An empty cart that the caller passes in must be used, not replaced.
- `count_words(text, counts=None)` works the same way with a dictionary.

# Validate data at the border

Edit `parse.ts`. Write `parseUser(input: unknown)`.

- Good data returns `{ ok: true, value }`, where value has only `name`, `age`, `email` and `address: { city }`. Drop any extra fields.
- Bad data returns `{ ok: false, field }`, where field is the first wrong field in this order: `name`, `age`, `email`, `address`, `address.city`. If the input is not an object, field is `input`.
- `name` and `address.city` are texts that are not empty. `age` is a whole number from 0 to 150. `email` may be missing, but if it is there it must contain `@`.
- Never throw.

# Build a file organizer

Edit `organizer.py`. Write `organize(folder, dry_run=False)`.

- Move each file into a folder named after its extension in lower case, such as `pdf`. Files with no extension go to `other`.
- Return a list of `(old_path, new_path)` pairs.
- With `dry_run=True`, return the same list but change nothing.
- Never overwrite a file. If `pdf/a.pdf` exists, use `a-1.pdf`, then `a-2.pdf`.
- Leave folders inside the folder alone.
- Raise `NotADirectoryError` if the folder does not exist.

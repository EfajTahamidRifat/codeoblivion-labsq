import tempfile, unittest
from pathlib import Path
from organizer import organize


class OrganizerTest(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.dir = Path(self.tmp.name)
        self.addCleanup(self.tmp.cleanup)

    def put(self, name, text="x"):
        p = self.dir / name
        p.parent.mkdir(parents=True, exist_ok=True)
        p.write_text(text)

    def files(self):
        return sorted(str(p.relative_to(self.dir)) for p in self.dir.rglob("*") if p.is_file())

    def test_moves_by_extension(self):
        for n in ("a.pdf", "b.TXT", "c"): self.put(n)
        moves = organize(self.dir)
        self.assertEqual(self.files(), ["other/c", "pdf/a.pdf", "txt/b.TXT"])
        self.assertEqual(len(moves), 3)

    def test_dry_run_changes_nothing(self):
        self.put("a.pdf")
        moves = organize(self.dir, dry_run=True)
        self.assertEqual(self.files(), ["a.pdf"])
        self.assertEqual(Path(moves[0][1]).name, "a.pdf")

    def test_never_overwrites(self):
        self.put("pdf/a.pdf", "old"); self.put("pdf/a-1.pdf", "older"); self.put("a.pdf", "new")
        organize(self.dir)
        self.assertEqual((self.dir / "pdf/a.pdf").read_text(), "old")
        self.assertEqual((self.dir / "pdf/a-1.pdf").read_text(), "older")
        self.assertEqual((self.dir / "pdf/a-2.pdf").read_text(), "new")

    def test_running_twice_is_safe(self):
        self.put("a.pdf"); organize(self.dir)
        self.assertEqual(organize(self.dir), [])
        self.assertEqual(self.files(), ["pdf/a.pdf"])

    def test_missing_folder(self):
        with self.assertRaises(NotADirectoryError): organize(self.dir / "nope")


if __name__ == "__main__": unittest.main()

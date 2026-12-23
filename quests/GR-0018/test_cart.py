import unittest
from cart import add_item, count_words


class CartTest(unittest.TestCase):
    def test_new_cart_each_time(self):
        self.assertEqual(add_item("pen"), ["pen"])
        self.assertEqual(add_item("book"), ["book"])

    def test_uses_the_given_cart(self):
        mine = []
        self.assertIs(add_item("pen", mine), mine)
        add_item("book", mine)
        self.assertEqual(mine, ["pen", "book"])

    def test_new_counts_each_time(self):
        self.assertEqual(count_words("a b a"), {"a": 2, "b": 1})
        self.assertEqual(count_words("b"), {"b": 1})

    def test_uses_the_given_counts(self):
        counts = {}
        self.assertIs(count_words("a", counts), counts)
        count_words("a", counts)
        self.assertEqual(counts, {"a": 2})


if __name__ == "__main__": unittest.main()

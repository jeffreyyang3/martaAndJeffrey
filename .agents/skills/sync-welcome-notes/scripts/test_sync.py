import unittest
from sync import HEADER, plan


class SyncTests(unittest.TestCase):
    def setUp(self):
        self.site = {"A B": {"welcomeNote": "existing", "tableNumber": 4},
                     "C D": {"welcomeNote": "old", "tableNumber": 2}}
        self.rows = [HEADER, ["C", "D", "Hi & <hello>\nLine 2"],
                     ["A", "B", "Placeholder welcome for A B"]]

    def test_reordered_and_repeat(self):
        changes, count = plan(self.site, self.rows)
        self.assertEqual((changes, count), ({"C D": self.rows[1][2]}, 1))
        self.site["C D"]["welcomeNote"] = changes["C D"]
        self.assertEqual(plan(self.site, self.rows)[0], {})
        self.assertEqual(plan(self.site, self.rows, True)[0], {"A B": self.rows[2][2]})

    def test_reject_invalid_snapshot(self):
        for extra in [[], [self.rows[1]], [["Z", "D", "hi"]], [["A", "B"]],
                      [["A", "B", " "]], [["A", "B", "Placeholder welcome for C D"]]]:
            with self.subTest(extra=extra), self.assertRaises(ValueError):
                plan(self.site, self.rows[:2] + extra)

    def test_whitespace_and_case(self):
        self.site["C\u00a0D"] = self.site.pop("C D")
        self.assertIn("C\u00a0D", plan(self.site, self.rows)[0])
        self.rows[1][0] = "c"
        with self.assertRaises(ValueError):
            plan(self.site, self.rows)


if __name__ == "__main__":
    unittest.main()

"""Synthetic tests only; no official numerical data included."""
import importlib.util
from pathlib import Path
import unittest

spec = importlib.util.spec_from_file_location("stage", Path(__file__).with_name("stage-ugc-history.py"))
stage = importlib.util.module_from_spec(spec)
spec.loader.exec_module(stage)


class HistoryTest(unittest.TestCase):
    def page(self):
        return "\n".join(d.replace("-", " ") + "  1.0000 NQC -0.0100" for d in stage.DISTRICTS)

    def test_complete(self):
        rows, widths, issues = stage.parse_page(self.page())
        self.assertEqual(len(rows), 25)
        self.assertEqual(widths, [3])
        self.assertEqual(issues, [])
        self.assertEqual(rows["Colombo"][1], "NQC")

    def test_missing_or_invalid(self):
        rows, widths, issues = stage.parse_page(self.page().replace("Colombo  1.0000", "Colombo  ?"))
        self.assertNotIn("Colombo", rows)
        self.assertTrue(issues)

    def test_duplicate(self):
        self.assertTrue(stage.parse_page(self.page() + "\nColombo 1.0000 NQC -0.0100")[2])

    def test_width_mismatch(self):
        self.assertIn("inconsistent token counts",
                      stage.parse_page(self.page().replace("Colombo  1.0000 NQC", "Colombo  1.0000"))[2])

    def test_historical_spelling(self):
        rows, _, issues = stage.parse_page(self.page().replace("Monaragala", "Moneragala"))
        self.assertIn("Monaragala", rows)
        self.assertEqual(issues, [])


if __name__ == "__main__":
    unittest.main()

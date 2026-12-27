import csv
import importlib.util
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest

SCRIPT = Path(__file__).with_name("search-demand-audit.py")
spec = importlib.util.spec_from_file_location("audit", SCRIPT)
audit = importlib.util.module_from_spec(spec)
spec.loader.exec_module(audit)


class DemandAuditTests(unittest.TestCase):
    def test_priority_and_boundaries(self):
        rows = audit.opportunities({"a": (1, 50, 5), "b": (0, 90, 5.01), "c": (0, 60, 20),
                                    "d": (0, 100, 20.01), "e": (0, 24, 1), "f": (0, 50, 0)}, "query", 25)
        self.assertEqual([r["dimension"] for r in rows], ["d", "b", "c", "a"])
        self.assertEqual([r["review_action"] for r in rows], ["research_content_gap", "inspect_near_page_one",
                                                             "inspect_near_page_one", "maintain_and_check_intent"])
        self.assertEqual(rows[-1]["ctr_percent"], 2)
        self.assertTrue(all(r["section"] == "unassigned_query" for r in rows))

    def test_page_classification(self):
        for path, section in [("/university/sri-lanka/find", "university"), ("/best/example", "software"), ("/tools/example", "software"),
                              ("/software/slack", "software"), ("/universityish", "other"), ("/", "other"), ("/university?lang=si", "review_url")]:
            self.assertEqual(audit.classify_page("https://www.stackpick.tech" + path), section)
        self.assertEqual(audit.classify_page("https://stackpick.tech.example.com/best/foo"), "review_url")

    def test_cli_and_formula_guard(self):
        with tempfile.TemporaryDirectory() as tmp:
            path = Path(tmp) / "queries.csv"
            path.write_text("Top queries,Clicks,Impressions,Position\n=5+5,0,100,10\n")
            command = [sys.executable, str(SCRIPT), str(path), "--dimension", "query"]
            result = subprocess.run(command, capture_output=True, text=True, check=True)
            self.assertEqual(list(csv.DictReader(result.stdout.splitlines()))[0]["dimension"], "'=5+5")
            self.assertIn("cannot be joined", result.stderr)
            path.write_text("Top queries,Clicks,Impressions,Position\ninvalid,100,2,10\n")
            self.assertNotEqual(subprocess.run(command, capture_output=True).returncode, 0)


if __name__ == "__main__":
    unittest.main()

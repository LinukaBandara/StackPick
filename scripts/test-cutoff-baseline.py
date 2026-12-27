import importlib.util
import unittest
from pathlib import Path

spec = importlib.util.spec_from_file_location("baseline", Path(__file__).with_name("cutoff-baseline.py"))
baseline = importlib.util.module_from_spec(spec)
spec.loader.exec_module(baseline)


class TestBaseline(unittest.TestCase):
    def fixture(self):
        return {"comparable": True, "observations": [
            {"year": f"{year}/{year+1}", "value": f"{i}.0000", "confirmed": True}
            for i, year in enumerate(range(2019, 2025))]}

    def test_rolling_error_and_next(self):
        result = baseline.evaluate(self.fixture())
        self.assertEqual(result["status"], "research_only")
        self.assertEqual(result["next_cycle"], "2025/2026")
        self.assertEqual(result["baselines"]["last_observation"], {
            "next_cycle_baseline": "5.0000", "rolling_mae": "1.0000", "held_out_observations": 3})
        self.assertEqual(result["baselines"]["median_last_three"]["rolling_mae"], "2.0000")

    def test_reject_unconfirmed_nqc_gap_and_duplicates(self):
        for field, value in [("confirmed", False), ("value", "NQC"), ("year", "2030/2031"), ("year", "2020/2021")]:
            payload = self.fixture()
            payload["observations"][0][field] = value
            with self.assertRaises(ValueError):
                baseline.evaluate(payload)
        payload = self.fixture()
        payload["comparable"] = False
        with self.assertRaises(ValueError):
            baseline.evaluate(payload)

    def test_fewer_than_six(self):
        payload = self.fixture()
        payload["observations"].pop()
        with self.assertRaises(ValueError):
            baseline.evaluate(payload)


if __name__ == "__main__":
    unittest.main()

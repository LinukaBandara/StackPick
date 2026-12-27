import importlib.util
from pathlib import Path
import tempfile
import unittest

spec=importlib.util.spec_from_file_location("worklist",Path(__file__).with_name("history-review-worklist.py"))
w=importlib.util.module_from_spec(spec)
spec.loader.exec_module(w)


class ReviewUnitTest(unittest.TestCase):
    def test_blank_and_tamper(self):
        k=("2025/2026","a"*64,"1","1","Colombo")
        with tempfile.TemporaryDirectory() as d:
            p=Path(d)/"cells.csv"
            row={**dict(zip(w.CELL_KEY,k)),"candidate":"1.0000","observed":"","reviewer":"","review_date":"","review_status":"pending"}
            w.write_csv(p,w.CELL_FIELDS,[row])
            a,pending,issues=w.validate_rows(p,w.CELL_FIELDS,{k:"1.0000"},"cell",["observed","reviewer","review_date"])
            self.assertEqual((a,pending,issues),({},1,0))
        with tempfile.TemporaryDirectory() as d:
            p=Path(d)/"cells.csv"
            row.update(observed="1.0001",reviewer="Reviewer",review_date="2026-12-26",review_status="verified")
            w.write_csv(p,w.CELL_FIELDS,[row])
            a,pending,issues=w.validate_rows(p,w.CELL_FIELDS,{k:"1.0000"},"cell",["observed","reviewer","review_date"])
            self.assertEqual((a,pending,issues),({},0,1))
        with tempfile.TemporaryDirectory() as d:
            p=Path(d)/"cells.csv"
            row.update(observed="1.0000")
            w.write_csv(p,w.CELL_FIELDS,[row])
            a,pending,issues=w.validate_rows(p,w.CELL_FIELDS,{k:"1.0000"},"cell",["observed","reviewer","review_date"])
            self.assertEqual((a,pending,issues),({k:"Reviewer"},0,0))
    def test_duplicate_and_missing(self):
        k=("2025/2026","a"*64,"1","1","Colombo")
        with tempfile.TemporaryDirectory() as d:
            p=Path(d)/"cells.csv"
            row={**dict(zip(w.CELL_KEY,k)),"candidate":"NQC","review_status":"pending"}
            w.write_csv(p,w.CELL_FIELDS,[row,row])
            a,pending,issues=w.validate_rows(p,w.CELL_FIELDS,{k:"NQC",(*k[:4],"Galle"):"NQC"},"cell",["observed","reviewer","review_date"])
            self.assertEqual((a,pending,issues),({},1,2))

if __name__=="__main__":
    unittest.main()

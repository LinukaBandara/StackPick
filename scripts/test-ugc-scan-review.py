import csv
import importlib.util
import json
from pathlib import Path
import tempfile
import unittest

def load(name):
    s=importlib.util.spec_from_file_location(name,Path(__file__).with_name(name+".py"))
    m=importlib.util.module_from_spec(s);s.loader.exec_module(m)
    return m
scan=load("stage-ugc-scanned-history")
val=load("validate-ugc-scan-review")

class ScanTest(unittest.TestCase):
    def test_geometry(self):
        ys=[False]*900;xs=[False]*1287
        for i in range(26):ys[350+i*16]=True
        for i in [100]+[210+i*40 for i in range(25)]:xs[i]=True
        x,y=scan.grid_from_projections(ys,xs)
        self.assertEqual(len(x)-2,24)
        self.assertEqual(len(y)-1,25)
        ys[350+10*16]=False
        with self.assertRaises(ValueError):scan.grid_from_projections(ys,xs)
    def test_review(self):
        # small synthetic inventory; never actual source values.
        old=val.COLS
        val.COLS={227:1}
        try:
            with tempfile.TemporaryDirectory() as d:
                p=Path(d)
                (p/"report.json").write_text(json.dumps({"source_sha256":val.SHA,"pages":[{"page":227,"candidate_columns":1}]}))
                def write(name,rows):
                    with (p/name).open("w",newline="") as f:
                        w=csv.DictWriter(f,fieldnames=list(rows[0]));w.writeheader();w.writerows(rows)
                write("columns.csv",[{"pdf_page":227,"column_ordinal":1,"review_status":"verified","course_title":"Synthetic","institution":"Synthetic","source_reference":"synthetic","syllabus":"synthetic","selection_basis":"synthetic","footnotes":"None in fixture","reviewer":"Column reviewer","review_date":"2026-12-26"}])
                write("rows.csv",[{"pdf_page":227,"row_ordinal":i,"district":district,"review_status":"verified","reviewer":"Row reviewer","review_date":"2026-12-26"} for i,district in enumerate(sorted(val.DISTRICTS),1)])
                cells=[{"pdf_page":227,"row_ordinal":i,"column_ordinal":1,"transcription_a":"NQC","transcription_b":"NQC","reviewer_a":"A","reviewer_b":"B","date_a":"2026-12-26","date_b":"2026-12-26","review_status":"verified"} for i in range(1,26)]
                write("cells.csv",cells)
                self.assertTrue(val.validate(p)["scan_review_complete"])
                self.assertFalse(val.validate(p)["publication_ready"])
                cells[0]["reviewer_b"]=" a "
                write("cells.csv",cells)
                self.assertFalse(val.validate(p)["scan_review_complete"])
                cells[0]["reviewer_b"]="B";cells[0]["transcription_b"]="0.0000"
                write("cells.csv",cells)
                self.assertFalse(val.validate(p)["scan_review_complete"])
        finally:val.COLS=old

if __name__=="__main__":unittest.main()

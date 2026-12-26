import importlib.util
from pathlib import Path
import tempfile
import unittest

s=importlib.util.spec_from_file_location("batch",Path(__file__).with_name("batch-ugc-review.py"))
m=importlib.util.module_from_spec(s);s.loader.exec_module(m)

class BatchTest(unittest.TestCase):
    def test_split_merge(self):
        with tempfile.TemporaryDirectory() as d:
            base=Path(d);source=base/"source";source.mkdir()
            fields=["source_year","source_sha256","pdf_page","token_ordinal"]
            k={"source_year":"2025/2026","source_sha256":"a"*64,"pdf_page":"1","token_ordinal":"1"}
            m.write(source/"columns.csv",fields+["reviewer"],[{**k,"reviewer":""}])
            m.write(source/"cells.csv",fields+["district","candidate","observed"],[{**k,"district":"Colombo","candidate":"NQC","observed":""}])
            packets=base/"packets"
            self.assertEqual(m.split(source,packets,"text")["packets"],1)
            self.assertEqual(m.merge(source,packets,base/"merged","text")["records"],2)
            cell=packets/"2025-2026/page-001/cells.csv"
            header,rows=m.read(cell);cell.unlink();rows[0]["candidate"]="0.0000";m.write(cell,header,rows)
            with self.assertRaisesRegex(ValueError,"immutable"):
                m.merge(source,packets,base/"bad","text")

if __name__=="__main__":unittest.main()

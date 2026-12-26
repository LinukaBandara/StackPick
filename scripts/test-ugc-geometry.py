"""Geometry tests with invented data and synthetic word boxes."""
import importlib.util
from pathlib import Path
import unittest
import xml.etree.ElementTree as ET

spec=importlib.util.spec_from_file_location("geometry",Path(__file__).with_name("audit-ugc-history-geometry.py"))
g=importlib.util.module_from_spec(spec)
spec.loader.exec_module(g)
URI=g.NS["x"]

class GeometryTest(unittest.TestCase):
    def synthetic(self):
        page=ET.Element(f"{{{URI}}}page",width="1000")
        rows={}
        for i,d in enumerate(g.stage.DISTRICTS):
            district=d.replace("-"," ")
            rows[district]=["1.0000","NQC"]
            for word,x in [(district,10),("1.0000",200),("NQC",240)]:
                el=ET.SubElement(page,f"{{{URI}}}word",xMin=str(x),xMax=str(x+20),yMin=str(10*i),yMax=str(10*i+4))
                el.text=word
        return page,rows
    def test_perfect(self):
        p,r=self.synthetic()
        self.assertEqual(g.reconcile(p,r),(50,True,[]))
    def test_mismatch(self):
        p,r=self.synthetic()
        r["Colombo"]=["1.0001","NQC"]
        n,a,issues=g.reconcile(p,r)
        self.assertEqual(n,48)
        self.assertFalse(a)
        self.assertTrue(issues)
    def test_misaligned(self):
        p,r=self.synthetic()
        p.findall(".//x:word",g.NS)[1].set("xMin","220")
        p.findall(".//x:word",g.NS)[1].set("xMax","240")
        n,a,issues=g.reconcile(p,r)
        self.assertEqual(n,50)
        self.assertFalse(a)
        self.assertTrue(issues)

if __name__=="__main__":
    unittest.main()

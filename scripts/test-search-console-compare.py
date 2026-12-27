import importlib.util, pathlib, tempfile
spec=importlib.util.spec_from_file_location("compare",pathlib.Path(__file__).with_name("compare-search-console.py"))
module=importlib.util.module_from_spec(spec);spec.loader.exec_module(module)
with tempfile.TemporaryDirectory() as tmp:
    p=pathlib.Path(tmp)/"old.csv";q=pathlib.Path(tmp)/"new.csv"
    p.write_text("Top queries,Clicks,Impressions,CTR,Position\nsoftware finder,10,100,10%,15\nold,1,20,5%,20\n")
    q.write_text("Top queries,Clicks,Impressions,CTR,Position\nsoftware finder,15,100,15%,10\nnew,1,10,10%,6\n")
    rows=module.changes(module.read_export(p,"query"),module.read_export(q,"query"))
    assert rows[0]["click_change"]==5 and rows[0]["position_improvement"]==5 and rows[0]["ctr_change_percentage_points"]==5
    assert next(r for r in rows if r["dimension"]=="new")["previous_position"]==""
    assert next(r for r in rows if r["dimension"]=="old")["coverage"]=="previous_export_only"
    q.write_text("Top queries,Clicks,Impressions,Position\nquery,10,2,1\n")
    try: module.read_export(q,"query")
    except ValueError: pass
    else: raise AssertionError("invalid metrics accepted")
print("Search Console CSV comparison tests passed.")

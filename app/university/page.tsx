"use client";
import { useState } from "react";

export default function UniversityPage() {
  const [checked, setChecked] = useState(false);
  return <main style={{maxWidth: 850, margin: "0 auto", padding: "48px 20px", color: "#001D39"}}>
    <p style={{fontWeight: 600}}>StackPick · University</p>
    <h1 style={{fontSize: "clamp(32px, 6vw, 56px)", lineHeight: 1.1}}>University chance predictor</h1>
    <p>Explore Sri Lankan state university options using your A/L results.</p>
    <form onSubmit={e => {e.preventDefault(); setChecked(true);}} style={{display: "grid", gap: 16, padding: 24, border: "1px solid #ccd5df", borderRadius: 20, marginTop: 28}}>
      <label> Z-score <input required type="number" min="-3" max="4" step="0.0001" placeholder="1.5500" style={{display:"block", width:"100%", padding:12, border:"1px solid #aaa", borderRadius:8}} /></label>
      <label> A/L year <input required type="number" min="2000" max={new Date().getFullYear()} placeholder="2025" style={{display:"block", width:"100%", padding:12, border:"1px solid #aaa", borderRadius:8}} /></label>
      <label> Stream <select required defaultValue="" style={{display:"block", width:"100%", padding:12, border:"1px solid #aaa", borderRadius:8}}><option value="">Select stream</option>{["Physical Science","Biological Science","Commerce","Arts","Technology"].map(s=><option key={s}>{s}</option>)}</select></label>
      <label> District <select required defaultValue="" style={{display:"block", width:"100%", padding:12, border:"1px solid #aaa", borderRadius:8}}><option value="">Select district</option>{["Ampara","Anuradhapura","Badulla","Batticaloa","Colombo","Galle","Gampaha","Hambantota","Jaffna","Kalutara","Kandy","Kegalle","Kilinochchi","Kurunegala","Mannar","Matale","Matara","Monaragala","Mullaitivu","Nuwara Eliya","Polonnaruwa","Puttalam","Ratnapura","Trincomalee","Vavuniya"].map(s=><option key={s}>{s}</option>)}</select></label>
      <button type="submit" style={{background:"#001D39",color:"white",padding:14,borderRadius:12}}>Find my chances</button>
    </form>
    {checked && <p role="status" style={{marginTop:20}}>The verified cutoff database and prediction model are not connected yet. No admission estimates are available.</p>}
    <p style={{marginTop:24, fontSize:14}}>Preview · Predictions will require verified UGC data and eligibility checks.</p>
  </main>;
}

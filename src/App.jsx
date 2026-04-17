import React, { useState } from "react";

var CSS = [
  "@import url('https://fonts.googleapis.com/css2?family=Space+Mono:wght@400;700&family=Bebas+Neue&display=swap');",
  "*,*::before,*::after{box-sizing:border-box;}",
  ".sl{-webkit-appearance:none;appearance:none;width:100%;height:2px;border-radius:1px;outline:none;background:#222;}",
  ".sl::-webkit-slider-thumb{-webkit-appearance:none;width:13px;height:13px;border-radius:50%;background:#00ffaa;cursor:pointer;box-shadow:0 0 8px rgba(0,255,170,0.6);}",
  ".sl::-moz-range-thumb{width:13px;height:13px;border-radius:50%;background:#00ffaa;cursor:pointer;border:none;}",
  ".fadeUp{animation:fadeUp 0.35s ease both;}",
  "@keyframes fadeUp{from{opacity:0;transform:translateY(5px);}to{opacity:1;transform:translateY(0);}}",
  ".inp{background:#111;border:1px solid #222;color:#e0e0e0;fontFamily:'Space Mono',monospace;fontSize:14px;padding:8px 12px;width:100%;borderRadius:2;outline:none;}",
  ".inp:focus{border-color:#00ffaa;}",
].join(" ");

function fmt(n) {
  return "$" + Math.abs(n).toFixed(2);
}

export default function App() {
  var s1 = useState("12.00"); var blank   = s1[0]; var setBlank   = s1[1];
  var s2 = useState("4.00");  var dtf     = s2[0]; var setDtf     = s2[1];
  var s3 = useState("3.00");  var labor   = s3[0]; var setLabor   = s3[1];
  var s4 = useState(50);      var margin  = s4[0]; var setMargin  = s4[1];

  var blankN  = parseFloat(blank)  || 0;
  var dtfN    = parseFloat(dtf)    || 0;
  var laborN  = parseFloat(labor)  || 0;

  var totalCost   = blankN + dtfN + laborN;
  var sellPrice   = margin < 100 ? totalCost / (1 - margin / 100) : 0;
  var profit      = sellPrice - totalCost;
  var profitPct   = totalCost > 0 ? (profit / sellPrice * 100).toFixed(1) : 0;

  var inputStyle = {
    background:"#111",
    border:"1px solid #222",
    color:"#e0e0e0",
    fontFamily:"'Space Mono',monospace",
    fontSize:14,
    padding:"8px 12px",
    width:"100%",
    borderRadius:2,
    outline:"none",
  };

  function CostRow(label, value, setter) {
    return React.createElement("div", { style:{ marginBottom:20 } },
      React.createElement("div", { style:{ display:"flex", justifyContent:"space-between", fontSize:10, letterSpacing:2, color:"#4a4a4a", marginBottom:8 } },
        React.createElement("span", null, label),
        React.createElement("span", { style:{ color:"#888", fontFamily:"monospace" } }, "$"+value)
      ),
      React.createElement("input", {
        type:"number",
        min:"0",
        step:"0.50",
        value:value,
        onChange:function(e){ setter(e.target.value); },
        style:inputStyle
      })
    );
  }

  return React.createElement("div", { style:{ minHeight:"100vh", background:"#080808", color:"#e0e0e0", fontFamily:"'Space Mono','Courier New',monospace", padding:"32px 20px", maxWidth:600, margin:"0 auto" } },
    React.createElement("style", null, CSS),

    React.createElement("div", { style:{ marginBottom:32 } },
      React.createElement("div", { style:{ fontSize:10, letterSpacing:4, color:"#3a3a3a", marginBottom:6 } }, "GHOST ARCHITECTURE / MERCH TOOLS"),
      React.createElement("div", { style:{ fontFamily:"'Bebas Neue',sans-serif", fontSize:44, letterSpacing:4, lineHeight:1, color:"#fff" } }, "PRICE CALCULATOR"),
      React.createElement("div", { style:{ fontSize:9, color:"#2a2a2a", marginTop:5, letterSpacing:3 } }, "DTF PRINT - COST TO RETAIL")
    ),

    React.createElement("div", { style:{ background:"#0d0d0d", border:"1px solid #1a1a1a", padding:"20px 18px", borderRadius:2, marginBottom:24 } },
      React.createElement("div", { style:{ fontSize:10, letterSpacing:3, color:"#444", marginBottom:20 } }, "COST INPUTS"),
      CostRow("BLANK COST", blank, setBlank),
      CostRow("DTF PRINT COST", dtf, setDtf),
      CostRow("LABOR COST", labor, setLabor),

      React.createElement("div", { style:{ marginTop:24, paddingTop:20, borderTop:"1px solid #1a1a1a" } },
        React.createElement("div", { style:{ display:"flex", justifyContent:"space-between", fontSize:10, letterSpacing:2, color:"#4a4a4a", marginBottom:8 } },
          React.createElement("span", null, "TARGET MARGIN"),
          React.createElement("span", { style:{ color:"#00ffaa", fontFamily:"monospace" } }, margin+"%")
        ),
        React.createElement("input", {
          type:"range", min:10, max:90, step:1, value:margin,
          onChange:function(e){ setMargin(Number(e.target.value)); },
          className:"sl"
        })
      )
    ),

    React.createElement("div", { className:"fadeUp", style:{ background:"#0a0a0a", border:"1px solid #00ffaa22", borderRadius:2, padding:"24px 18px", marginBottom:24, boxShadow:"inset 0 0 40px rgba(0,255,170,0.03)" } },
      React.createElement("div", { style:{ fontSize:10, letterSpacing:3, color:"#00ffaa", marginBottom:20 } }, "PRICING OUTPUT"),

      React.createElement("div", { style:{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"16px 12px", marginBottom:20 } },
        [
          { label:"TOTAL COST",   value:fmt(totalCost),  color:"#c0c0c0" },
          { label:"GROSS PROFIT", value:fmt(profit),     color: profit >= 0 ? "#00ffaa" : "#ff4444" },
          { label:"MARGIN %",     value:profitPct+"%",   color:"#ffaa00" },
          { label:"SELL PRICE",   value:fmt(sellPrice),  color:"#fff" },
        ].map(function(item) {
          return React.createElement("div", { key:item.label, style:{ borderLeft:"2px solid #00ffaa2a", paddingLeft:10 } },
            React.createElement("div", { style:{ fontSize:9, letterSpacing:2, color:"#383838", marginBottom:5 } }, item.label),
            React.createElement("div", { style:{ fontSize:18, fontFamily:"monospace", color:item.color, fontWeight:700 } }, item.value)
          );
        })
      ),

      React.createElement("div", { style:{ background:"#080808", border:"1px solid #00ffaa33", borderRadius:2, padding:"16px", textAlign:"center" } },
        React.createElement("div", { style:{ fontSize:10, letterSpacing:3, color:"#444", marginBottom:8 } }, "RECOMMENDED RETAIL PRICE"),
        React.createElement("div", { style:{ fontFamily:"'Bebas Neue',sans-serif", fontSize:56, letterSpacing:4, color:"#00ffaa", lineHeight:1 } }, fmt(sellPrice))
      )
    ),

    React.createElement("div", { style:{ marginTop:18, fontSize:9, color:"#1c1c1c", letterSpacing:3, textAlign:"right" } }, "GHOST ARCHITECTURE MERCH TOOLS v1.0")
  );
}

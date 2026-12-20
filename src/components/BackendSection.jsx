import React from "react";


export default function BackendSection() {
  return (
    <section id={"backend"}> <div className={"container"}> <div className={"section-head reveal"}> <span className={"eyebrow emerald"}>Backend Engineering</span> <h2>Data Pipelines That Scale Quietly</h2> <p>Turning messy real-world supplier files into clean, validated, API-ready inventory architectures.</p> </div> <div className={"bento-grid"}> <div className={"glass bento-card col-7 reveal"}> <div className={"bento-icon"} style={{background: "rgba(48,209,88,0.14)", color: "var(--emerald)"}}>⚡</div> <h3>Unstructured CSV → Clean SKU Hierarchy</h3> <p>Automated Python ingestion pipelines that normalize inconsistent supplier spreadsheets, detect parent/child variant relationships, and emit clean relational records ready for instant catalog search.</p> <div className={"chip-row"} style={{marginTop: "16px"}}> <span className={"chip"}>Python 3</span> <span className={"chip"}>Schema Validation</span> <span className={"chip"}>Bulk Upload</span> </div> </div> <div className={"glass bento-card col-5 reveal delay-1"}> <div className={"bento-icon"} style={{background: "rgba(41,151,255,0.14)", color: "var(--blue)"}}>⇄</div> <h3>REST API Design</h3> <p>Clean, predictable JSON contracts built with mobile clients in mind—minimizing payload overhead and handling flaky cellular retries gracefully.</p> </div> </div> </div> </section>
  );
}

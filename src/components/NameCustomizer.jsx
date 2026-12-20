import React from "react";


export default function NameCustomizer({ developerName, isOpen, onClose, onSave }) {
  return (
    <div className={`modal-backdrop ${isOpen ? "open" : ""}`} onClick={(event) => event.target === event.currentTarget && onClose()} id={"nameModal"} role={"dialog"} aria-modal={"true"} aria-labelledby={"modalTitle"}> <div className={"glass modal-card"}> <h3 id={"modalTitle"} style={{fontSize: "1.15rem", marginBottom: "4px"}}>Personalize Your Portfolio</h3> <p style={{fontSize: "0.84rem", color: "var(--text-muted)"}}>Type your name below to preview it live in the navbar, hero, and giant animated footer.</p> <input type={"text"} id="nameInput" key={developerName} defaultValue={developerName} className={"modal-input"} maxLength={"24"} placeholder={"e.g. ALEX RIVERA"} /> <div className={"modal-actions"}> <button type={"button"} className={"btn btn-glass btn-sm"} onClick={onClose}>Cancel</button> <button type={"button"} className={"btn btn-primary btn-sm"} onClick={() => onSave(document.getElementById("nameInput")?.value || developerName)}>Apply Name</button> </div> </div> </div>
  );
}

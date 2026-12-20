// import './App.css';
// import LeftVerticalBox from './components/left_verical_box';
// import Rightbox from './components/right_data_box';
// function App() {
//   return (
//     <div className='mainApp'>
//     <LeftVerticalBox />
//     <Rightbox />
//     </div>
//     // <></>
//   );
// }

// export default App;

import React, { useState } from "react";
import AmbientBackground from "./components/AmbientBackground";
import Navbar from "./components/Navbar";
import ToastContainer from "./components/ToastContainer";
import OverviewSection from "./components/OverviewSection";
import JourneySection from "./components/JourneySection";
import ProjectsSection from "./components/ProjectsSection";
import ResumeSection from "./components/ResumeSection";
import BackendSection from "./components/BackendSection";
import IotSection from "./components/IotSection";
import FooterSection from "./components/FooterSection";
// import NameCustomizer from "./components/NameCustomizer";
import { usePortfolioEffects, useToast } from "./hooks/usePortfolioEffects";

export default function Portfolio() {
  const [developerName, setDeveloperName] = useState("DEV MAURYA");
  const [customizerOpen, setCustomizerOpen] = useState(false);
  const { activeSection, ultrasonic, updateUltrasonic } = usePortfolioEffects();
  const { toasts, showToast } = useToast();

  const applyName = (value) => {
    const cleanName = (value || "DEV MAURYA").trim() || "DEV MAURYA";
    setDeveloperName(cleanName);
    document.title = `${cleanName} — iOS · Backend · IoT`;
    setCustomizerOpen(false);
  };

  const copyText = async (value, message) => {
    try {
      if (navigator.clipboard?.writeText) await navigator.clipboard.writeText(value);
      else {
        const input = document.createElement("textarea"); input.value = value;
        input.style.position = "fixed"; input.style.opacity = "0"; document.body.appendChild(input);
        input.select(); document.execCommand("copy"); input.remove();
      }
      showToast(message);
    } catch { showToast("Unable to copy automatically."); }
  };

  return (
    <>
      <AmbientBackground />
      <Navbar developerName={developerName} activeSection={activeSection} />
      <ToastContainer toasts={toasts} />
      <OverviewSection developerName={developerName} />
      <JourneySection />
      <ProjectsSection />
      <ResumeSection />
      <BackendSection />
      <IotSection ultrasonic={ultrasonic} updateUltrasonic={updateUltrasonic} />
      <FooterSection developerName={developerName} onCopyEmail={() => copyText("devvmaurya@gmail.com", "Email copied to clipboard")} onCopyPhone={() => copyText("+91 8200270283", "Phone number copied to clipboard")} />
      <button type="button" className="customize-pill" onClick={() => setCustomizerOpen(true)}><span>✎</span><span>Customize Name</span></button>
      // <NameCustomizer developerName={developerName} isOpen={customizerOpen} onClose={() => setCustomizerOpen(false)} onSave={applyName} />
    </>
  );
}


import React, { useEffect, useRef } from "react";

export default function Navbar({ developerName, activeSection }) {
  const navLinksRef = useRef(null);

  // Automatically scroll the active tab into view
  useEffect(() => {
    const container = navLinksRef.current;
    if (!container) return;

    const activeLink = container.querySelector("a.active");
    if (!activeLink) return;

    const targetScroll =
      activeLink.offsetLeft -
      (container.clientWidth - activeLink.clientWidth) / 2;

    container.scrollTo({
      left: targetScroll,
      behavior: "smooth",
    });
  }, [activeSection]);

  return (
    <header className="nav-wrap">
      <nav className="navbar" aria-label="Primary Navigation">

        <div className="traffic-lights" aria-hidden="true">
          <span className="dot red"></span>
          <span className="dot yellow"></span>
          <span className="dot green"></span>
        </div>

        <a href="#overview" className="nav-brand js-dev-name">
          {developerName}
        </a>

        <ul className="nav-links" ref={navLinksRef}>
          <li>
            <a href="#overview" className={activeSection === "overview" ? "active" : ""}>
              Overview
            </a>
          </li>

          <li>
            <a href="#journey" className={activeSection === "journey" ? "active" : ""}>
              Journey
            </a>
          </li>

          <li>
            <a href="#projects" className={activeSection === "projects" ? "active" : ""}>
              Projects
            </a>
          </li>

          <li>
            <a href="#resume" className={activeSection === "resume" ? "active" : ""}>
              Resume
            </a>
          </li>

          <li>
            <a href="#backend" className={activeSection === "backend" ? "active" : ""}>
              Backend
            </a>
          </li>

          <li>
            <a href="#iot" className={activeSection === "iot" ? "active" : ""}>
              IoT Lab
            </a>
          </li>

          <li>
            <a href="#contact" className={activeSection === "contact" ? "active" : ""}>
              Contact
            </a>
          </li>
        </ul>

      </nav>
    </header>
  );
}

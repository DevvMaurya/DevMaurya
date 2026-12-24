import React from "react";

const experiences = [
  {
    title: "Jr. iOS Developer",
    organization: "UniQual iTech",
    date: "December 2024 – Present",
    technologies: "Swift · UIKit · SwiftUI",
    description:
      "Developed and delivered high-quality iOS applications by translating product requirements into scalable, user-friendly solutions. Implemented features using Swift and UIKit/SwiftUI in alignment with Apple’s Human Interface Guidelines and clean architecture principles.",
  },
  {
    title: "Atmospheric Research — Predicting Extreme Weather Events",
    organization: "College Research Project",
    date: "December 2023 – December 2024",
    technologies: "Python · Data Processing · Automation",
    description:
      "Worked on a team research project under the guidance of college professor Dr. Niket Shastri. The project aims to develop a system that predicts weather conditions more accurately using machine learning, image processing, data processing, and visualization. My role focused on data gathering, processing, and task automation.",
  },
  {
    title: "Supervisor Allocation System",
    organization: "SCET",
    date: "June 2024 – November 2024",
    technologies: "Python Django · PostgreSQL · Jinja",
    description:
      "Developed a system for SCET to automate examination supervisor allocation. The system addresses the time-consuming manual process administrators previously faced when assigning professors to examination blocks.",
  },
];

const coreStack = [
  "Swift",
  "SwiftUI",
  "UIKit",
  "Python",
  "Backend APIs",
  "Arduino / IoT",
];

export default function ResumeSection() {
  const resumeUrl = "https://drive.google.com/drive/folders/1x6gbqL2ZYOZSiKj6Rz0CA7qBY4vjLCfc";

  return (
    <section id="resume">
      <div className="container">
        <div className="section-head reveal">
          <span className="eyebrow">Curriculum Vitae</span>
          <h2>Experience, Education &amp; Core Stack</h2>
          <p>
            A concise snapshot of my engineering background—ready to preview
            or download for your records.
          </p>
        </div>

        <div className="glass resume-window reveal delay-1">
          <div className="resume-titlebar">
            <div className="resume-titlebar-leading">
              <div className="resume-traffic-lights" aria-hidden="true">
                <span className="dot red" />
                <span className="dot yellow" />
                <span className="dot green" />
              </div>
              <span className="resume-filename">Dev_Maurya_Resume.pdf</span>
            </div>

            <span className="resume-status">
              <span className="pulse-dot resume-pulse-dot" />
              Updated 2026
            </span>
          </div>

          <div className="resume-body">
            <div>
              <span className="resume-label">Experience &amp; Roles</span>

              {experiences.map((experience) => (
                <article className="resume-item" key={experience.title}>
                  <div className="resume-item-head">
                    <div>
                      <h4>{experience.title}</h4>
                      <p className="resume-organization">
                        {experience.organization}
                      </p>
                    </div>
                    <span className="meta">{experience.date}</span>
                  </div>
                  <p className="resume-technologies">
                    {experience.technologies}
                  </p>
                  <p>{experience.description}</p>
                </article>
              ))}

              <div className="resume-actions">
                <a
                  className="btn btn-primary"
                  href={resumeUrl}
                  download="Dev_Maurya_Resume.pdf"
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <polyline points="7 10 12 15 17 10" />
                    <line x1="12" y1="15" x2="12" y2="3" />
                  </svg>
                  <span>Download Resume</span>
                </a>

                {/* <a
                  className="btn btn-glass"
                  href={resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                  <span>Preview Resume</span>
                </a> */}
              </div>
            </div> 

            <div>
              <div className="resume-block">
                <span className="resume-label">Education</span>
                <div className="resume-item">
                  <div className="resume-item-head">
                    <h4>B.Tech in Information Technology</h4>
                  </div>
                  <p className="resume-education-school">SCET Surat</p>
                  <p>
                    Focused on software engineering, mobile development, data
                    structures, AI/ML workflows, and systems architecture.
                  </p>
                </div>
              </div>

              <div className="resume-block">
                <span className="resume-label">Core Stack</span>
                <div className="chip-row resume-chip-row">
                  {coreStack.map((technology) => (
                    <span className="chip resume-chip" key={technology}>
                      {technology}
                    </span>
                  ))}
                </div>
              </div>

              <div className="resume-block">
                <span className="resume-label">Direct Contact</span>
                <div className="resume-item resume-contact">
                  <div>
                    Email: <strong>devvmaurya@gmail.com</strong>
                  </div>
                  {/* <div>
                    Phone: <strong>+91 8200270283</strong>
                  </div> */}
                  <div>
                    Location: <strong>Surat, Gujarat, India</strong>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

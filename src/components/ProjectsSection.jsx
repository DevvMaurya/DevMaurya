import React from "react";
import { PROJECTS } from "../data/projects";

export default function ProjectsSection() {
  return (
    <section id={"projects"}>
      <div className={"container"}>
        <div className={"section-head reveal"}>
          <span className={"eyebrow"}>Selected Projects</span>
          <h2>Built to Ship, Learn & Explore</h2>
          <p>
            A curated gallery of my featured builds across web platforms, AI
            assistants, automation systems, and personal experiments.
          </p>
        </div>

        <div className={"projects-grid"}>
          <article className={"glass project-visual-card reveal"}>
            <img
              className={"project-cover-img"}
              src={
                "https://github.com/user-attachments/assets/5c156b3b-c55f-4431-a851-9437016cb699"
              }
              alt={"Zorlo.eat"}
              loading={"lazy"}
              onError={(event) =>
                event.currentTarget
                  .closest(".project-visual-card")
                  ?.classList.add("img-fallback")
              }
            />
            <div className={"project-visual-content"}>
              <span className={"project-date"}>Sep 25, 2024</span>
              <h3 className={"project-visual-title"}>Zorlo.eat</h3>
            </div>
          </article>

          <article className={"glass project-visual-card reveal delay-1"}>
            <img
              className={"project-cover-img"}
              src={
                "https://github.com/DevvMaurya/LeetCode/assets/105772302/9648d7ad-8e0c-488f-9b8b-768459a6f0f6"
              }
              alt={"Personal Ai Voice Assistant"}
              loading={"lazy"}
              onError={(event) =>
                event.currentTarget
                  .closest(".project-visual-card")
                  ?.classList.add("img-fallback")
              }
            />
            <div className={"project-visual-content"}>
              <span className={"project-date"}>May 1, 2024</span>
              <h3 className={"project-visual-title"}>
                Personal Ai Voice Assistant
              </h3>
            </div>
          </article>

          <article className={"glass project-visual-card reveal delay-2"}>
            <img
              className={"project-cover-img"}
              src={
                "https://github.com/DevvMaurya/Supervisor_Allocation_System/assets/105772302/4381c349-6112-4648-a25f-04021b2ef0ce"
              }
              alt={"Allocation Automation"}
              loading={"lazy"}
              onError={(event) =>
                event.currentTarget
                  .closest(".project-visual-card")
                  ?.classList.add("img-fallback")
              }
            />
            <div className={"project-visual-content"}>
              <span className={"project-date"}>Apr 15, 2024</span>
              <h3 className={"project-visual-title"}>
                Allocation Automation
              </h3>
            </div>
          </article>

          <article className={"glass project-visual-card reveal delay-1"}>
            <img
              className={"project-cover-img"}
              src={
                "https://private-user-images.githubusercontent.com/105772302/391231614-7f1aae31-8278-436b-89b7-780e6d31ad9e.png?jwt=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJnaXRodWIuY29tIiwiYXVkIjoicmF3LmdpdGh1YnVzZXJjb250ZW50LmNvbSIsImtleSI6ImtleTUiLCJleHAiOjE3MzI5NjUxMTQsIm5iZiI6MTczMjk2NDgxNCwicGF0aCI6Ii8xMDU3NzIzMDIvMzkxMjMxNjE0LTdmMWFhZTMxLTgyNzgtNDM2Yi04OWI3LTc4MGU2ZDMxYWQ5ZS5wbmc_WC1BbXotQWxnb3JpdGhtPUFXUzQtSE1BQy1TSEEyNTYmWC1BbXotQ3JlZGVudGlhbD1BS0lBVkNPRFlMU0E1M1BRSzRaQSUyRjIwMjQxMTMwJTJGdXMtZWFzdC0xJTJGczMlMkZhd3M0X3JlcXVlc3QmWC1BbXotRGF0ZT0yMDI0MTEzMFQxMTA2NTRaJlgtQW16LUV4cGlyZXM9MzAwJlgtQW16LVNpZ25hdHVyZT00ZjdlYzYzODhhYWQ5NWE0ZTdhNmY2MjlhNzgzZjUyYTBhNDcyOThjNWQ2NTgxNmQyNjQ4YmRkZjU1NTFjYWI3JlgtQW16LVNpZ25lZEhlYWRlcnM9aG9zdCJ9.un6PcNIOX0VEebUKi_YbOtE9OLmT1E4Vp73S46hKuZM"
              }
              alt={"Dev Maurya"}
              loading={"lazy"}
              onError={(event) =>
                event.currentTarget
                  .closest(".project-visual-card")
                  ?.classList.add("img-fallback")
              }
            />
            <div className={"project-visual-content"}>
              <span className={"project-date"}>Sep 25, 2022</span>
              <h3 className={"project-visual-title"}>Dev Maurya</h3>
            </div>
          </article>

          <article className={"glass project-visual-card reveal delay-2"}>
            <img
              className={"project-cover-img"}
              src={
                "https://github.com/DevvMaurya/LeetCode/assets/105772302/c7408cf7-26dd-4e68-8851-b51d34edae6b"
              }
              alt={"Lost & Found"}
              loading={"lazy"}
              onError={(event) =>
                event.currentTarget
                  .closest(".project-visual-card")
                  ?.classList.add("img-fallback")
              }
            />
            <div className={"project-visual-content"}>
              <span className={"project-date"}>Feb 1, 2024</span>
              <h3 className={"project-visual-title"}>Lost & Found</h3>
            </div>
          </article>

          <article className={"glass project-visual-card reveal delay-3"}>
            <img
              className={"project-cover-img"}
              src={
                "https://github.com/DevvMaurya/LeetCode/assets/105772302/a955a083-9220-48f9-9272-7ef82e51b767"
              }
              alt={"Music Recommendation"}
              loading={"lazy"}
              onError={(event) =>
                event.currentTarget
                  .closest(".project-visual-card")
                  ?.classList.add("img-fallback")
              }
            />
            <div className={"project-visual-content"}>
              <span className={"project-date"}>Jan 1, 2024</span>
              <h3 className={"project-visual-title"}>
                Music Recommendation
              </h3>
            </div>
          </article>

          <article className={"glass project-visual-card reveal"}>
            <img
              className={"project-cover-img"}
              src={
                "https://github.com/DevvMaurya/LeetCode/assets/105772302/c7b2678e-a3f8-43be-9e4e-4fcdbc8b1b0f"
              }
              alt={"Personal Presence"}
              loading={"lazy"}
              onError={(event) =>
                event.currentTarget
                  .closest(".project-visual-card")
                  ?.classList.add("img-fallback")
              }
            />
            <div className={"project-visual-content"}>
              <span className={"project-date"}>Jun 1, 2024</span>
              <h3 className={"project-visual-title"}>Personal Presence</h3>
            </div>
          </article>

          {/* <div className={"section-head reveal"}>
            <span className={"eyebrow"}>Code &amp; Tools</span>
            <h2>More Projects &amp; Experiments</h2>
            <p>
              Selected repositories and small builds. Open any project to
              explore its source or live demo.
            </p>
          </div> */}

          {/* <div className="projects-grid">
            {PROJECTS.map((project) => (
              <a
                key={project.title}
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`glass project-card reveal ${project.delay}`}
              >
                <div>
                  <div className="project-top">
                    <span
                      className="project-badge"
                      style={{
                        color: project.badgeColor,
                        borderColor: project.badgeBorder,
                      }}
                    >
                      {project.badge}
                    </span>
                    <span style={{ fontSize: "1.05rem" }}>
                      {project.icon}
                    </span>
                  </div>

                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                </div>

                <span className="project-cta">Open Project ↗</span>
              </a>
            ))}
          </div> */}
        </div>
      </div>
    </section>
  );
}

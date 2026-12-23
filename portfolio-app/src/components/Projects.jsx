import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import './Projects.css';

// Optimized WebP Project Screenshots
import houseOfAPickleballImg from "../Images/House of A's PickleBall Court.webp";
import buksuMedClinicImg from '../Images/BukSU Medical Clinic.webp';
import buksuMedAppImg from '../Images/BukSU Medical Clinic App.webp';
import dineMultiTenancyImg from '../Images/Dine Multi Tenancy.webp';
import nationalBlackGuideImg from '../Images/National Black Guide Wordpress.webp';

const PROJECTS = [
  {
    title: "Dine — Multi-Tenancy Restaurant Platform",
    category: "Full Stack SaaS",
    filterGroup: "Full-Stack",
    featured: true,
    description: "A modern MERN stack multi-tenant restaurant SaaS platform and super admin console featuring multi-branch management, real-time analytics, and role-based access control.",
    highlights: [
      "Isolated multi-tenant architecture supporting multiple restaurant branches under a unified super admin console.",
      "Role-based access control (RBAC) for super admins, branch managers, and staff.",
      "Real-time operational analytics, tenant provisioning, and responsive dashboard UI."
    ],
    tags: ["MERN Stack", "React", "Node.js", "Express", "MongoDB", "Multi-Tenancy"],
    image: dineMultiTenancyImg,
    liveLink: "https://dine-2wv3.onrender.com/"
  },
  {
    title: "House of A's Pickleball Court",
    category: "Full Stack Web App",
    filterGroup: "Full-Stack",
    description: "A sports center & court booking system featuring real-time online reservations, schedule management, user authentication, and responsive UI.",
    highlights: [
      "Real-time court availability and online slot reservation workflow.",
      "Secure user authentication and admin schedule management.",
      "Deployed on Vercel with a responsive mobile-first booking experience."
    ],
    tags: ["React", "Node.js", "Express", "MongoDB", "Vercel"],
    image: houseOfAPickleballImg,
    link: "https://github.com/Chun-taro/House-of-A-Pickleball-Court",
    liveLink: "https://house-of-a-pickleball-court.vercel.app/"
  },
  {
    title: "BukSU Medical Clinic",
    category: "Healthcare System",
    filterGroup: "Healthcare & CMS",
    description: "A comprehensive web-based clinic management system built for Bukidnon State University to streamline patient consultations, medical records, and appointment schedules.",
    highlights: [
      "Digitized student and staff medical records and consultation logs.",
      "Appointment scheduling and clinic queue coordination.",
      "Built with PHP, MySQL, JavaScript, and clean accessible forms."
    ],
    tags: ["PHP", "JavaScript", "HTML5", "CSS3", "MySQL"],
    image: buksuMedClinicImg,
    link: "https://github.com/Chun-taro/medicalclinic-system-v2",
    liveLink: "https://medicalclinic-system-v2-1.onrender.com/#/"
  },
  {
    title: "BukSU Medical Clinic App",
    category: "Mobile & Showcase",
    filterGroup: "Healthcare & CMS",
    description: "Official mobile application and showcase platform for BukSU Medical Clinic, providing students and staff seamless access to appointment bookings and digital health records.",
    highlights: [
      "Companion Android APK built for quick student access to clinic services.",
      "Dedicated showcase landing page with direct APK download and QR code.",
      "Integrated with the BukSU Medical Clinic appointment & records workflow."
    ],
    tags: ["Android APK", "Mobile App", "JavaScript", "Responsive UI"],
    image: buksuMedAppImg,
    link: "https://github.com/Chun-taro/BukSU_Medical_Clinic_App_Dev",
    liveLink: "https://medicalclinic-system-v2-1.onrender.com/app.html"
  },
  {
    title: "National Black Guide",
    category: "CMS & Directory",
    filterGroup: "Healthcare & CMS",
    description: "A dynamic WordPress community network and business directory portal facilitating localized listings, event calendars, and multimedia content.",
    highlights: [
      "Custom WordPress directory layout supporting categorized business listings.",
      "Integrated event calendar and community news/multimedia sections.",
      "Responsive theme customization and content management workflow."
    ],
    tags: ["WordPress", "CMS", "PHP", "Web Design"],
    image: nationalBlackGuideImg
  },
  {
    title: "AI-Powered Yellow Box Zone Violation Monitoring System",
    category: "AI & Computer Vision",
    filterGroup: "AI & CV",
    visualCode: "cv2.detectViolation(zone='yellow_box', stop_time>threshold)",
    visualLabel: "Real-Time Computer Vision Pipeline",
    description: "An intelligent computer vision system utilizing Python and OpenCV to detect Multicab stop-time and yellow box zone violations, automating traffic enforcement in real time.",
    highlights: [
      "Real-time vehicle tracking and yellow-box zone dwell-time calculation.",
      "Automated violation flagging when multicab stop time exceeds allowed limits.",
      "Built with Python and OpenCV for camera-based junction monitoring."
    ],
    tags: ["Python", "Computer Vision", "AI", "OpenCV", "Traffic Monitoring"],
    link: "https://github.com/Chun-taro/AI-Powered-Yellow-Box-Zone-Violation-Monitoring-System"
  },
  {
    title: "Research Tracker",
    category: "Academic Web App",
    filterGroup: "Full-Stack",
    visualCode: "SELECT * FROM proposals WHERE status = 'approved' ORDER BY milestone",
    visualLabel: "Academic Research & Milestone Portal",
    description: "An application engineered to track, manage, and monitor academic research projects, faculty proposals, and milestones efficiently.",
    highlights: [
      "Centralized tracking for academic research proposals and progress milestones.",
      "Structured database schema for faculty, researchers, and review statuses.",
      "Clean web interface designed for university research workflows."
    ],
    tags: ["Web Development", "Database", "JavaScript"],
    link: "https://github.com/Chun-taro/Research_tracker"
  }
];

const FILTERS = ["All", "Full-Stack", "AI & CV", "Healthcare & CMS"];

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects = activeFilter === "All"
    ? PROJECTS
    : PROJECTS.filter((p) => p.filterGroup === activeFilter);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setSelectedProject(null);
      }
    };
    if (selectedProject) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [selectedProject]);

  return (
    <section id="projects" className="projects-section">
      <div className="container">
        <div className="section-header-block">
          <div className="section-eyebrow">03 / Portfolio</div>
          <h2 className="section-title">Featured Projects</h2>
          <p className="section-subtitle">
            A curated collection of SaaS platforms, healthcare systems, and web applications I've architected and developed.
          </p>
        </div>

        <div className="project-filters" role="group" aria-label="Filter projects by category">
          {FILTERS.map((filter) => (
            <button
              key={filter}
              type="button"
              className={`filter-pill ${activeFilter === filter ? 'active' : ''}`}
              aria-pressed={activeFilter === filter}
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="projects-grid">
          {filteredProjects.map((project, index) => {
            const isSpotlight = project.featured && activeFilter === "All";

            return (
              <article
                className={`project-card glass-panel ${isSpotlight ? 'project-card-featured' : ''}`}
                key={project.title + index}
              >
                <div className="project-media-col">
                  {project.image ? (
                    <div className="project-image-container">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="project-image-link project-preview-trigger"
                        aria-label={`Inspect ${project.title} details and full preview`}
                      >
                        <img
                          src={project.image}
                          alt={`${project.title} screenshot`}
                          className="project-img"
                          loading="lazy"
                        />
                        <div className="project-image-overlay">
                          <span className="overlay-badge">
                            {isSpotlight ? 'Featured • Inspect ↗' : 'View Details ↗'}
                          </span>
                        </div>
                      </button>
                    </div>
                  ) : (
                    <div className="project-image-container">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="project-image-link project-visual-placeholder project-preview-trigger"
                        aria-label={`Inspect ${project.title} details`}
                      >
                        <div className="visual-placeholder-inner">
                          <span className="visual-placeholder-label">{project.visualLabel}</span>
                          <code className="visual-placeholder-code">{project.visualCode}</code>
                        </div>
                        <div className="project-image-overlay">
                          <span className="overlay-badge">View Details ↗</span>
                        </div>
                      </button>
                    </div>
                  )}
                </div>

                <div className="project-body-col">
                  <div className="project-content">
                    <div className="project-header">
                      <div className="header-left">
                        {project.category && (
                          <span className="project-category">{project.category}</span>
                        )}
                      </div>

                      <div className="project-links">
                        {project.link && (
                          <a
                            href={project.link}
                            target="_blank"
                            rel="noreferrer"
                            className="external-link"
                            title="GitHub Repository"
                            aria-label={`${project.title} GitHub repository`}
                          >
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
                            </svg>
                          </a>
                        )}
                        {project.liveLink && (
                          <a
                            href={project.liveLink}
                            target="_blank"
                            rel="noreferrer"
                            className="external-link live-indicator"
                            title="Live Demo"
                            aria-label={`${project.title} live demo`}
                          >
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                              <polyline points="15 3 21 3 21 9"></polyline>
                              <line x1="10" y1="14" x2="21" y2="3"></line>
                            </svg>
                          </a>
                        )}
                      </div>
                    </div>

                    <h3 className="project-title">
                      <button
                        type="button"
                        className="project-title-btn"
                        onClick={() => setSelectedProject(project)}
                      >
                        {project.title}
                      </button>
                    </h3>

                    <p className="project-description">{project.description}</p>
                  </div>

                  <div className="project-footer">
                    <div className="project-tags">
                      {project.tags.map((tag, i) => (
                        <span key={i}>{tag}</span>
                      ))}
                    </div>

                    <div className="project-cta-row">
                      <button
                        type="button"
                        className="project-details-btn"
                        onClick={() => setSelectedProject(project)}
                      >
                        Details
                      </button>
                      {project.liveLink && (
                        <a
                          href={project.liveLink}
                          target="_blank"
                          rel="noreferrer"
                          className="project-live-btn"
                        >
                          <span>Visit Site</span>
                          <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <line x1="7" y1="17" x2="17" y2="7"></line>
                            <polyline points="7 7 17 7 17 17"></polyline>
                          </svg>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Project Detail / Lightbox Modal rendered in document.body portal */}
      {selectedProject && createPortal(
        <div
          className="project-modal-overlay"
          onClick={() => setSelectedProject(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <div className="project-modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="project-modal-header">
              <span className="project-category">{selectedProject.category}</span>
              <button
                type="button"
                className="project-modal-close"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
              </button>
            </div>

            {selectedProject.image && (
              <div className="project-modal-image-wrap">
                <img
                  src={selectedProject.image}
                  alt={`${selectedProject.title} full preview`}
                  className="project-modal-img"
                />
              </div>
            )}

            <h3 id="project-modal-title" className="project-modal-title">
              {selectedProject.title}
            </h3>
            <p className="project-modal-desc">{selectedProject.description}</p>

            {selectedProject.highlights && (
              <ul className="project-modal-highlights">
                {selectedProject.highlights.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            )}

            <div className="project-tags project-modal-tags">
              {selectedProject.tags.map((tag, i) => (
                <span key={i}>{tag}</span>
              ))}
            </div>

            <div className="project-modal-actions">
              {selectedProject.liveLink && (
                <a
                  href={selectedProject.liveLink}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-primary"
                >
                  Visit Live Site ↗
                </a>
              )}
              {selectedProject.link && (
                <a
                  href={selectedProject.link}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-outline"
                >
                  View Source on GitHub
                </a>
              )}
            </div>
          </div>
        </div>,
        document.body
      )}
    </section>
  );
};

export default Projects;

import React, { Suspense, lazy, useRef, useState } from "react";
import "./index.css";

const SkillScene = lazy(() => import("./three/SkillScene"));
const UniverseBackground = lazy(() => import("./three/UniverseBackground"));

import PortfolioChatbot from "./components/PortfolioChatbot";

function App() {
  const [activeProject, setActiveProject] = useState("01");
  const projectsScrollerRef = useRef(null);

  const moveProjects = (direction) => {
    const scroller = projectsScrollerRef.current;
    if (!scroller) return;
    const card = scroller.querySelector(".project-card");
    const step = card ? card.getBoundingClientRect().width + 22 : 382;
    scroller.scrollBy({ left: direction * step, behavior: "smooth" });
  };

const projects = [
  {
    number: "01",
    icon: "✅",
    category: "WEB DEVELOPMENT",
    title: "Interactive To-Do List",
    description:
      "A simple interactive task management application to add, organize and track daily tasks.",
    technologies: ["HTML", "CSS", "JavaScript"],
    status: "Completed",
    liveUrl: "https://subasuba2412-blip.github.io/interactive-todo-list/",
    highlights: ["Add and manage tasks", "Interactive task interface", "Responsive layout"],
  },
  {
    number: "02",
    icon: "💳",
    category: "WEB DESIGN",
    title: "Responsive Pricing Cards",
    description:
      "A responsive pricing-card interface presenting plans and pricing information in a clear layout.",
    technologies: ["HTML", "CSS", "Responsive Design"],
    status: "Completed",
    liveUrl: "https://subasuba2412-blip.github.io/responsive-pricing-cards/",
    highlights: ["Pricing plan cards", "Responsive layout", "Clean user interface"],
  },
  {
    number: "03",
    icon: "🌤️",
    category: "WEB DEVELOPMENT",
    title: "Weather Dashboard",
    description:
      "A weather dashboard project designed to present weather information through a simple web interface.",
    technologies: ["HTML", "CSS", "JavaScript", "API"],
    status: "Completed",
    liveUrl: "https://subasuba2412-blip.github.io/weather-dashboard/",
    highlights: ["Weather information display", "Dashboard interface", "Responsive design"],
  },
  {
    number: "04",
    icon: "🛍️",
    category: "WEB DEVELOPMENT",
    title: "Mini E-commerce App",
    description:
      "A mini e-commerce web application demonstrating a product-shopping experience.",
    technologies: ["HTML", "CSS", "JavaScript"],
    status: "Completed",
    liveUrl: "https://subasuba2412-blip.github.io/Mini-ecommerce-app/",
    highlights: ["Product display", "Shopping interface", "E-commerce layout"],
  },
  {
    number: "05",
    icon: "👩‍💻",
    category: "PERSONAL WEBSITE",
    title: "Personal Portfolio",
    description:
      "A personal portfolio website created to introduce skills, work and development projects.",
    technologies: ["HTML", "CSS", "JavaScript"],
    status: "Completed",
    liveUrl: "https://subasuba2412-blip.github.io/personal-portfolio/",
    highlights: ["Personal introduction", "Portfolio sections", "Responsive website"],
  },
  {
    number: "06",
    icon: "📝",
    category: "FULL STACK DEVELOPMENT",
    title: "QuizMaster",
    description:
      "An online quiz and examination system with user authentication, category-based quizzes and result tracking.",
    technologies: ["HTML", "CSS", "JavaScript", "Node.js", "Express", "MongoDB"],
    status: "Completed",
    liveUrl: "https://subasuba2412-blip.github.io/Online-Quiz-and-Examination-System/",
    highlights: ["User registration and login", "Category-based quizzes", "Scores and explanations"],
  },
  {
    number: "07",
    icon: "🤖",
    category: "AI / WEB DEVELOPMENT",
    title: "AI Interview Copilot",
    description:
      "An AI interview preparation project focused on interview practice and supporting job-seeker preparation.",
    technologies: ["React", "JavaScript", "Node.js", "MongoDB"],
    status: "Development Project",
    liveUrl: "https://ai-interview-copilet-2.onrender.com",
    highlights: ["Interview preparation", "AI-assisted practice", "Web application"],
  },
  {
    number: "08",
    icon: "✍️",
    category: "FULL STACK DEVELOPMENT",
    title: "InkSpace",
    description:
      "A full-stack blog and content management system to create, publish, edit and manage blog posts.",
    technologies: ["HTML", "CSS", "JavaScript", "Node.js", "Express", "MongoDB"],
    status: "Live Project",
    liveUrl: "https://inkspace-frontend-dpyq.onrender.com",
    highlights: ["User authentication", "Create and publish blogs", "Edit and delete posts"],
  },
];


  return (
    <div className="app">
      <Suspense fallback={null}>
        <UniverseBackground />
      </Suspense>
      {/* NAVBAR */}
      <nav className="navbar">
        <a className="logo" href="#home" aria-label="SkillVerse AI home">
          SkillVerse<span>AI</span>
        </a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#certificates">Certificates</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>
          
{/* HERO SECTION — SUBA'S PERSONAL PORTFOLIO */}
<section className="hero-section" id="home">
  <div className="hero-content">
    <p className="eyebrow">
      B.Sc. Artificial Intelligence · Third Year
    </p>

    <h1>
      Hi, I'm <span className="hero-name">Suba</span>
      <span className="hero-wave"> 👋</span>
    </h1>

    <h2>
      Building Intelligent Solutions with{" "}
      <span className="hero-highlight">AI & Code.</span>
    </h2>

    <p className="hero-description">
      I'm a third-year B.Sc. Artificial Intelligence student
      passionate about Python, Machine Learning, and Full Stack
      Development. I enjoy exploring new technologies and building
      practical projects that solve real-world problems.
    </p>

    <div className="hero-buttons">
      <a href="#projects" className="primary-btn">
        Explore My Projects <span aria-hidden="true">↗</span>
      </a>

      <a href="#contact" className="secondary-btn">
        Let's Connect <span aria-hidden="true">→</span>
      </a>

      <a
        href="/resume.pdf"
        download="M-Suba-Resume.pdf"
        className="secondary-btn"
      >
        <span aria-hidden="true">↓</span> Download Resume
      </a>
    </div>

    <div className="hero-quick-skills">
      <span>Currently exploring:</span>
      <div className="hero-skill-tags">
        <span>🐍 Python</span>
        <span>🧠 AI / ML</span>
        <span>💻 Web Development</span>
      </div>
    </div>
  </div>

  {/* FUTURISTIC VISUAL — PRESERVES EXISTING DESIGN */}
  <div className="hero-visual" aria-label="AI technology illustration">
    <div className="hero-glow"></div>
    <div className="hero-orbit orbit-one"></div>
    <div className="hero-orbit orbit-two"></div>

    <div className="hero-core">
      <span className="hero-core-icon">AI</span>
      <span className="hero-core-label">SKILLVERSE</span>
    </div>

    <div className="floating-tag tag-python">
      <span>🐍</span> Python
    </div>

    <div className="floating-tag tag-ml">
      <span>🧠 </span> AI / ML
    </div>

    <div className="floating-tag tag-web">
      <span>💻</span> Web Dev
    </div>
  </div>
</section>


        
{/* ABOUT SECTION */}
<section className="about-section section-container" id="about">
  <div className="section-heading">
    <p className="eyebrow">GET TO KNOW ME</p>
    <h2>
      About <span>Me</span>
    </h2>
    <p>A little about my journey, interests and goals.</p>
  </div>

  <div className="about-layout">
    <div className="about-profile-card">
      <div className="about-avatar">S</div>
      <p className="about-mini-label">ARTIFICIAL INTELLIGENCE STUDENT</p>
      <h3>Hi, I'm Suba 👋</h3>
      <p className="about-role">
        Aspiring AI & Full Stack Developer
      </p>

      <div className="about-divider"></div>

      <div className="about-info-row">
        <span>Education</span>
        <strong>B.Sc. Artificial Intelligence</strong>
      </div>

      <div className="about-info-row">
        <span>Current focus</span>
        <strong>AI & Web Development</strong>
      </div>

      <div className="about-info-row">
        <span>Based in</span>
        <strong>Tamil Nadu, India</strong>
      </div>
    </div>

    <div className="about-content">
      <p className="about-greeting">
        Building my skills, one project at a time.
      </p>

      <h3>
        Turning curiosity into <span>working projects.</span>
      </h3>

      <p>
        I'm a third-year B.Sc. Artificial Intelligence student
        interested in Python, Machine Learning, and Full Stack
        Development. I enjoy exploring new technologies and
        applying what I learn through practical projects.
      </p>

      <p>
        I have built practical web development projects including
        interactive applications, a weather dashboard, a mini e-commerce
        app, an online quiz system and a blog content management platform.
      </p>

      <p>
        I'm continuously improving my programming and development
        skills, learning from hands-on practice, and looking for
        opportunities to contribute to real-world IT projects.
      </p>

      <div className="about-focus-tags">
        <span>Python</span>
        <span>Machine Learning</span>
        <span>MS Office</span>
        <span>Full Stack Development</span>
      </div>

      <a className="primary-btn about-contact-btn" href="#contact">
        Let's Connect <span aria-hidden="true">↗</span>
      </a>
    </div>
  </div>
</section>


        {/* SKILLS SECTION */}
        <section
          className="skills-section section-container"
          id="skills"
        >
          <div className="section-heading">
            <p className="eyebrow">WHAT I AM LEARNING</p>
            <h2>
              My Technical <span>Universe</span>
            </h2>

            <p>
              Explore my interactive skill universe. Select a skill to
              highlight it and track your learning progress.
            </p>
          </div>

          <div className="skill-scene-wrapper">
            <Suspense
              fallback={
                <div className="skills-fallback-grid">
                  <p>Loading 3D Skill Universe...</p>
                </div>
              }
            >
            <SkillScene />
            </Suspense>
          </div>

          <div className="skills-fallback-grid">
            <article className="skill-card">
              <h3>Python Programming</h3>
              <p>
                Learning programming fundamentals, functions and
                problem-solving using Python.
              </p>
            </article>

            <article className="skill-card">
              <h3>Artificial Intelligence</h3>
              <p>
                Exploring AI concepts and ways to build intelligent
                applications.
              </p>
            </article>

            <article className="skill-card">
              <h3>Machine Learning</h3>
              <p>
                Studying data preparation, model training and
                prediction fundamentals.
              </p>
            </article>

            <article className="skill-card">
              <h3>Web Development</h3>
              <p>
                Practising HTML, CSS, JavaScript and interactive
                web interfaces.
              </p>
            </article>
          </div>
        </section>

        
{/* PROJECTS SECTION */}
<section
  className="projects-section section-container"
  id="projects"
>
  <div className="section-heading">
    <p className="eyebrow">WHAT I'M BUILDING</p>

    <h2>
      Featured <span>Projects</span>
    </h2>

    <p>
      A collection of completed web projects and full-stack applications I've built while learning and growing as a developer.
    </p>
  </div>

  <style>{`
    .projects-grid::-webkit-scrollbar { display: none; width: 0; height: 0; }
    .projects-grid { scrollbar-width: none; -ms-overflow-style: none; }
    .active-project-card { border-color: rgba(94, 234, 212, 0.95) !important; }
    .projects-grid .project-card { padding: 14px !important; }
    .projects-grid .project-card .project-card-top { margin-bottom: 5px !important; }
    .projects-grid .project-card .project-category { margin: 4px 0 !important; }
    .projects-grid .project-card h3 { margin: 5px 0 !important; }
    .projects-grid .project-card .project-description { margin: 5px 0 7px !important; line-height: 1.45 !important; }
    .projects-grid .project-card .project-highlights { margin: 7px 0 !important; }
    .projects-grid .project-card .project-highlight { margin: 3px 0 !important; }
    .projects-grid .project-card .project-tags { margin-top: 7px !important; }
    .projects-grid .project-card .project-actions { margin-top: 9px !important; gap: 7px !important; }
    .projects-grid .project-card .project-card-footer { margin-top: 8px !important; }
  `}</style>
  <div className="projects-carousel" style={{ position: "relative", width: "100%" }}>
    <button
      type="button"
      aria-label="Previous project"
      onClick={() => moveProjects(-1)}
      style={{ position: "absolute", left: "-12px", top: "50%", transform: "translateY(-50%)", zIndex: 5, width: "42px", height: "42px", borderRadius: "50%", border: "1px solid rgba(94,234,212,.7)", background: "rgba(7,11,22,.96)", color: "#5eead4", fontSize: "28px", lineHeight: 1, cursor: "pointer", display: "grid", placeItems: "center", boxShadow: "0 0 18px rgba(94,234,212,.2)" }}
    >‹</button>
  <div
    className="projects-grid"
    ref={projectsScrollerRef}
    style={{
      display: "flex",
      flexDirection: "row",
      flexWrap: "nowrap",
      gap: "18px",
      overflowX: "auto",
      overflowY: "hidden",
      width: "100%",
      padding: "14px 10px 30px",
      scrollSnapType: "x mandatory",
      scrollBehavior: "smooth",
      WebkitOverflowScrolling: "touch",
      boxSizing: "border-box",
      alignItems: "stretch",
      scrollbarWidth: "none",
      msOverflowStyle: "none",
    }}
  >
    {projects.map((project) => (
      <article
        className={`project-card ${activeProject === project.number ? "active-project-card" : ""}`}
        key={project.number}
        onClick={(event) => {
          setActiveProject(project.number);
          const scroller = projectsScrollerRef.current;
          const card = event.currentTarget;
          if (scroller) {
            const cardRect = card.getBoundingClientRect();
            const scrollerRect = scroller.getBoundingClientRect();
            const targetLeft =
              scroller.scrollLeft +
              cardRect.left -
              scrollerRect.left -
              (scroller.clientWidth - cardRect.width) / 2;
            scroller.scrollTo({ left: targetLeft, behavior: "smooth" });
          }
        }}
        style={{
          flex: "0 0 min(360px, 86vw)",
          width: "min(360px, 86vw)",
          maxWidth: "360px",
          padding: "14px",
          boxSizing: "border-box",
          scrollSnapAlign: "center",
          cursor: "pointer",
          border: activeProject === project.number
            ? "1px solid rgba(94, 234, 212, 0.95)"
            : "1px solid rgba(148, 163, 184, 0.22)",
          boxShadow: activeProject === project.number
            ? "0 0 0 2px rgba(94, 234, 212, 0.12), 0 0 28px rgba(94, 234, 212, 0.22)"
            : "none",
          transform: activeProject === project.number ? "translateY(-5px)" : "none",
          transition: "border 220ms ease, box-shadow 220ms ease, transform 220ms ease",
        }}
      >
        <div className="project-card-top">
          <span className="project-icon" aria-hidden="true">
            {project.icon}
          </span>

          <span className="project-number">
            {project.number}
          </span>
        </div>

        <p className="project-category">
          {project.category}
        </p>

        <h3>{project.title}</h3>

        <p className="project-description">
          {project.description}
        </p>

        <div className="project-highlights">
          {project.highlights.map((item) => (
            <div className="project-highlight" key={item}>
              <span aria-hidden="true">✦</span>
              {item}
            </div>
          ))}
        </div>

        <div className="project-tags">
          {project.technologies.map((technology) => (
            <span key={technology}>{technology}</span>
          ))}
        </div>

        {(project.liveUrl || project.githubUrl) && (
          <div
            className="project-actions"
            style={{ display: "flex", flexWrap: "wrap", gap: "10px", marginTop: "18px" }}
          >
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="primary-btn"
              >
                Live Demo ↗
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="secondary-btn"
              >
                GitHub Code ↗
              </a>
            )}
          </div>
        )}

        <div className="project-card-footer">
          <span className="project-status-dot"></span>
          <span className="project-status">
            {project.status}
          </span>
        </div>
      </article>
    ))}
  </div>
    <button
      type="button"
      aria-label="Next project"
      onClick={() => moveProjects(1)}
      style={{ position: "absolute", right: "-12px", top: "50%", transform: "translateY(-50%)", zIndex: 5, width: "42px", height: "42px", borderRadius: "50%", border: "1px solid rgba(94,234,212,.7)", background: "rgba(7,11,22,.96)", color: "#5eead4", fontSize: "28px", lineHeight: 1, cursor: "pointer", display: "grid", placeItems: "center", boxShadow: "0 0 18px rgba(94,234,212,.2)" }}
    >›</button>
  </div>
</section>

{/* CERTIFICATES SECTION */}
<section id="certificates" className="certificates-section section-container">
  <div className="section-heading">
    <p className="eyebrow">MY LEARNING JOURNEY</p>
    <h2>
      Certificates <span>& Training</span>
    </h2>
    <p>Courses and training that support my growth in AI and development.</p>
  </div>

  <div className="certificate-grid">

    <article className="certificate-card">
      <div className="certificate-icon">🐍</div>
      <p className="certificate-category">PROGRAMMING</p>
      <h3>Python Certificate</h3>
      <p className="certificate-provider">Udemy</p>
      <div className="certificate-actions">
        <a href="/certificates/python.pdf" target="_blank" rel="noreferrer">
          Preview ↗
        </a>
        <a href="/certificates/python.pdf" download>
          Download ↓
        </a>
      </div>
    </article>

    <article className="certificate-card">
      <div className="certificate-icon">💻</div>
      <p className="certificate-category">WEB DEVELOPMENT</p>
      <h3>30 Days MasterClass in Full Stack Development</h3>
      <p className="certificate-provider">NoviTech R&D Pvt. Ltd.</p>
      <div className="certificate-actions">
        <a href="/certificates/fullstack.pdf" target="_blank" rel="noreferrer">
          Preview ↗
        </a>
        <a href="/certificates/fullstack.pdf" download>
          Download ↓
        </a>
      </div>
    </article>

    <article className="certificate-card">
      <div className="certificate-icon">🤖</div>
      <p className="certificate-category">ARTIFICIAL INTELLIGENCE</p>
      <h3>Professional AI Program</h3>
      <p className="certificate-provider">Four Steps AIGENXT</p>
      <div className="certificate-actions">
        <a href="/certificates/aigenxt.jpeg" target="_blank" rel="noreferrer">
          Preview ↗
        </a>
        <a href="/certificates/aigenxt.jpeg" download>
          Download ↓
        </a>
      </div>
    </article>

    <article className="certificate-card">
      <div className="certificate-icon">🍃</div>
      <p className="certificate-category">DATABASE MANAGEMENT</p>
      <h3>CRUD Operations in MongoDB</h3>
      <p className="certificate-provider">MongoDB Skill · Aug 15, 2026</p>
      <div className="certificate-actions">
        <a href="/certificates/mongodb-certificate.pdf" target="_blank" rel="noreferrer">
          Preview ↗
        </a>
        <a href="/certificates/mongodb-certificate.pdf" download>
          Download ↓
        </a>
        <a href="https://www.credly.com/badges/d15f9fc9-a252-4902-a6d7-cd360cb92c41" target="_blank" rel="noreferrer">
          Verify ↗
        </a>
      </div>
    </article>

    <article className="certificate-card">
      <div className="certificate-icon">📊</div>
      <p className="certificate-category">DATA ANALYTICS</p>
      <h3>30 Days MasterClass in Data Analytics</h3>
      <p className="certificate-provider">NoviTech R&D Pvt. Ltd. · Jan–Feb 2026</p>
      <div className="certificate-actions">
        <a href="/certificates/data-analytics-certificate.pdf" target="_blank" rel="noreferrer">
          Preview ↗
        </a>
        <a href="/certificates/data-analytics-certificate.pdf" download>
          Download ↓
        </a>
      </div>
    </article>

    <article className="certificate-card">
      <div className="certificate-icon">💼</div>
      <p className="certificate-category">FULL STACK DEVELOPMENT</p>
      <h3>Fullstack Web Development Internship</h3>
      <p className="certificate-provider">InternCircle · Nov–Dec 2026</p>
      <div className="certificate-actions">
        <a href="/certificates/interncircle-certificate.pdf" target="_blank" rel="noreferrer">
          Preview ↗
        </a>
        <a href="/certificates/interncircle-certificate.pdf" download>
          Download ↓
        </a>
      </div>
    </article>
  </div>
</section>


       
{/* CONTACT SECTION */}
<section
  className="contact-section section-container"
  id="contact"
>
  <div className="section-heading">
    <p className="eyebrow">LET'S CONNECT</p>
    <h2>
      Contact <span>Me</span>
    </h2>
    <p>
      Have an internship opportunity or an interesting project?
      I'd love to connect and learn.
    </p>
  </div>

  <div className="contact-card">
    <div className="contact-intro">
      <div className="contact-avatar">S</div>
      <p className="eyebrow">OPEN TO OPPORTUNITIES</p>
      <h3>Let's build something meaningful!</h3>
      <p>
        I'm Suba, a third-year Artificial Intelligence student
        interested in AI, Machine Learning and Full Stack Development.
        Feel free to reach out about internships, projects and
        learning opportunities.
      </p>
    </div>

    <div className="contact-links">
      <a
        className="contact-link"
        href="mailto:subasuba2412@gmail.com"
      >
        <span className="contact-link-icon">✉️</span>
        <span className="contact-link-text">
          <strong>Email</strong>
          <span>subasuba2412@gmail.com</span>
        </span>
        <span className="contact-arrow">↗</span>
      </a>

      <a
        className="contact-link"
        href="tel:+919585754483"
      >
        <span className="contact-link-icon">☎️</span>
        <span className="contact-link-text">
          <strong>Phone</strong>
          <span>+91 95857 54483</span>
        </span>
        <span className="contact-arrow">↗</span>
      </a>

      <a
        className="contact-link"
        href="https://github.com/subasuba2412-blip"
        target="_blank"
        rel="noopener noreferrer"
      >
        <span className="contact-link-icon">🔗</span>
        <span className="contact-link-text">
          <strong>GitHub</strong>
          <span>View my repositories</span>
        </span>
        <span className="contact-arrow">↗</span>
      </a>

      <a
        className="contact-link"
        href="https://www.linkedin.com/in/suba-m-811793324"
        target="_blank"
        rel="noopener noreferrer"
      >
        <span className="contact-link-icon">in</span>
        <span className="contact-link-text">
          <strong>LinkedIn</strong>
          <span>Connect professionally</span>
        </span>
        <span className="contact-arrow">↗</span>
      </a>
    </div>

    <div className="contact-bottom">
      <span className="contact-status-dot"></span>
      Open to internships and learning opportunities
    </div>
  </div>
</section>


      <PortfolioChatbot />

      {/* FOOTER */}
      <footer className="footer">
        <a className="logo" href="#home">
          SkillVerse<span>AI</span>
        </a>

        <p>
          Designed and built with curiosity, creativity and a passion for AI.
        </p>

        <a href="#home">Back to top ↑</a>
      </footer>
    </div>
  );
}

export default App;


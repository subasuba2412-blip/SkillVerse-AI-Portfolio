import React, { Suspense, lazy } from "react";
import "./index.css";

const SkillScene = lazy(() => import("./three/SkillScene"));
const UniverseBackground = lazy(() => import("./three/UniverseBackground"));

import PortfolioChatbot from "./components/PortfolioChatbot";

function App() {
  
const projects = [
  {
    number: "01",
    icon: "🔎",
    category: "AI / DIGITAL FORENSICS",
    title: "AIDEA",
    description:
      "AI-Powered Digital Evidence Analyzer designed to support digital evidence analysis and intelligent investigation workflows.",
    technologies: ["Python", "AI", "Computer Vision"],
    status: "In Development",
    highlights: [
      "Digital evidence analysis",
      "Computer vision concepts",
      "Investigation workflow",
    ],
  },
  {
    number: "02",
    icon: "🤖",
    category: "AI / CAREER TECHNOLOGY",
    title: "AI Interview Copilot",
    description:
      "An AI interview preparation platform focused on interview practice, resume analysis and coding assessment workflows.",
    technologies: ["React", "JavaScript", "Node.js", "MongoDB"],
    status: "Development Project",
    highlights: [
      "Interview preparation",
      "Resume analysis",
      "Coding practice",
    ],
  },
  {
    number: "03",
    icon: "🌌",
    category: "PERSONAL PORTFOLIO / AI",
    title: "SkillVerse AI",
    description:
      "My personal portfolio showcasing my skills, projects, certificates and an interactive 3D Skill Universe.",
    technologies: ["React", "Three.js", "JavaScript", "CSS"],
    status: "Interactive Portfolio",
    highlights: [
      "Interactive 3D skill universe",
      "Interactive skill visualization",
      "Personal project showcase",
    ],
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
        <span>Python</span>
        <span>AI / ML</span>
        <span>Web Development</span>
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
      <span>🧠</span> AI / ML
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
        My projects include AIDEA, an AI-powered digital evidence
        analysis concept, and SkillVerse AI, my interactive personal
        portfolio with a 3D Skill Universe, Career Twin, skill gap
        analysis, and learning roadmap.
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
      A selection of my AI, programming and web development projects
      as I continue growing as a developer.
    </p>
  </div>

  <div className="projects-grid">
    {projects.map((project) => (
      <article
        className="project-card"
        key={project.number}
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

        <div className="project-card-footer">
          <span className="project-status-dot"></span>
          <span className="project-status">
            {project.status}
          </span>
        </div>
      </article>
    ))}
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
      <div className="certificate-icon">🏅</div>
      <p className="certificate-category">SERVICE MANAGEMENT</p>
      <h3>ServiceNow Administration Fundamentals</h3>
      <p className="certificate-provider">LabX Guided Simulation</p>
      <div className="certificate-actions">
        <a href="/certificates/servicenow.pdf" target="_blank" rel="noreferrer">
          Preview ↗
        </a>
        <a href="/certificates/servicenow.pdf" download>
          Download ↓
        </a>
      </div>
    </article>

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
        <span className="contact-link-icon">✉</span>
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
        <span className="contact-link-icon">☎</span>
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
        <span className="contact-link-icon">⌘</span>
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


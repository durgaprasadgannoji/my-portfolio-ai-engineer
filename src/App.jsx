import { useState } from "react";
import {
  FaArrowDown, FaArrowUp, FaExternalLinkAlt, FaGithub, FaLinkedin,
  FaEnvelope, FaMapMarkerAlt, FaBars, FaTimes, FaBrain, FaMicrochip,
  FaCode, FaDatabase, FaLayerGroup, FaBriefcase, FaAward,
  FaFlask,
} from "react-icons/fa";

const navItems = [
  ["About", "#about"], ["Skills", "#expertise"], ["Projects", "#work"],
  ["Approach", "#approach"], ["Education", "#journey"], ["Contact", "#contact"],
];

const skills = [
  { title: "Machine Learning", detail: "Scikit-learn · Regression · Classification · Ensemble Methods · Model Evaluation", icon: FaBrain, number: "01" },
  { title: "Deep Learning & NLP", detail: "PyTorch · TensorFlow · CNNs · Hugging Face Transformers · RoBERTa", icon: FaMicrochip, number: "02" },
  { title: "Computer Vision", detail: "OpenCV · MediaPipe · Image Processing · Face & Gaze Analysis", icon: FaLayerGroup, number: "03" },
  { title: "Generative AI", detail: "OpenAI API · Google Gemini API · Prompt Engineering · LLM Integration", icon: FaFlask, number: "04" },
  { title: "AI Backend Engineering", detail: "Python · FastAPI · REST APIs · JSON · Swagger / OpenAPI", icon: FaCode, number: "05" },
  { title: "Data & Cloud", detail: "SQL · MySQL · Apache Spark · AWS · Oracle Cloud Infrastructure", icon: FaDatabase, number: "06" },
  { title: "Engineering & Quality", detail: "Git · GitHub · Linux · pytest · API Testing · Debugging", icon: FaBriefcase, number: "07" },
];

const projects = [
  {
    index: "01", name: "ResumePilot", type: "Generative AI · Career technology",
    description: "An AI-enabled resume analyzer that evaluates ATS compatibility, keyword relevance and formatting, then generates practical improvement suggestions. Includes analysis-history persistence and a responsive React interface.",
    image: "/projects/resume copilot.png", imageAlt: "ResumePilot application interface",
    stack: ["React", "TypeScript", "Puter AI", "Tailwind CSS"],
    details: ["ATS compatibility analysis", "Keyword alignment", "Analysis history"],
    link: "https://resumecopilot.netlify.app/", linkLabel: "Explore live product",
    source: "https://github.com/durgaprasadgannoji/Resume-Pilot",
  },
  {
    index: "02", name: "TechSkill Graph", type: "Knowledge graphs · Intelligent developer tools",
    description: "A graph-based platform connecting jobs, skills, companies, projects and technologies. FastAPI endpoints use parameterized Cypher queries for graph traversal, relationship discovery and skill-to-role matching.",
    image: "/projects/techskill-graph.png", imageAlt: "TechSkill Graph application interface",
    stack: ["React", "FastAPI", "Neo4j", "Cypher", "React Flow"],
    details: ["Graph relationship discovery", "Skill-to-role matching", "API tests & data consistency"],
    link: "https://techskill-graph.netlify.app/", linkLabel: "Explore live product",
  },
  {
    index: "03", name: "Automated Exam Proctoring System", type: "Computer vision · Real-time monitoring",
    description: "A modular, multithreaded Python application for video capture, behavioural analysis, alerts and automated reporting. Includes face detection, gaze estimation and head-pose tracking, with timestamped evidence reports.",
    image: "/projects/proctoring-system.png", imageAlt: "Automated exam proctoring system interface",
    stack: ["Python", "OpenCV", "MediaPipe", "Multithreading", "ReportLab"],
    details: ["Thread synchronization", "12+ edge cases tested", "PDF / CSV / TXT reports"],
    link: "https://github.com/durgaprasadgannoji/Exam-Proctoring-System", linkLabel: "View source code",
    live: "https://xam-proctor.netlify.app/",
  },
  
  {
    index: "04", name: "Multimodal Sentiment Classification", type: "Multimodal AI · Deep learning",
    description: "A multimodal sentiment analysis pipeline exploring language and visual representations for sentiment classification from text and image inputs.",
    image: "/projects/sentiment analysis.png", imageAlt: "Multimodal sentiment classification project visual",
    stack: ["PyTorch", "RoBERTa", "ResNet-50", "Transformers"],
    details: ["Text representation", "Visual representation", "Multimodal learning"],
    link: "https://github.com/durgaprasadgannoji/Deep-Fusion-Model-for-Social-Media-Sentiment-Detection", linkLabel: "View source code",
  },
  
 
];

const education = [
  { period: "2022 — 2026", title: "B.Tech · Electronics & Communication Engineering", place: "Vardhaman College of Engineering", result: "CGPA 7.5", accent: "blue" },
  { period: "2024 — 2026", title: "Minor · Artificial Intelligence & Machine Learning", place: "Vardhaman College of Engineering", result: "CGPA 8.6", accent: "lime" },
  { period: "2020 — 2022", title: "Intermediate · MPC", place: "Narayana Junior College", result: "92%", accent: "blue" },
  { period: "2020", title: "CBSE", place: "Kothakota Pupils High School", result: "83%", accent: "lime" },
];

const recognition = [
  ["AI & ML Minor Degree", "Completed a JNTUH minor degree in Artificial Intelligence and Machine Learning with a CGPA of 8.6."],
  ["TriNIT Hackathon", "Participated in a national-level hackathon, collaborating on software ideas and practical solutions."],
  ["AKSHARAMALA Mentor", "Supported and guided junior students through mentoring and academic activities."],
  ["Applied AI Projects", "Explored applications spanning an AI tutor, gesture-based virtual keyboard, exam proctoring, medical image enhancement and IoT worker safety."],
];

function SectionHeading({ eyebrow, title, note }) {
  return (
    <div className="section-heading">
      <span className="eyebrow">{eyebrow}</span>
      <div className="heading-row">
        <h2>{title}</h2>
        {note && <p>{note}</p>}
      </div>
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Durga Prasad home">
          <span className="brand-mark">DP<span>.</span></span>
          <span className="brand-caption">AI / ML ENGINEER<br />& BUILDER</span>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {navItems.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
        </nav>
        <a className="header-cta" href="mailto:durgaprasadgannoji@gmail.com">Let’s talk <FaExternalLinkAlt size={15} /></a>
        <button className="mobile-menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Close menu" : "Open menu"}>
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </header>

      {menuOpen && (
        <nav className="mobile-nav" aria-label="Mobile navigation">
          {navItems.map(([label, href]) => <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}<FaExternalLinkAlt size={16} /></a>)}
        </nav>
      )}

      <main id="top">
        <section className="hero section-wrap">
          <div className="hero-copy">
            <div className="availability"><span className="availability-dot" /> OPEN TO AI / ML ENGINEERING OPPORTUNITIES</div>
            <p className="hero-kicker">HELLO, I’M DURGA PRASAD</p>
            <h1 className="hero-title">I engineer <span className="serif-accent">intelligent</span><br />systems that solve problems.</h1>
            <p className="hero-description">
              AI/ML Engineer focused on machine learning, deep learning and applied AI. I build across the development lifecycle — from data preparation and model experimentation to evaluation, APIs and usable applications.
            </p>
            <div className="hero-actions">
              <a className="button button-dark" href="#work">Explore my projects <FaArrowDown size={17} /></a>
              <a className="text-link" href="mailto:durgaprasadgannoji@gmail.com">Get in touch <FaExternalLinkAlt size={16} /></a>
            </div>
            <div className="hero-socials">
              <a href="https://github.com/durgaprasadgannoji" target="_blank" rel="noreferrer"><FaGithub size={18} /> GitHub</a>
              <a href="https://www.linkedin.com/in/durgaprasadgannoji" target="_blank" rel="noreferrer"><FaLinkedin size={18} /> LinkedIn</a>
              <span className="social-divider" /><span>Based in Hyderabad, India</span>
            </div>
          </div>
          <div className="hero-visual">
            <div className="visual-topline"><span>BUILDING INTELLIGENCE WITH PURPOSE</span><span>HYDERABAD · INDIA</span></div>
            <div className="portrait-frame">
              <img src="/profile.jpg" alt="Portrait of Gannoji Durga Prasad" />
              <div className="portrait-label"><span className="portrait-name">Durga Prasad Gannoji</span><span>AI / ML ENGINEER</span></div>
            </div>
            <div className="visual-index">01 / 06</div>
          </div>
          <div className="hero-bottomline"><span>MACHINE LEARNING · DEEP LEARNING · APPLIED AI</span><a href="#about">SCROLL TO EXPLORE <FaArrowDown size={14} /></a></div>
        </section>

        <section id="about" className="about-section section-wrap section-pad">
          <SectionHeading eyebrow="PROFILE" title={<>Curious about intelligence.<br /><span className="serif-accent">Driven by engineering.</span></>} note="Connecting machine learning concepts with practical software systems and real-world problem solving." />
          <div className="about-grid">
            <div className="about-lead">
              <span className="big-quote">“</span>
              <p>I’m an Electronics and Communication Engineering graduate with a minor in Artificial Intelligence and Machine Learning. I’m interested in building AI systems that move beyond experimentation into useful applications.</p>
            </div>
            <div className="about-detail">
              <p>My project experience spans PyTorch-based research workflows, computer vision, multimodal learning, LLM integrations, Python backend services and graph-data applications. I enjoy understanding model behaviour, evaluating approaches, debugging system-level issues and improving the path from prototype to application.</p>
              <div className="about-facts">
                <div><span>01</span><strong>Model-focused</strong><small>Experiment and evaluate</small></div>
                <div><span>02</span><strong>System-minded</strong><small>Connect models to products</small></div>
                <div><span>03</span><strong>Evidence-driven</strong><small>Measure and improve</small></div>
              </div>
            </div>
          </div>
        </section>

        <section id="expertise" className="expertise-section section-pad">
          <div className="section-wrap">
            <SectionHeading eyebrow="TECHNICAL TOOLKIT" title={<>The tools behind <span className="serif-accent">the intelligence.</span></>} note="A practical foundation across machine learning, deep learning, computer vision, AI application development and data systems." />
            <div className="skills-grid">
              {skills.map(({ title, detail, icon: Icon, number }) => (
                <article className="skill-card" key={title}>
                  <div className="skill-card-top"><span>{number}</span><Icon size={22} /></div>
                  <h3>{title}</h3><p>{detail}</p><div className="skill-line" />
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="work" className="work-section section-wrap section-pad">
          <SectionHeading eyebrow="SELECTED AI / ML WORK · 2024—2026" title={<>Research, models & <span className="serif-accent">real applications.</span></>} note="Projects across deep learning research, computer vision, multimodal AI, generative AI and intelligent data applications." />
          <div className="projects-list">
            {projects.map((project) => (
              <article className={`project-row ${project.image ? "" : "project-row-no-image"}`} key={project.index}>
                <div className="project-meta"><span>{project.index}</span><span>{project.type}</span></div>
                <div className={`project-image-wrap ${project.image ? "" : "project-placeholder"}`}>
                  {project.image ? <img src={project.image} alt={project.imageAlt} loading="lazy" /> : (
                    <div className="project-placeholder-content">
                      {project.index === "01" ? <FaMicrochip size={40} /> : <FaBrain size={40} />}
                      <span>{project.index === "01" ? "PYTORCH RESEARCH" : "APPLIED AI"}</span>
                      <strong>{project.name}</strong>
                    </div>
                  )}
                  <span className="image-corner">{project.index}</span>
                </div>
                <div className="project-content">
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                  <div className="project-tags">{project.stack.map(tag => <span key={tag}>{tag}</span>)}</div>
                  <ul className="project-details">{project.details.map(detail => <li key={detail}>{detail}</li>)}</ul>
                  <div className="project-links">
                    {project.link && <a className="project-link" href={project.link} target="_blank" rel="noreferrer">{project.linkLabel} <FaExternalLinkAlt size={14} /></a>}
                    {project.live && <a className="project-link secondary-project-link" href={project.live} target="_blank" rel="noreferrer">Live demo <FaExternalLinkAlt size={14} /></a>}
                    {project.source && <a className="project-link secondary-project-link" href={project.source} target="_blank" rel="noreferrer">Source code <FaGithub size={15} /></a>}
                    {!project.link && <span className="project-note">Research / project details available on request</span>}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="approach" className="approach-section section-pad">
          <div className="section-wrap">
            <SectionHeading eyebrow="AI ENGINEERING APPROACH" title={<>From raw data to <span className="serif-accent">useful intelligence.</span></>} note="A general workflow I use to think about building AI-enabled applications. The exact stages vary by problem and project." />
            <div className="approach-grid">
              {[
                ["01", "Understand the problem", "Define the objective, constraints, inputs and success criteria."],
                ["02", "Prepare the data", "Inspect, clean, transform and structure data for the task."],
                ["03", "Develop the model", "Select a suitable approach, train or integrate the model, and iterate."],
                ["04", "Evaluate behaviour", "Use task-appropriate metrics and inspect failure cases."],
                ["05", "Integrate the system", "Expose model functionality through APIs and application workflows."],
                ["06", "Improve reliability", "Test, monitor, debug and refine the end-to-end solution."],
              ].map(([number, title, description]) => (
                <article className="approach-card" key={number}>
                  <span>{number}</span><h3>{title}</h3><p>{description}</p>
                </article>
              ))}
            </div>
            <div className="approach-flow" aria-label="AI engineering workflow">
              <span>DATA</span><b>→</b><span>PREPROCESSING</span><b>→</b><span>MODEL</span><b>→</b><span>EVALUATION</span><b>→</b><span>API / APPLICATION</span>
            </div>
          </div>
        </section>

        <section id="journey" className="journey-section section-pad">
          <div className="section-wrap">
            <SectionHeading eyebrow="THE FOUNDATION" title={<>Learning is a <span className="serif-accent">continuous process.</span></>} note="The academic milestones that shaped my engineering foundation." />
            <div className="journey-grid journey-grid-single">
              <div className="timeline">
                {education.map((item) => (
                  <div className="timeline-item" key={item.period + item.title}>
                    <span className={`timeline-dot ${item.accent}`} />
                    <span className="timeline-period">{item.period}</span>
                    <h3>{item.title}</h3><p>{item.place}</p><span className="result-pill">{item.result}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="recognition-section section-wrap section-pad">
          <SectionHeading eyebrow="BEYOND THE CLASSROOM" title={<>Experiences that <span className="serif-accent">shape me.</span></>} note="Learning through collaboration, mentoring and applied project work." />
          <div className="recognition-grid">
            {recognition.map(([title, description], i) => (
              <article className="recognition-item" key={title}>
                <div className="recognition-icon"><FaAward size={19} /></div><div><h3>{title}</h3><p>{description}</p></div><span className="recognition-number">0{i + 1}</span>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" className="contact-section">
          <div className="contact-inner section-wrap">
            <div>
              <span className="eyebrow light-eyebrow">OPEN TO THE RIGHT CHALLENGE</span>
              <h2>Let’s build<br /><span className="contact-serif">useful intelligence.</span></h2>
              <p>I’m looking for opportunities in AI/ML engineering, machine learning and applied AI where I can contribute to building, evaluating and integrating intelligent systems.</p>
              <a className="button button-lime" href="mailto:durgaprasadgannoji@gmail.com">Start a conversation <FaExternalLinkAlt size={17} /></a>
            </div>
            <div className="contact-aside">
              <a href="mailto:durgaprasadgannoji@gmail.com"><FaEnvelope size={18} /> durgaprasadgannoji@gmail.com <FaExternalLinkAlt size={15} /></a>
              <a href="https://www.linkedin.com/in/durgaprasadgannoji" target="_blank" rel="noreferrer"><FaLinkedin size={18} /> LinkedIn <FaExternalLinkAlt size={15} /></a>
              <a href="https://github.com/durgaprasadgannoji" target="_blank" rel="noreferrer"><FaGithub size={18} /> GitHub <FaExternalLinkAlt size={15} /></a>
              <span><FaMapMarkerAlt size={18} /> Hyderabad, Telangana, India</span>
            </div>
            
          </div>
        </section>
      </main>

      <footer className="site-footer section-wrap">
        <a className="footer-brand" href="#top">Gannoji Durga Prasad<span>.</span></a>
        <span>AI / ML Engineer · Applied AI · Machine Learning</span>
        <a href="#top" className="back-top">BACK TO TOP <FaArrowUp size={14} /></a>
        <span className="copyright">© {new Date().getFullYear()} · ALL RIGHTS RESERVED</span>
      </footer>
      <a className="floating-top" href="#top" aria-label="Back to top"><FaArrowUp size={18} /></a>
    </div>
  );
}

export default App;

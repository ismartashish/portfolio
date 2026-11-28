import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  FaReact,
  FaNodeJs,
  FaGithub,
  FaLinkedin,
  FaGitAlt,
  FaInstagram,
  FaDownload,
  FaExternalLinkAlt,
  FaFilePdf,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaGraduationCap,
  FaBriefcase,
  FaAward,
  FaUsers,
  FaCheckCircle,
  FaRocket
} from "react-icons/fa";
import {
  SiMongodb,
  SiExpress,
  SiJavascript,
  SiPython,
  SiChatbot,
  SiMysql,
  SiFastapi,
  SiPytorch,
  SiDocker,
  SiVercel,
  SiRender
} from "react-icons/si";
import { DiVisualstudio } from "react-icons/di";
import "./App.css";
import myPhoto from "./assets/photo.jpg";
import heroVideo from "./assets/hero-video.mp4";

const RESUME_URL = process.env.PUBLIC_URL + "/Ashish_Kumar_Jha_Resume.pdf";
const HERO_VIDEO_URL = process.env.PUBLIC_URL + "/hero-video.mp4";

/* ================= HEADER ================= */
function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { label: "About", href: "#about" },
    { label: "Experience", href: "#experience" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Education", href: "#education" },
    { label: "Achievements", href: "#achievements" },
    { label: "Leadership", href: "#leadership" },
    { label: "Resume", href: "#resume" },
    { label: "Contact", href: "#contact" }
  ];

  return (
    <>
      <header className="header-simple">
        <div className="header-left">
          <a href="#" className="brand-logo">
            <h1>Ashish Kumar Jha</h1>
          </a>
          <p>AI / GenAI & Automation Engineer • Full Stack</p>
        </div>

        <div className="header-right">
          <div className="header-actions">
            <a
              href={RESUME_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-header-resume"
            >
              <FaFilePdf /> View CV
            </a>
            <a
              href={RESUME_URL}
              download="Ashish_Kumar_Jha_Resume.pdf"
              className="btn-header-download"
            >
              <FaDownload /> Download
            </a>
          </div>

          <div
            className="hamburger-menu"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation menu"
          >
            <div className="bar" />
            <div className="bar" />
            <div className="bar" />
          </div>
        </div>
      </header>

      <nav className={`side-menu ${menuOpen ? "open" : ""}`}>
        <div className="side-menu-header">
          <h3>Menu</h3>
          <span className="close-btn" onClick={() => setMenuOpen(false)}>
            &times;
          </span>
        </div>
        {navItems.map(item => (
          <a
            key={item.label}
            href={item.href}
            onClick={() => setMenuOpen(false)}
          >
            {item.label}
          </a>
        ))}
        <div className="side-menu-resume">
          <a
            href={RESUME_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="side-resume-btn"
          >
            <FaFilePdf /> View Resume (PDF)
          </a>
        </div>
      </nav>

      {menuOpen && <div className="overlay" onClick={() => setMenuOpen(false)} />}
    </>
  );
}

/* ================= CONTACT FORM ================= */
function ContactForm() {
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async e => {
    e.preventDefault();
    if (loading) return;

    setLoading(true);
    setError("");

    const target = e.target;
    const formData = {
      name: (target.elements.name ? target.elements.name.value : target[0].value).trim(),
      email: (target.elements.email ? target.elements.email.value : target[1].value).trim(),
      message: (target.elements.message ? target.elements.message.value : target[2].value).trim()
    };

    const accessKey =
      process.env.REACT_APP_WEB3FORMS_ACCESS_KEY ||
      "748c8d18-251d-4b48-8b03-37f587252871";

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `Portfolio Contact from ${formData.name}`,
          from_name: "Ashish Kumar Jha Portfolio",
          ...formData
        })
      });

      const data = await res.json().catch(() => ({}));

      if (res.ok && data.success) {
        setSent(true);
        target.reset();
        setTimeout(() => setSent(false), 5000);
      } else {
        setError(data.message || "Failed to send message. Please email directly at aj5249308@gmail.com.");
      }
    } catch (err) {
      setError("Network error. Please email directly at aj5249308@gmail.com.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <form className="contact-form" onSubmit={handleSubmit}>
        <div className="form-row">
          <input
            name="name"
            type="text"
            placeholder="Your Name"
            autoComplete="name"
            required
          />
          <input
            name="email"
            type="email"
            placeholder="Your Email"
            autoComplete="email"
            required
          />
        </div>

        <textarea
          name="message"
          placeholder="Your Message"
          rows="5"
          required
        />

        <button type="submit" disabled={loading}>
          {loading ? "Sending..." : "Send Message"}
        </button>
      </form>

      {sent && <p className="success-message">✅ Message sent successfully! I'll get back to you soon.</p>}
      {error && <p className="error-message">❌ {error}</p>}
    </>
  );
}

/* ================= MAIN APP ================= */
export default function App() {
  return (
    <>
      <Header />

      {/* ================= HERO ================= */}
      <section className="hero-modern has-video-bg">
        {/* Full-section Background Video with Ambient Overlay */}
        <video
          className="hero-video-bg"
          autoPlay
          loop
          muted
          playsInline
          src={heroVideo || HERO_VIDEO_URL}
          ref={el => {
            if (el) {
              el.defaultMuted = true;
              el.muted = true;
              const playPromise = el.play();
              if (playPromise !== undefined) {
                playPromise.catch(() => {});
              }
            }
          }}
        >
          <source src={heroVideo} type="video/mp4" />
          <source src={HERO_VIDEO_URL} type="video/mp4" />
          <source src="/portfolio/hero-video.mp4" type="video/mp4" />
        </video>
        <div className="hero-video-overlay" />

        <div className="hero-content">
          <motion.div
            className="hero-left"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="hero-badge-group">
              <span className="hero-badge">👋 Welcome to my portfolio</span>
              <span className="hero-status">
                <span className="status-dot"></span> Available for AI / SWE Roles
              </span>
            </div>

            <h1>
              Building <span>Agentic AI, RAG</span>
              <br />& Intelligent Automation Systems 🤖
            </h1>

            <p className="hero-desc">
              B.Tech Computer Science student with strong Python fundamentals and hands-on experience in
              <strong> AI/GenAI, LLMs, LangGraph multi-agent workflows, RAG pipelines, and REST APIs</strong>.
              Currently an AI Intern building Python automation pipelines at Ubuy Technologies.
            </p>

            <div className="hero-cta-group">
              <a
                href={RESUME_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                <FaFilePdf /> View Resume
              </a>
              <a
                href={RESUME_URL}
                download="Ashish_Kumar_Jha_Resume.pdf"
                className="btn-secondary"
              >
                <FaDownload /> Download CV
              </a>
              <a href="#projects" className="btn-outline">
                Explore Projects
              </a>
            </div>

            <div className="hero-tools">
              <span>🛠 Technologies & Tools I Work With:</span>
              <div className="tool-icons">
                <span className="tech-badge"><SiPython /> Python</span>
                <span className="tech-badge"><SiFastapi /> FastAPI</span>
                <span className="tech-badge"><SiPytorch /> PyTorch</span>
                <span className="tech-badge"><FaReact /> React.js</span>
                <span className="tech-badge"><FaNodeJs /> Node.js</span>
                <span className="tech-badge"><SiMongodb /> MongoDB</span>
                <span className="tech-badge"><SiDocker /> Docker</span>
                <span className="tech-badge"><FaGitAlt /> Git</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="hero-right"
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <div className="hero-photo-wrapper">
              <img src={myPhoto} alt="Ashish Kumar Jha" className="hero-photo main" />
              <div className="experience-badge">
                <span className="exp-number">AI Intern</span>
                <span className="exp-text">Ubuy Technologies</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ================= ABOUT ================= */}
      <section id="about">
        <h2>About Me</h2>
        <p className="section-intro">
          B.Tech Computer Science student (graduating 2027) at the University of Engineering and Management (CGPA: 7.8/10).
          Equipped with solid algorithmic foundations and production-focused experience in Artificial Intelligence,
          agentic workflows, full-stack microservices, and automated pipelines.
        </p>
        <p>
          I specialize in building generative AI architectures using <strong>Large Language Models (LLMs),
          LangChain, LangGraph, and RAG</strong> with vector databases like FAISS and Pinecone.
          Passionate about turning research breakthroughs into scalable, real-world automated products.
        </p>

        <div className="info-grid">
          <div className="info-card">
            <FaMapMarkerAlt className="info-icon" />
            <div>
              <h4>Location</h4>
              <p>Jaipur, Rajasthan, India</p>
            </div>
          </div>
          <div className="info-card">
            <FaEnvelope className="info-icon" />
            <div>
              <h4>Email</h4>
              <p><a href="mailto:aj5249308@gmail.com">aj5249308@gmail.com</a></p>
            </div>
          </div>
          <div className="info-card">
            <FaPhoneAlt className="info-icon" />
            <div>
              <h4>Phone</h4>
              <p>+91 87970 93015</p>
            </div>
          </div>
          <div className="info-card">
            <FaGraduationCap className="info-icon" />
            <div>
              <h4>Education</h4>
              <p>B.Tech CSE (2023 – 2027)</p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= WORK EXPERIENCE ================= */}
      <section id="experience">
        <h2>Work Experience</h2>
        <p className="section-subtitle">Practical industry experience building AI systems & automation</p>

        <div className="timeline">
          <div className="timeline-item">
            <div className="timeline-badge"><FaBriefcase /></div>
            <div className="timeline-card">
              <div className="timeline-header">
                <div>
                  <h3>AI Intern</h3>
                  <h4 className="company-name">Ubuy Technologies</h4>
                </div>
                <div className="timeline-meta">
                  <span className="date-tag">Oct 2026 – Present</span>
                  <span className="location-tag">Jaipur, Rajasthan, India</span>
                </div>
              </div>
              <ul className="timeline-bullets">
                <li>Developing Python scripts and AI-driven workflows to automate repetitive operational tasks and improve enterprise process efficiency.</li>
                <li>Writing, testing, and debugging clean Python code, leveraging Git for version control and adhering strictly to team coding standards.</li>
              </ul>
              <div className="card-tags">
                <span>Python</span>
                <span>AI Automation</span>
                <span>Workflow Optimization</span>
                <span>Git</span>
              </div>
            </div>
          </div>

          <div className="timeline-item">
            <div className="timeline-badge"><FaRocket /></div>
            <div className="timeline-card">
              <div className="timeline-header">
                <div>
                  <h3>AI / GenAI Intern</h3>
                  <h4 className="company-name">Twidix</h4>
                </div>
                <div className="timeline-meta">
                  <span className="date-tag">May 2026 – Jul 2026</span>
                  <span className="location-tag">Remote</span>
                </div>
              </div>
              <ul className="timeline-bullets">
                <li>Developed a production-grade RAG chatbot in Python with LangChain that delivers source-grounded answers, replacing manual document search.</li>
                <li>Indexed 500+ internal documents using FAISS and Pinecone vector embeddings to enable sub-second semantic retrieval.</li>
                <li>Built an autonomous LangGraph multi-agent workflow with custom system prompts to route user queries across 5+ intent categories, significantly reducing manual review handoffs.</li>
              </ul>
              <div className="card-tags">
                <span>LangChain</span>
                <span>LangGraph</span>
                <span>RAG</span>
                <span>Pinecone</span>
                <span>FAISS</span>
                <span>Python</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= SKILLS ================= */}
      <section id="skills">
        <h2>Technical Skills</h2>
        <p className="section-subtitle">Comprehensive toolkit across AI, Backend, Core CS, and Cloud</p>

        <div className="skills-category-grid">
          {/* Featured Top Card: AI & Automation */}
          <div className="skill-category-card featured-ai full-width">
            <div className="category-header">
              <div className="cat-header-left">
                <SiChatbot className="cat-icon" />
                <div>
                  <h3>AI / GenAI & Automation</h3>
                  <span className="cat-subtitle">Large Language Models, Multi-Agent Systems, RAG & Neural Networks</span>
                </div>
              </div>
              <span className="cat-badge">Core Specialization</span>
            </div>
            <div className="skill-pills">
              <span>Large Language Models (LLMs)</span>
              <span>LangChain</span>
              <span>LangGraph</span>
              <span>Agno</span>
              <span>RAG</span>
              <span>AI Agents</span>
              <span>Prompt Engineering</span>
              <span>FAISS</span>
              <span>Pinecone</span>
              <span>NLP</span>
              <span>Embeddings</span>
              <span>PyTorch</span>
              <span>Reinforcement Learning (PPO)</span>
              <span>Python Automation</span>
              <span>Data Processing</span>
            </div>
          </div>

          {/* Programming & Core CS */}
          <div className="skill-category-card">
            <div className="category-header">
              <div className="cat-header-left">
                <SiPython className="cat-icon" />
                <div>
                  <h3>Programming & Core CS</h3>
                  <span className="cat-subtitle">Languages & Core Principles</span>
                </div>
              </div>
            </div>
            <div className="skill-pills">
              <span>Python</span>
              <span>Data Structures & Algorithms</span>
              <span>C</span>
              <span>C++</span>
              <span>JavaScript</span>
              <span>SQL</span>
              <span>Database Concepts</span>
            </div>
          </div>

          {/* Backend & APIs */}
          <div className="skill-category-card">
            <div className="category-header">
              <div className="cat-header-left">
                <SiFastapi className="cat-icon" />
                <div>
                  <h3>Backend & APIs</h3>
                  <span className="cat-subtitle">API Architecture & Databases</span>
                </div>
              </div>
            </div>
            <div className="skill-pills">
              <span>REST APIs</span>
              <span>FastAPI</span>
              <span>Flask</span>
              <span>Django</span>
              <span>Node.js</span>
              <span>Express.js</span>
              <span>MongoDB</span>
            </div>
          </div>

          {/* Frontend */}
          <div className="skill-category-card">
            <div className="category-header">
              <div className="cat-header-left">
                <FaReact className="cat-icon" />
                <div>
                  <h3>Frontend & UI</h3>
                  <span className="cat-subtitle">Web Interfaces & Animation</span>
                </div>
              </div>
            </div>
            <div className="skill-pills">
              <span>React.js</span>
              <span>HTML5</span>
              <span>CSS3</span>
              <span>Framer Motion</span>
              <span>Responsive UI</span>
            </div>
          </div>

          {/* Tools & Cloud */}
          <div className="skill-category-card">
            <div className="category-header">
              <div className="cat-header-left">
                <SiDocker className="cat-icon" />
                <div>
                  <h3>Tools, DevOps & Cloud</h3>
                  <span className="cat-subtitle">Deployment & Tooling</span>
                </div>
              </div>
            </div>
            <div className="skill-pills">
              <span>Git</span>
              <span>GitHub</span>
              <span>Docker</span>
              <span>Vercel</span>
              <span>Render</span>
              <span>Netlify</span>
              <span>Google Colab</span>
              <span>VS Code</span>
            </div>
          </div>
        </div>
      </section>

      {/* ================= PROJECTS ================= */}
      <section id="projects">
        <h2>Featured Projects</h2>
        <p className="section-subtitle">Real-world AI systems, agentic pipelines, and full-stack products</p>

        <div className="project-grid">
          {/* Project 1 */}
          <div className="project-card-modern featured">
            <div className="project-top">
              <span className="project-badge">Agentic AI & Automation</span>
              <h3>PDP Alternative Finder</h3>
              <p className="project-stack">Agentic AI • Google Sheets API • Python • Automation</p>
            </div>
            <p className="project-desc">
              An intelligent Agentic AI tool that detects when an e-commerce product goes out of stock
              and autonomously discovers and recommends relevant alternative products at Ubuy,
              saving shoppers manual comparison time and accelerating product discovery.
            </p>
            <ul className="project-highlights">
              <li>Integrated Google Sheets API for automated, live-updating synchronization.</li>
              <li>Instantly mirrors selected product data live on the administrative panel.</li>
            </ul>
          </div>

          {/* Project 2 */}
          <div className="project-card-modern featured">
            <div className="project-top">
              <span className="project-badge">Market Intelligence</span>
              <h3>Can’t Find Locally</h3>
              <p className="project-stack">Agentic AI • Google Trends • Google News • Bing Search • Python</p>
            </div>
            <p className="project-desc">
              An automated cross-border market intelligence agent system. Users select a country, and autonomous
              agents scrape and analyze Google Trends, Google News, and Bing Search to identify high-demand trending items
              with low local market availability.
            </p>
            <ul className="project-highlights">
              <li>Employs agentic reasoning to synthesize search trends and retail gaps.</li>
              <li>Generates ready-to-run marketing and product campaigns promoting identified goods.</li>
            </ul>
          </div>

          {/* Project 3 */}
          <div className="project-card-modern">
            <div className="project-top">
              <span className="project-badge">Reinforcement Learning</span>
              <h3>SPCIS – Self-Playing Cyber Immune System</h3>
              <p className="project-stack">Python • FastAPI • React • PyTorch • Docker</p>
            </div>
            <p className="project-desc">
              Designed an autonomous Red-Team vs. Blue-Team cyber defense simulation using Proximal Policy
              Optimization (PPO) reinforcement learning algorithms.
            </p>
            <ul className="project-highlights">
              <li>Features an interactive real-time Render dashboard.</li>
              <li>Visualizes 6 dynamic attack-and-defense phases and live security KPIs.</li>
            </ul>
          </div>

          {/* Project 4 */}
          <div className="project-card-modern">
            <div className="project-top">
              <span className="project-badge">Full Stack + RAG</span>
              <h3>Bharat Tradition – E-Commerce Platform</h3>
              <p className="project-stack">MongoDB • Express.js • React.js • Node.js • REST APIs • RAG</p>
            </div>
            <p className="project-desc">
              Built a comprehensive MERN e-commerce platform celebrating Indian cultural heritage with product catalogs,
              shopping cart, payment gateway integration, and role-based access control.
            </p>
            <ul className="project-highlights">
              <li>Integrated a RAG-powered contextual chatbot to resolve customer queries.</li>
            </ul>
            <a
              href="https://traditionalfrontend.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="project-link"
            >
              Live Demo <FaExternalLinkAlt />
            </a>
          </div>

          {/* Project 5 */}
          <div className="project-card-modern">
            <div className="project-top">
              <span className="project-badge">AI & NLP</span>
              <h3>Smart Resume Analyzer</h3>
              <p className="project-stack">React.js • FastAPI • Python • NLP • ATS Scoring</p>
            </div>
            <p className="project-desc">
              An AI-driven ATS resume parser and analyzer that scores resumes against job descriptions,
              identifies missing technical keywords, and provides actionable improvement suggestions.
            </p>
            <a
              href="https://ismartashish.github.io/ATSResume_frontend"
              target="_blank"
              rel="noopener noreferrer"
              className="project-link"
            >
              Live Demo <FaExternalLinkAlt />
            </a>
          </div>

          {/* Project 6 */}
          <div className="project-card-modern">
            <div className="project-top">
              <span className="project-badge">Automation Pipeline</span>
              <h3>AuraMail – Certificate Automation</h3>
              <p className="project-stack">Python • Gmail API OAuth • CSV Processing • Automation</p>
            </div>
            <p className="project-desc">
              Automated high-volume digital certificate generation and mass distribution with Google OAuth,
              custom email templates, real-time dispatch tracking, and automated error recovery.
            </p>
            <a
              href="https://ismartashish.github.io/AuraMailer"
              target="_blank"
              rel="noopener noreferrer"
              className="project-link"
            >
              Live Demo <FaExternalLinkAlt />
            </a>
          </div>
        </div>
      </section>

      {/* ================= EDUCATION ================= */}
      <section id="education">
        <h2>Education</h2>
        <div className="education-list">
          <div className="education-card highlight">
            <div className="edu-icon"><FaGraduationCap /></div>
            <h3>B.Tech, Computer Science Engineering</h3>
            <p className="edu-institution">University of Engineering and Management (UEM)</p>
            <p className="edu-cgpa">CGPA: <strong>7.8 / 10</strong></p>
            <p className="edu-duration">2023 – 2027 (Expected)</p>
          </div>

          <div className="education-card">
            <div className="edu-icon"><FaGraduationCap /></div>
            <h3>Higher Secondary (Class 12)</h3>
            <p className="edu-institution">Patha Bhavan, Kolkata</p>
            <p className="edu-duration">Completed 2023</p>
          </div>

          <div className="education-card">
            <div className="edu-icon"><FaGraduationCap /></div>
            <h3>Secondary School (Class 10)</h3>
            <p className="edu-institution">Jagriti Vidyapeeth High School</p>
            <p className="edu-duration">Completed 2021</p>
          </div>
        </div>
      </section>

      {/* ================= ACHIEVEMENTS & CERTIFICATIONS ================= */}
      <section id="achievements">
        <h2>Achievements & Certifications 🏅</h2>
        <div className="achievement-grid">
          <div className="achievement-card-detailed">
            <div className="achieve-icon"><FaAward /></div>
            <div>
              <h3>IEEE Xplore Research Publication</h3>
              <p>
                Co-authored and published a peer-reviewed research paper indexed on <strong>IEEE Xplore</strong>,
                focusing on FPGA-based hardware design and automated vehicle accident alert systems.
              </p>
              <a
                href="https://ieeexplore.ieee.org/document/11101305"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-achievement"
              >
                View on IEEE Xplore <FaExternalLinkAlt />
              </a>
            </div>
          </div>

          <div className="achievement-card-detailed">
            <div className="achieve-icon"><FaCheckCircle /></div>
            <div>
              <h3>NPTEL Certifications</h3>
              <p>
                Earned prestigious <strong>4 Elite</strong> and <strong>1 Silver</strong> certifications
                awarded by NPTEL (IITs) for exceptional performance in foundational Computer Science and Engineering courses.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= LEADERSHIP & ACTIVITIES ================= */}
      <section id="leadership">
        <h2>Leadership & Community 🌟</h2>
        <div className="leadership-grid">
          <div className="leadership-card">
            <div className="lead-icon"><FaUsers /></div>
            <h3>Chairperson – Codesta Coding Club</h3>
            <p>
              Directed technical programming workshops, competitive coding contests, and hands-on bootcamps
              focused on Python, Web Development, and AI. Built a thriving developer community on campus.
            </p>
          </div>

          <div className="leadership-card">
            <div className="lead-icon"><FaRocket /></div>
            <h3>Lead – Acehack 4.0 & 5.0</h3>
            <p>
              Directed Rajasthan’s largest student-run hackathon with 3,000+ national student participants,
              overseeing sponsorships, mentor alignment, judging criteria, and logistics.
            </p>
          </div>

          <div className="leadership-card">
            <div className="lead-icon"><FaAward /></div>
            <h3>Lead – Sangram Sports Fest 2025</h3>
            <p>
              Managed a core committee of 40+ members and coordinated 100+ student volunteers to deliver
              a multi-university athletic fest hosting 1,500+ athletes.
            </p>
          </div>

          <div className="leadership-card">
            <div className="lead-icon"><FaCheckCircle /></div>
            <h3>President – National Service Scheme (NSS)</h3>
            <p>
              Spearheaded youth-led community service initiatives, educational drives, blood donation camps,
              and environmental sustainability efforts.
            </p>
          </div>

          <div className="leadership-card">
            <div className="lead-icon"><FaBriefcase /></div>
            <h3>Mess & Hostel Secretary</h3>
            <p>
              Managed operational management, procurement, budgeting, and student welfare facilities
              for 500+ resident students.
            </p>
          </div>
        </div>
      </section>

      {/* ================= DEDICATED RESUME SECTION ================= */}
      <section id="resume" className="resume-section">
        <div className="resume-header">
          <span className="hero-badge">📄 Official Curriculum Vitae</span>
          <h2>Resume / CV</h2>
          <p className="resume-subtext">
            View my complete verified credentials, internship experiences, and technical background below.
            You can preview the document directly in your browser or download a copy.
          </p>

          <div className="resume-buttons">
            <a
              href={RESUME_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              <FaExternalLinkAlt /> Open in New Tab
            </a>
            <a
              href={RESUME_URL}
              download="Ashish_Kumar_Jha_Resume.pdf"
              className="btn-download-highlight"
            >
              <FaDownload /> Download PDF
            </a>
          </div>
        </div>

        {/* Embedded Interactive Resume Viewer */}
        <div className="resume-viewer-container">
          <object
            data={RESUME_URL}
            type="application/pdf"
            className="resume-embed"
          >
            <div className="resume-fallback">
              <FaFilePdf size={64} color="#ff014f" />
              <h3>Ashish Kumar Jha - Resume</h3>
              <p>Your browser does not support embedded PDF previews.</p>
              <a
                href={RESUME_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                <FaExternalLinkAlt /> Open Resume PDF
              </a>
            </div>
          </object>
        </div>
      </section>

      {/* ================= CONTACT ================= */}
      <section id="contact">
        <h2>Contact Me</h2>
        <p className="section-subtitle">Have a project, internship, or opportunity? Let’s connect!</p>

        <div className="contact-methods">
          <a href="mailto:aj5249308@gmail.com" className="contact-chip">
            <FaEnvelope /> aj5249308@gmail.com
          </a>
          <a href="tel:+918797093015" className="contact-chip">
            <FaPhoneAlt /> +91 87970 93015
          </a>
          <span className="contact-chip">
            <FaMapMarkerAlt /> Jaipur, Rajasthan, India
          </span>
        </div>

        <ContactForm />
      </section>

      {/* ================= FOOTER ================= */}
      <footer>
        <div className="socials">
          <a
            href="https://github.com/ismartashish"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub Profile"
          >
            <FaGithub />
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn Profile"
          >
            <FaLinkedin />
          </a>
          <a
            href="https://instagram.com/ismartashish2.0"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram Profile"
          >
            <FaInstagram />
          </a>
        </div>
        <p>© 2026 Ashish Kumar Jha • AI / GenAI & Automation Engineer</p>
        <p className="footer-sub">Built with React, Framer Motion & Node.js</p>
      </footer>
    </>
  );
}

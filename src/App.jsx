import React, { useState, useEffect } from 'react';
import { Github, Linkedin, Mail, Phone, MapPin, ExternalLink, Award, Briefcase, GraduationCap, Code, Database, Globe, ChevronDown } from 'lucide-react';

const Portfolio = () => {
  const [activeSection, setActiveSection] = useState('hero');
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const projects = [
    {
      title: "eAquaSL",
      subtitle: "Centralized Regulatory Portal",
      description: "A centralized platform for Sri Lanka's ornamental fish industry, serving farmers, farms, and government officers.",
      tech: ["Django", "Python", "HTML", "CSS", "JavaScript"],
      icon: "🐠"
    },
    {
      title: "QuickService",
      subtitle: "Micro-Job Platform",
      description: "Full-stack Laravel application enabling customers to connect with service providers through seamless booking.",
      tech: ["Laravel", "PHP", "Blade", "SQL", "JavaScript"],
      icon: "⚡"
    },
    {
      title: "Online Cosmetic Store",
      subtitle: "Management System",
      description: "Secure PostgreSQL database with RLS, Stored Procedures, Triggers, and Indexing for efficient data management.",
      tech: ["PostgreSQL", "SQL", "Database Design"],
      icon: "💄"
    },
    {
      title: "Hotel Reservation",
      subtitle: "Management System",
      description: "Windows Forms application for comprehensive hotel booking and customer data management.",
      tech: ["C#", ".NET", "Windows Forms"],
      icon: "🏨"
    },
    {
      title: "Windows Admin Panel",
      subtitle: "Backend System",
      description: "Secure Java administration system with full CRUD capabilities for core application data management.",
      tech: ["Java", "Backend Development"],
      icon: "🔐"
    }
  ];

  const certifications = [
    { name: "Database Design using PostgreSQL", org: "Eduonix", year: "2025" },
    { name: "Java Programming", org: "Great Learning Academy", year: "2024" },
    { name: "JLPT N5", org: "Japanese Language Proficiency", year: "2023" },
    { name: "Python for Beginners", org: "University of Moratuwa", year: "2025" },
    { name: "Introduction to Data Structures", org: "Alison", year: "2024" }
  ];

  const skills = {
    programming: ["Java", "Python", "C++", "C#"],
    web: ["HTML", "CSS", "JavaScript", "React.js"],
    frameworks: ["Django", "Laravel"],
    databases: ["SQL", "PostgreSQL", "MongoDB"]
  };

  const softSkills = [
    "Communication", "Team Collaboration", "Adaptability", 
    "Problem Solving", "Time Management"
  ];

  return (
    <div className="portfolio-container">
      {/* Navigation */}
      <nav className={`nav ${isScrolled ? 'scrolled' : ''}`}>
        <div className="nav-content">
          <div className="nav-logo">
            <span className="logo-text">KW</span>
          </div>
          <div className="nav-links">
            <a href="#about">About</a>
            <a href="#projects">Projects</a>
            <a href="#skills">Skills</a>
            <a href="#contact">Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero" id="hero">
        <div className="hero-content">
          <div className="hero-profile-container">
            <div className="profile-pic-wrapper">
                <img 
          src="/images/profile.jpg" 
          alt="Keshani Wijerathna"
          className="profile-pic"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = "/images/profile.jpg";
          }}
        />
        <div className="profile-pic-glow"></div>
      </div>
      <div className="hero-text-content">
        <div className="hero-badge">
                <span>Software Engineer</span>
              </div>
              <h1 className="hero-title">
                Keshani Wijerathna
              </h1>
              <p className="hero-subtitle">
                BSc (Hons) Software Engineering
              </p>
              <p className="hero-description">
                Crafting reliable, user-focused digital solutions with creativity and dedication. 
                Committed to continuous learning and collaborative development.
              </p>
              <div className="hero-cta">
                <a href="#projects" className="btn btn-primary">View Projects</a>
                <a href="#contact" className="btn btn-secondary">Get in Touch</a>
              </div>
              <div className="hero-social">
                <a href="mailto:dwije0730@gmail.com" className="social-link">
                  <Mail size={20} />
                </a>
                <a href="https://www.linkedin.com/in/dilakshi-wijerathna-3b725b2b8" target="_blank" rel="noopener noreferrer" className="social-link">
                  <Linkedin size={20} />
                </a>
                <a href="https://github.com/kdilakshi" target="_blank" rel="noopener noreferrer" className="social-link">
                  <Github size={20} />
                </a>
              </div>
            </div>
          </div>
        </div>
        <div className="hero-scroll">
          <ChevronDown className="scroll-icon" />
        </div>
      </section>

      {/* About Section */}
      <section className="about" id="about">
        <div className="section-container">
          <div className="section-header">
            <span className="section-label">Get to know me</span><br></br>
            <h2 className="section-title">About Me</h2>
          </div>
          <div className="about-content">
            <div className="about-text">
              <p>
                I'm an enthusiastic Software Engineering undergraduate at Lanka Nippon BizTech Institute 
                with a 3.50 GPA, equipped with solid knowledge in software development, system analysis, 
                and project coordination.
              </p>
              <p>
                My passion lies in developing reliable, user-focused digital solutions through creative 
                thinking and effective collaboration. I'm driven to grow as a professional and contribute 
                to forward-thinking teams in the IT industry.
              </p>
              <div className="about-stats">
                <div className="stat">
                  <div className="stat-number">3.50</div>
                  <div className="stat-label">GPA</div>
                </div>
                <div className="stat">
                  <div className="stat-number">5+</div>
                  <div className="stat-label">Projects</div>
                </div>
                <div className="stat">
                  <div className="stat-number">8+</div>
                  <div className="stat-label">Certifications</div>
                </div>
              </div>
            </div>
            <div className="about-education">
              <div className="education-card">
                <GraduationCap className="edu-icon" />
                <div className="edu-content">
                  <h3>BSc (Hons) Software Engineering</h3>
                  <p className="edu-place">Lanka Nippon BizTech Institute</p>
                  <p className="edu-year">2023 - Present</p>
                  <p className="edu-gpa">GPA: 3.50</p>
                </div>
              </div>
              <div className="education-card">
                <GraduationCap className="edu-icon" />
                <div className="edu-content">
                  <h3>GCE Advanced Level</h3>
                  <p className="edu-place">R/Rahula National School - Godakawela</p>
                  <p className="edu-year">2022</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="projects" id="projects">
        <div className="section-container">
          <div className="section-header">
            <span className="section-label">My Work</span><br></br>
            <h2 className="section-title">Featured Projects</h2>
          </div>
          <div className="projects-grid">
            {projects.map((project, index) => (
              <div key={index} className="project-card" style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="project-icon">{project.icon}</div>
                <h3 className="project-title">{project.title}</h3>
                <p className="project-subtitle">{project.subtitle}</p>
                <p className="project-description">{project.description}</p>
                <div className="project-tech">
                  {project.tech.map((tech, i) => (
                    <span key={i} className="tech-tag">{tech}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="skills" id="skills">
        <div className="section-container">
          <div className="section-header">
            <span className="section-label">Expertise</span><br></br>
            <h2 className="section-title">Technical Skills</h2>
          </div>
          <div className="skills-grid">
            <div className="skill-category">
              <div className="category-header">
                <Code className="category-icon" />
                <h3>Programming Languages</h3>
              </div>
              <div className="skill-tags">
                {skills.programming.map((skill, i) => (
                  <span key={i} className="skill-tag">{skill}</span>
                ))}
              </div>
            </div>
            <div className="skill-category">
              <div className="category-header">
                <Globe className="category-icon" />
                <h3>Web Technologies</h3>
              </div>
              <div className="skill-tags">
                {skills.web.map((skill, i) => (
                  <span key={i} className="skill-tag">{skill}</span>
                ))}
              </div>
            </div>
            <div className="skill-category">
              <div className="category-header">
                <Briefcase className="category-icon" />
                <h3>Frameworks</h3>
              </div>
              <div className="skill-tags">
                {skills.frameworks.map((skill, i) => (
                  <span key={i} className="skill-tag">{skill}</span>
                ))}
              </div>
            </div>
            <div className="skill-category">
              <div className="category-header">
                <Database className="category-icon" />
                <h3>Databases</h3>
              </div>
              <div className="skill-tags">
                {skills.databases.map((skill, i) => (
                  <span key={i} className="skill-tag">{skill}</span>
                ))}
              </div>
            </div>
          </div>
          
          <div className="soft-skills">
            <h3 className="soft-skills-title">Soft Skills</h3>
            <div className="soft-skills-grid">
              {softSkills.map((skill, i) => (
                <div key={i} className="soft-skill-item">
                  <div className="soft-skill-dot"></div>
                  <span>{skill}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section className="certifications">
        <div className="section-container">
          <div className="section-header">
            <span className="section-label">Achievements</span><br></br>
            <h2 className="section-title">Certifications</h2>
          </div>
          <div className="cert-grid">
            {certifications.map((cert, index) => (
              <div key={index} className="cert-card">
                <Award className="cert-icon" />
                <h4 className="cert-name">{cert.name}</h4>
                <p className="cert-org">{cert.org}</p>
                <p className="cert-year">{cert.year}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="contact" id="contact">
        <div className="section-container">
          <div className="section-header">
            <span className="section-label">Let's Connect</span><br></br>
            <h2 className="section-title">Get In Touch</h2>
          </div>
          <div className="contact-content">
            <div className="contact-info">
              <div className="contact-item">
                <Mail className="contact-icon" />
                <div>
                  <h4>Email</h4>
                  <a href="mailto:dwije0730@gmail.com">dwije0730@gmail.com</a>
                </div>
              </div>
              <div className="contact-item">
                <Phone className="contact-icon" />
                <div>
                  <h4>Phone</h4>
                  <a href="tel:+94704390289">+94 70 439 0289</a>
                </div>
              </div>
              <div className="contact-item">
                <MapPin className="contact-icon" />
                <div>
                  <h4>Location</h4>
                  <p>Rathnapura, Sri Lanka</p>
                </div>
              </div>
            </div>
            <div className="contact-cta">
              <p className="contact-message">
                I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
              </p>
              <a href="mailto:dwije0730@gmail.com" className="btn btn-primary">Send Message</a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <p>© 2025 Keshani Wijerathna. All rights reserved.</p>
          <div className="footer-links">
            <a href="https://github.com/kdilakshi" target="_blank" rel="noopener noreferrer">
              <Github size={20} />
            </a>
            <a href="https://www.linkedin.com/in/dilakshi-wijerathna-3b725b2b8" target="_blank" rel="noopener noreferrer">
              <Linkedin size={20} />
            </a>
          </div>
        </div>
      </footer>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap');

        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        :root {
          --color-bg: #0a0a0f;
          --color-surface: #12121f;
          --color-surface-light: #1a1a2e;
          --color-surface-lighter: #2a2a3e;
          --color-primary: #6366f1;
          --color-secondary: #8b5cf6;
          --color-accent: #06b6d4;
          --color-accent-alt: #10b981;
          --color-text: #e2e8f0;
          --color-text-light: #94a3b8;
          --color-text-lighter: #64748b;
          --color-border: #2d3748;
          --color-border-light: #374151;
          --font-display: 'Inter', sans-serif;
          --font-mono: 'JetBrains Mono', monospace;
          --shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.3);
          --shadow-md: 0 4px 6px rgba(0, 0, 0, 0.4);
          --shadow-lg: 0 10px 15px rgba(0, 0, 0, 0.5);
          --shadow-xl: 0 20px 25px rgba(0, 0, 0, 0.6);
          --shadow-primary: 0 0 20px rgba(99, 102, 241, 0.2);
        }

        body {
          font-family: var(--font-display);
          background: var(--color-bg);
          color: var(--color-text);
          line-height: 1.6;
          overflow-x: hidden;
          -webkit-font-smoothing: antialiased;
        }

        .portfolio-container {
          width: 100%;
        }

        /* Navigation */
        .nav {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 1000;
          padding: 1.5rem 0;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .nav.scrolled {
          background: rgba(18, 18, 31, 0.95);
          backdrop-filter: blur(12px);
          box-shadow: var(--shadow-lg);
          padding: 1rem 0;
          border-bottom: 1px solid var(--color-border);
        }

        .nav-content {
          max-width: 1400px;
          margin: 0 auto;
          padding: 0 3rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .logo-text {
          font-family: var(--font-mono);
          font-size: 1.5rem;
          font-weight: 700;
          background: linear-gradient(135deg, var(--color-primary), var(--color-secondary));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          padding: 0.25rem 0.5rem;
          border: 1px solid var(--color-border);
          border-radius: 8px;
        }

        .nav-links {
          display: flex;
          gap: 2.5rem;
        }

        .nav-links a {
          color: var(--color-text-light);
          text-decoration: none;
          font-weight: 500;
          font-size: 0.95rem;
          transition: all 0.3s;
          position: relative;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .nav-links a::after {
          content: '';
          position: absolute;
          bottom: -4px;
          left: 0;
          width: 0;
          height: 2px;
          background: linear-gradient(90deg, var(--color-primary), var(--color-accent));
          transition: width 0.3s;
        }

        .nav-links a:hover {
          color: var(--color-text);
        }

        .nav-links a:hover::after {
          width: 100%;
        }

        /* Hero Section - PERFECTLY CENTERED */
        .hero {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 8rem 3rem 4rem;
          position: relative;
          overflow: hidden;
        }

        .hero::before {
          content: '';
          position: absolute;
          top: -50%;
          right: -20%;
          width: 600px;
          height: 600px;
          background: radial-gradient(circle, rgba(99, 102, 241, 0.1) 0%, transparent 70%);
          animation: float 20s ease-in-out infinite;
          filter: blur(40px);
        }

        @keyframes float {
          0%, 100% { transform: translate(0, 0); }
          50% { transform: translate(30px, -30px); }
        }

        .hero-content {
          width: 100%;
          max-width: 1400px;
          margin: 0 auto;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .hero-profile-container {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 5rem;
          width: 100%;
          animation: fadeInUp 1s ease;
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .profile-pic-wrapper {
          position: relative;
          flex-shrink: 0;
          width: 300px;
          height: 300px;
        }

        .profile-pic {
          width: 100%;
          height: 100%;
          border-radius: 50%;
          object-fit: cover;
          border: 4px solid var(--color-primary);
          box-shadow: var(--shadow-xl), 0 0 40px rgba(99, 102, 241, 0.3);
          position: relative;
          z-index: 2;
          transition: all 0.5s;
          animation: floatProfile 6s ease-in-out infinite;
        }

        @keyframes floatProfile {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }

        .profile-pic:hover {
          transform: scale(1.05);
          border-color: var(--color-accent);
          box-shadow: var(--shadow-xl), 0 0 60px rgba(6, 182, 212, 0.4);
        }

        .profile-pic-glow {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 340px;
          height: 340px;
          background: radial-gradient(circle, rgba(99, 102, 241, 0.2) 0%, transparent 70%);
          border-radius: 50%;
          z-index: 1;
          animation: pulse 3s ease-in-out infinite;
        }

        @keyframes pulse {
          0%, 100% {
            opacity: 0.5;
            transform: translate(-50%, -50%) scale(1);
          }
          50% {
            opacity: 0.8;
            transform: translate(-50%, -50%) scale(1.05);
          }
        }

        .hero-text-content {
          flex: 1;
          max-width: 700px;
        }

        .hero-badge {
          display: inline-flex;
          padding: 0.5rem 1.5rem;
          background: rgba(99, 102, 241, 0.1);
          border: 1px solid rgba(99, 102, 241, 0.3);
          border-radius: 50px;
          margin-bottom: 1.5rem;
          backdrop-filter: blur(8px);
          animation: fadeInUp 1s ease 0.2s backwards;
        }

        .hero-badge span {
          font-size: 0.875rem;
          font-weight: 600;
          background: linear-gradient(90deg, var(--color-primary), var(--color-accent));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        .hero-title {
          font-size: 3.75rem;
          font-weight: 800;
          background: linear-gradient(135deg, var(--color-text) 0%, var(--color-text-light) 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          margin-bottom: 1rem;
          line-height: 1.1;
          animation: fadeInUp 1s ease 0.4s backwards;
        }

        .hero-subtitle {
          font-size: 1.5rem;
          color: var(--color-primary);
          margin-bottom: 1.5rem;
          font-weight: 500;
          font-style: italic;
          animation: fadeInUp 1s ease 0.6s backwards;
        }

        .hero-description {
          font-size: 1.125rem;
          color: var(--color-text-light);
          margin-bottom: 2.5rem;
          line-height: 1.8;
          animation: fadeInUp 1s ease 0.8s backwards;
        }

        .hero-cta {
          display: flex;
          gap: 1rem;
          margin-bottom: 2rem;
          animation: fadeInUp 1s ease 1s backwards;
        }

        .btn {
          padding: 0.875rem 2rem;
          border-radius: 8px;
          font-weight: 600;
          text-decoration: none;
          transition: all 0.3s;
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 1rem;
          border: none;
          cursor: pointer;
        }

        .btn-primary {
          background: linear-gradient(135deg, var(--color-primary), var(--color-secondary));
          color: white;
          box-shadow: var(--shadow-primary);
          position: relative;
          overflow: hidden;
        }

        .btn-primary::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
          transition: left 0.6s;
        }

        .btn-primary:hover::before {
          left: 100%;
        }

        .btn-primary:hover {
          transform: translateY(-2px);
          box-shadow: var(--shadow-lg);
        }

        .btn-secondary {
          background: transparent;
          color: var(--color-text);
          border: 2px solid var(--color-border);
        }

        .btn-secondary:hover {
          background: var(--color-surface-light);
          border-color: var(--color-primary);
          transform: translateY(-2px);
        }

        .hero-social {
          display: flex;
          gap: 1rem;
          animation: fadeInUp 1s ease 1.2s backwards;
        }

        .social-link {
          width: 44px;
          height: 44px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          background: var(--color-surface);
          color: var(--color-text);
          transition: all 0.3s;
          box-shadow: var(--shadow-sm);
          border: 1px solid var(--color-border);
        }

        .social-link:hover {
          background: var(--color-primary);
          color: white;
          transform: translateY(-3px) scale(1.1);
          box-shadow: var(--shadow-md);
        }

        .hero-scroll {
          position: absolute;
          bottom: 2rem;
          left: 50%;
          transform: translateX(-50%);
          animation: bounce 2s ease-in-out infinite;
        }

        @keyframes bounce {
          0%, 100% { transform: translate(-50%, 0); }
          50% { transform: translate(-50%, 10px); }
        }

        .scroll-icon {
          color: var(--color-primary);
          opacity: 0.8;
        }

        /* Section Styles - PERFECTLY CENTERED */
        section {
          padding: 6rem 3rem;
        }

        .section-container {
          max-width: 1400px;
          margin: 0 auto;
        }

        .section-header {
          text-align: center;
          margin-bottom: 4rem;
        }

        .section-label {
          display: inline-block;
          font-size: 0.875rem;
          font-weight: 600;
          background: linear-gradient(90deg, var(--color-accent), var(--color-accent-alt));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          text-transform: uppercase;
          letter-spacing: 2px;
          margin-bottom: 0.5rem;
        }

        .section-title {
          font-size: 3rem;
          font-weight: 700;
          color: var(--color-text);
          position: relative;
          display: inline-block;
        }

        .section-title::after {
          content: '';
          position: absolute;
          bottom: -10px;
          left: 50%;
          transform: translateX(-50%);
          width: 60px;
          height: 3px;
          background: linear-gradient(90deg, var(--color-primary), var(--color-accent));
        }

        /* About Section */
        .about {
          background: var(--color-surface);
        }

        .about-content {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4rem;
          align-items: start;
        }

        .about-text p {
          margin-bottom: 1.5rem;
          color: var(--color-text-light);
          font-size: 1.125rem;
          line-height: 1.8;
        }

        .about-stats {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2rem;
          margin-top: 3rem;
        }

        .stat {
          text-align: center;
          padding: 1.5rem;
          background: var(--color-surface-light);
          border-radius: 12px;
          border: 1px solid var(--color-border);
          transition: all 0.3s;
        }

        .stat:hover {
          transform: translateY(-5px);
          border-color: var(--color-primary);
          box-shadow: var(--shadow-md);
        }

        .stat-number {
          font-family: var(--font-mono);
          font-size: 2.5rem;
          font-weight: 700;
          background: linear-gradient(135deg, var(--color-primary), var(--color-accent));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          margin-bottom: 0.5rem;
        }

        .stat-label {
          font-size: 0.875rem;
          color: var(--color-text-lighter);
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        .education-card {
          display: flex;
          gap: 1.5rem;
          padding: 2rem;
          background: var(--color-surface-light);
          border-radius: 12px;
          border: 1px solid var(--color-border);
          margin-bottom: 1.5rem;
          transition: all 0.3s;
          position: relative;
        }

        .education-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 4px;
          height: 100%;
          background: linear-gradient(180deg, var(--color-accent), var(--color-accent-alt));
        }

        .education-card:hover {
          box-shadow: var(--shadow-lg);
          transform: translateX(10px);
          border-color: var(--color-primary);
        }

        .edu-icon {
          width: 48px;
          height: 48px;
          color: var(--color-accent);
          flex-shrink: 0;
        }

        .edu-content h3 {
          font-size: 1.25rem;
          color: var(--color-text);
          margin-bottom: 0.5rem;
        }

        .edu-place {
          color: var(--color-text-light);
        }

        .edu-year {
          font-size: 0.875rem;
          color: var(--color-text-lighter);
          margin-bottom: 0.5rem;
        }

        .edu-gpa {
          font-weight: 600;
          color: var(--color-accent);
          font-family: var(--font-mono);
        }

        /* Projects Section */
        .projects {
          background: var(--color-bg);
        }

        .projects-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
          gap: 2rem;
        }

        .project-card {
          background: var(--color-surface);
          border-radius: 16px;
          padding: 2.5rem;
          border: 1px solid var(--color-border);
          transition: all 0.3s;
          position: relative;
        }

        .project-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 4px;
          background: linear-gradient(90deg, var(--color-primary), var(--color-secondary));
          transform: scaleX(0);
          transition: transform 0.3s;
        }

        .project-card:hover::before {
          transform: scaleX(1);
        }

        .project-card:hover {
          transform: translateY(-10px);
          box-shadow: var(--shadow-xl);
          border-color: var(--color-primary);
        }

        .project-icon {
          font-size: 3rem;
          margin-bottom: 1.5rem;
        }

        .project-title {
          font-size: 1.5rem;
          color: var(--color-text);
          margin-bottom: 0.5rem;
        }

        .project-subtitle {
          font-size: 0.875rem;
          color: var(--color-accent);
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 1px;
          margin-bottom: 1rem;
        }

        .project-description {
          color: var(--color-text-light);
          margin-bottom: 1.5rem;
          line-height: 1.6;
        }

        .project-tech {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
        }

        .tech-tag {
          padding: 0.375rem 0.875rem;
          background: var(--color-surface-light);
          border-radius: 20px;
          font-size: 0.75rem;
          font-weight: 600;
          color: var(--color-accent);
          border: 1px solid var(--color-border-light);
          font-family: var(--font-mono);
          transition: all 0.3s;
        }

        .tech-tag:hover {
          background: var(--color-primary);
          color: white;
          border-color: var(--color-primary);
        }

        /* Skills Section */
        .skills {
          background: var(--color-surface);
        }

        .skills-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 2rem;
          margin-bottom: 4rem;
        }

        .skill-category {
          background: var(--color-surface-light);
          border-radius: 12px;
          padding: 2rem;
          border: 1px solid var(--color-border);
          transition: all 0.3s;
        }

        .skill-category:hover {
          border-color: var(--color-primary);
          box-shadow: var(--shadow-lg);
          transform: translateY(-5px);
        }

        .category-header {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin-bottom: 1.5rem;
        }

        .category-icon {
          width: 32px;
          height: 32px;
          color: var(--color-primary);
        }

        .category-header h3 {
          font-size: 1.25rem;
          color: var(--color-text);
        }

        .skill-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 0.75rem;
        }

        .skill-tag {
          padding: 0.5rem 1rem;
          background: var(--color-surface);
          border-radius: 8px;
          font-size: 0.875rem;
          font-weight: 500;
          color: var(--color-text-light);
          border: 1px solid var(--color-border);
          font-family: var(--font-mono);
          transition: all 0.3s;
        }

        .skill-tag:hover {
          background: var(--color-primary);
          color: white;
          transform: translateY(-2px);
        }

        .soft-skills {
          background: var(--color-surface-light);
          border-radius: 16px;
          padding: 3rem;
          border: 1px solid var(--color-border);
        }

        .soft-skills-title {
          font-size: 1.75rem;
          color: var(--color-text);
          text-align: center;
          margin-bottom: 2rem;
        }

        .soft-skills-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 1.5rem;
        }

        .soft-skill-item {
          display: flex;
          align-items: center;
          gap: 1rem;
          font-size: 1rem;
          color: var(--color-text-light);
          padding: 0.75rem;
          border-radius: 8px;
          background: var(--color-surface);
          transition: all 0.3s;
        }

        .soft-skill-item:hover {
          transform: translateX(5px);
        }

        .soft-skill-dot {
          width: 12px;
          height: 12px;
          background: linear-gradient(135deg, var(--color-accent), var(--color-accent-alt));
          border-radius: 50%;
          flex-shrink: 0;
        }

        /* Certifications */
        .certifications {
          background: var(--color-bg);
        }

        .cert-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 2rem;
        }

        .cert-card {
          background: var(--color-surface);
          border-radius: 12px;
          padding: 2rem;
          text-align: center;
          border: 1px solid var(--color-border);
          transition: all 0.3s;
          position: relative;
        }

        .cert-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 4px;
          background: linear-gradient(90deg, var(--color-accent), var(--color-accent-alt));
        }

        .cert-card:hover {
          transform: translateY(-5px);
          box-shadow: var(--shadow-xl);
        }

        .cert-icon {
          width: 48px;
          height: 48px;
          color: var(--color-accent);
          margin: 0 auto 1rem;
        }

        .cert-name {
          font-size: 1.125rem;
          color: var(--color-text);
          margin-bottom: 0.5rem;
        }

        .cert-org {
          color: var(--color-text-light);
          font-size: 0.875rem;
        }

        .cert-year {
          font-size: 0.875rem;
          color: var(--color-accent);
          font-weight: 600;
          font-family: var(--font-mono);
        }

        /* Contact Section */
        .contact {
          background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
        }

        .contact-content {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4rem;
          align-items: center;
        }

        .contact-info {
          display: flex;
          flex-direction: column;
          gap: 2rem;
        }

        .contact-item {
          display: flex;
          gap: 1.5rem;
          padding: 1.5rem;
          background: rgba(255, 255, 255, 0.03);
          border-radius: 12px;
          border: 1px solid rgba(255, 255, 255, 0.05);
          transition: all 0.3s;
        }

        .contact-item:hover {
          background: rgba(255, 255, 255, 0.05);
          border-color: var(--color-primary);
        }

        .contact-icon {
          width: 32px;
          height: 32px;
          color: var(--color-accent);
          flex-shrink: 0;
        }

        .contact-item h4 {
          font-size: 1.125rem;
          margin-bottom: 0.5rem;
          color: var(--color-text);
        }

        .contact-item a,
        .contact-item p {
          color: var(--color-text-light);
          text-decoration: none;
          transition: color 0.3s;
        }

        .contact-item a:hover {
          color: var(--color-accent);
        }

        .contact-cta {
          background: rgba(255, 255, 255, 0.05);
          backdrop-filter: blur(10px);
          border-radius: 16px;
          padding: 3rem;
          border: 1px solid rgba(255, 255, 255, 0.1);
        }

        .contact-message {
          font-size: 1.125rem;
          color: var(--color-text-light);
          margin-bottom: 2rem;
          line-height: 1.8;
        }

        /* Footer */
        .footer {
          background: #0a0a0f;
          color: var(--color-text-light);
          padding: 2rem;
          border-top: 1px solid var(--color-border);
        }

        .footer-content {
          max-width: 1400px;
          margin: 0 auto;
          padding: 0 3rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .footer-links {
          display: flex;
          gap: 1rem;
        }

        .footer-links a {
          width: 40px;
          height: 40px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          background: var(--color-surface);
          color: var(--color-text);
          border: 1px solid var(--color-border);
          transition: all 0.3s;
        }

        .footer-links a:hover {
          background: var(--color-primary);
          transform: translateY(-3px);
        }

        /* Responsive */
        @media (max-width: 1200px) {
          .hero-profile-container {
            gap: 3rem;
          }
          
          .profile-pic-wrapper {
            width: 250px;
            height: 250px;
          }
        }

        @media (max-width: 1024px) {
          .hero-profile-container {
            flex-direction: column;
            text-align: center;
          }
          
          .hero-text-content {
            text-align: center;
          }
          
          .hero-cta {
            justify-content: center;
          }
          
          .hero-social {
            justify-content: center;
          }
        }

        @media (max-width: 768px) {
          .nav-links {
            display: none;
          }

          .hero-title {
            font-size: 2.5rem;
          }

          .section-title {
            font-size: 2rem;
          }

          .about-content,
          .contact-content {
            grid-template-columns: 1fr;
          }

          .about-stats {
            grid-template-columns: 1fr;
          }

          .hero-cta {
            flex-direction: column;
            width: 100%;
          }

          .footer-content {
            flex-direction: column;
            gap: 1rem;
          }
        }

        html {
          scroll-behavior: smooth;
          scroll-padding-top: 80px;
        }

        ::-webkit-scrollbar {
          width: 10px;
        }

        ::-webkit-scrollbar-track {
          background: var(--color-bg);
        }

        ::-webkit-scrollbar-thumb {
          background: linear-gradient(180deg, var(--color-primary), var(--color-secondary));
          border-radius: 5px;
        }
      `}</style>
    </div>
  );
};

export default Portfolio;
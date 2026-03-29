import React, { useState, useEffect } from 'react';
import {
  Menu, X, Download, ArrowRight,
  Code, Database, Server, Smartphone, Monitor, Cpu, Terminal,
  Mail, Phone, ExternalLink, Award
} from 'lucide-react';
import emailjs from '@emailjs/browser';
import './index.css';

function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState('All');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    const form = e.target;

    // Replace these with your actual EmailJS IDs from your dashboard
    const SERVICE_ID = 'service_bpicorm';
    const TEMPLATE_ID = 'template_skgpkbh';
    const PUBLIC_KEY = 'SRGyl-vPki7MiFL6v';

    try {
      await emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, form, PUBLIC_KEY);
      alert('Mail sent successfully through EmailJS!');
      form.reset();
    } catch (error) {
      alert('Oops! EmailJS failed: ' + (error.text || 'Unknown error'));
    } finally {
      setIsSubmitting(false);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => setMobileMenuOpen(!mobileMenuOpen);

  const projects = [
    {
      title: 'RideAhead',
      desc: 'A web application for pre-booking bike rides, allowing users to schedule rides and connect directly with riders.',
      tags: ['HTML', 'CSS', 'JavaScript'],
      category: 'Web App',
      image: '/rideahead.png',
      link: 'https://github.com/srujan66b4/ride_Ahead.git'
    },
    {
      title: 'Home Automation',
      desc: 'Control electrical home appliances remotely via smartphone using IoT technologies.',
      tags: ['IoT', 'Embedded Systems'],
      category: 'IoT',
      image: '/home_automation.png',
      link: 'https://github.com/srujan66b4/home-automation.git'
    },
    {
      title: 'AXEL – AI Personal Assistant',
      desc: 'A web-based AI virtual assistant with natural language understanding and task automation capabilities.',
      tags: ['Python', 'AI/ML', 'Claude API'],
      category: 'AI/ML',
      image: '/ai_assistant.png',
      link: 'https://github.com/srujan66b4/AI-virtual-assistent.git'
    },
    {
      title: 'Road Accident Severity & Hospital System',
      desc: 'A deep learning-based system that predicts road accident severity and recommends nearby hospitals.',
      tags: ['Python', 'ML', 'CNN'],
      category: 'AI/ML',
      image: '/road_accident.png',
      link: 'https://github.com/srujan66b4/mini-project.git'
    }
  ];

  const filteredProjects = activeFilter === 'All' ? projects : projects.filter(p => p.category === activeFilter);


  const skills = [
    { title: 'Frontend', tags: ['React', 'Next.js', 'Tailwind CSS', 'JavaScript (ES6+)', 'HTML5/CSS3'] },
    { title: 'Backend & Languages', tags: ['Node.js', 'Express', 'Python', 'Java', 'C++'] },
    { title: 'AI & ML', tags: ['TensorFlow', 'Scikit-learn', 'NLP', 'Computer Vision', 'LangChain'] },
    { title: 'Database & Tools', tags: ['MySQL', 'MongoDB', 'PostgreSQL', 'Postman', 'Git & GitHub'] },
    { title: 'Cloud & Systems', tags: ['SAP ABAP Cloud', 'AWS (Basics)', 'Docker', 'Linux', 'OS & Networking'] },
    { title: 'Domains', tags: ['IoT', 'Embedded Systems', 'Digital Electronics', 'Edge AI'] },
  ];

  return (
    <div className="portfolio">
      <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
        <div className="logo">Srujan Reddy</div>
        <ul className={`nav-links ${mobileMenuOpen ? 'active' : ''}`}>
          <li><a href="#home" className="nav-link" onClick={toggleMenu}>Home</a></li>
          <li><a href="#about" className="nav-link" onClick={toggleMenu}>About</a></li>
          <li><a href="#skills" className="nav-link" onClick={toggleMenu}>Skills</a></li>
          <li><a href="#projects" className="nav-link" onClick={toggleMenu}>Projects</a></li>
        </ul>
        <button className="hamburger" onClick={toggleMenu}>
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </nav>

      {/* Enhanced Modern Hero Section */}
      <section id="home" className="hero">
        <div className="hero-background">
          <div className="hero-glow shape-1"></div>
          <div className="hero-glow shape-2"></div>
        </div>

        <div className="hero-container">
          <div className="hero-content animate-up">
            <div className="hero-badge delay-1">
              <span className="badge-dot"></span> Available for new opportunities
            </div>

            <h1 className="delay-2">
              Building Modern Solutions through <br />
              <span className="gradient-text">Code & Innovation</span>
            </h1>

            <div className="hero-subtitle delay-2">
              I am a <span className="text-purple">B.Tech AI & ML Student</span>
            </div>

            <p className="delay-3 hero-description" style={{ marginTop: '1rem' }}>
              Passionate BTech student specializing in AI & ML, Web Development, IoT, and Cloud technologies — turning ideas into real, working solutions.
            </p>

            <div className="hero-btns delay-3">
              <a href="#projects" className="btn btn-primary with-glow">View My Work <ArrowRight className="ml-2" size={18} style={{ marginLeft: '8px' }} /></a>
              <a href="/Srujan_Reddy_Resume.pdf" download="Srujan_Reddy_Resume.pdf" className="btn btn-outline"><Download className="mr-2" size={18} style={{ marginRight: '8px' }} /> Download Resume</a>
            </div>
          </div>

          <div className="hero-visual delay-3 animate-up">
            <div className="visual-wrapper">
              <div className="profile-circle">
                <img src="/srujan_photo.jpg" alt="Srujan Reddy" className="profile-img-new" />
              </div>

              <div className="glass-card stat-card float-anim-1">
                <div className="stat-val">4+</div>
                <div className="stat-txt">Projects Built</div>
              </div>

              <div className="glass-card tech-card float-anim-2">
                <Cpu className="text-purple" size={24} />
                <div className="stat-txt">AI & ML</div>
              </div>

              <div className="glass-card cert-card float-anim-3">
                <Award style={{ color: 'var(--accent-yellow)' }} size={24} />
                <div className="stat-txt">SAP Certified</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about">
        <h2 className="section-title"><i>About</i> Me</h2>
        <div className="about-content" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '3rem', alignItems: 'start', maxWidth: '1000px', margin: '0 auto' }}>

          <div className="about-text" style={{ textAlign: 'left' }}>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--text-color)' }}>Who I Am</h3>
            <p style={{ lineHeight: '1.8', marginBottom: '1.5rem', color: 'var(--text-light)' }}>
              I&apos;m Srujan Reddy, a BTech student in AI & ML at CMR Institute of Technology, Hyderabad.
              I&apos;m deeply passionate about building things that actually work — from smart IoT systems bridging the physical and digital worlds,
              to intelligent web applications that solve real problems. I thrive on learning across domains and turning complex ideas into impactful, user-centric solutions.
            </p>
            <div className="about-cards" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div className="info-card" style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem', background: 'var(--white)', borderRadius: '12px', boxShadow: 'var(--card-shadow)', border: '1px solid rgba(0,0,0,0.03)' }}>
                <div className="card-icon" style={{ fontSize: '1.5rem', width: '45px', height: '45px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg-color)', borderRadius: '10px' }}>🎓</div>
                <div className="card-details">
                  <h4 style={{ margin: '0 0 0.2rem 0', fontSize: '1.05rem', fontFamily: 'Poppins, sans-serif' }}>B.Tech – AI & ML</h4>
                  <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-light)' }}>CMRIT Hyderabad | 2023–2027 | CGPA: 8.23</p>
                </div>
              </div>
              <div className="info-card" style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem', background: 'var(--white)', borderRadius: '12px', boxShadow: 'var(--card-shadow)', border: '1px solid rgba(0,0,0,0.03)' }}>
                <div className="card-icon" style={{ fontSize: '1.5rem', width: '45px', height: '45px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg-color)', borderRadius: '10px' }}>🏆</div>
                <div className="card-details">
                  <h4 style={{ margin: '0 0 0.2rem 0', fontSize: '1.05rem', fontFamily: 'Poppins, sans-serif' }}>SAP Certified Associate</h4>
                  <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-light)' }}>Back-End Developer (ABAP Cloud)</p>
                </div>
              </div>
            </div>
          </div>

          <div className="about-highlights" style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem', color: 'var(--text-color)' }}>What Fuels Me</h3>

            <div className="highlight-box" style={{ padding: '1.2rem', background: 'linear-gradient(135deg, rgba(108,78,246,0.03), rgba(245,200,66,0.05))', borderRadius: '16px', border: '1px solid rgba(108,78,246,0.1)', transition: 'transform 0.3s ease' }} onMouseOver={(e) => e.currentTarget.style.transform = 'translateX(5px)'} onMouseOut={(e) => e.currentTarget.style.transform = 'translateX(0)'}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginBottom: '0.5rem' }}>
                <Terminal size={20} className="text-purple" />
                <h4 style={{ fontSize: '1.05rem', margin: 0, fontFamily: 'Poppins, sans-serif' }}>Continuous Learning</h4>
              </div>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-light)', margin: 0, lineHeight: '1.6' }}>Tech evolves quickly. I spend my free time exploring new frameworks, playing with AI APIs, and participating in hackathons.</p>
            </div>

            <div className="highlight-box" style={{ padding: '1.2rem', background: 'linear-gradient(135deg, rgba(108,78,246,0.03), rgba(245,200,66,0.05))', borderRadius: '16px', border: '1px solid rgba(108,78,246,0.1)', transition: 'transform 0.3s ease' }} onMouseOver={(e) => e.currentTarget.style.transform = 'translateX(5px)'} onMouseOut={(e) => e.currentTarget.style.transform = 'translateX(0)'}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginBottom: '0.5rem' }}>
                <Cpu size={20} className="text-purple" />
                <h4 style={{ fontSize: '1.05rem', margin: 0, fontFamily: 'Poppins, sans-serif' }}>Cross-Domain Integration</h4>
              </div>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-light)', margin: 0, lineHeight: '1.6' }}>I don&apos;t just stick to software. Blending IoT sensors with cloud analytics and Web UI represents the true potential of modern engineering.</p>
            </div>

            <div className="highlight-box" style={{ padding: '1.2rem', background: 'linear-gradient(135deg, rgba(108,78,246,0.03), rgba(245,200,66,0.05))', borderRadius: '16px', border: '1px solid rgba(108,78,246,0.1)', transition: 'transform 0.3s ease' }} onMouseOver={(e) => e.currentTarget.style.transform = 'translateX(5px)'} onMouseOut={(e) => e.currentTarget.style.transform = 'translateX(0)'}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginBottom: '0.5rem' }}>
                <Code size={20} className="text-purple" />
                <h4 style={{ fontSize: '1.05rem', margin: 0, fontFamily: 'Poppins, sans-serif' }}>Clean & Scalable Code</h4>
              </div>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-light)', margin: 0, lineHeight: '1.6' }}>Whether it&apos;s a React frontend or an ABAP backend, I believe in writing code that is not just functional, but highly readable and maintainable.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="skills">
        <h2 className="section-title">My Skills & <i>Expertise</i></h2>
        <div className="skills-grid">
          {skills.map((skill, index) => (
            <div className="skill-category" key={index}>
              <h3>{skill.title}</h3>
              <div className="skill-tags">
                {skill.tags.map((tag, tIndex) => (
                  <span className="tag" key={tIndex}>{tag}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="projects">
        <h2 className="section-title">My Recent <i>Work</i></h2>
        <div className="project-filters">
          {['All', 'Web App', 'IoT', 'AI/ML'].map(filter => (
            <button
              key={filter}
              className={`filter-btn ${activeFilter === filter ? 'active' : ''}`}
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>
        <div className="projects-grid">
          {filteredProjects.map((project, index) => (
            <div className="project-card" key={index}>
              <div className="project-img">
                <img src={project.image} alt={project.title} />
              </div>
              <div className="project-content">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-desc">{project.desc}</p>
                <div className="project-footer">
                  <span className="project-tech">{project.tags.join(' • ')}</span>
                  <a href={project.link || "#"} target="_blank" rel="noopener noreferrer" className="project-link"><ArrowRight size={20} /></a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>


      {/* Contact Section */}
      <section id="contact" className="contact-section">
        <h2 className="section-title">Let&apos;s Work <i>Together</i></h2>
        <p style={{ textAlign: 'center', marginBottom: '3rem', color: 'var(--text-light)' }}>Feel free to reach out for collaborations, projects, or just a tech chat!</p>

        <div className="contact-container">
          <div className="contact-info">
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>Get in Touch</h3>
            <p>I am always open to discussing new projects, creative ideas or opportunities to be part of your visions.</p>

            <div className="contact-methods">
              <div className="contact-method">
                <div className="contact-icon"><Mail size={24} /></div>
                <div>
                  <h4>Email Me</h4>
                  <p>srujanakhil9@gmail.com</p>
                </div>
              </div>
              <div className="contact-method">
                <div className="contact-icon"><Phone size={24} /></div>
                <div>
                  <h4>Call Me</h4>
                  <p>+91 6304586401</p>
                </div>
              </div>
            </div>
          </div>
          <form className="contact-form" onSubmit={handleFormSubmit}>
            <div className="form-group">
              <input type="text" name="from_name" placeholder="Your Name" required disabled={isSubmitting} />
            </div>
            <div className="form-group">
              <input type="email" name="from_email" placeholder="Your Email" required disabled={isSubmitting} />
            </div>
            <div className="form-group">
              <textarea name="message" placeholder="Your Message" required disabled={isSubmitting}></textarea>
            </div>
            <button type="submit" className="btn btn-primary" style={{ alignSelf: 'flex-start' }} disabled={isSubmitting}>
              {isSubmitting ? 'Sending...' : 'Send Message'} {!isSubmitting && <ArrowRight className="ml-2" size={18} style={{ marginLeft: '8px' }} />}
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer>
        <div className="footer-content">
          <h2>Srujan Reddy</h2>
          <p>Building the Future, One Line at a Time</p>

          <div className="footer-socials">
            <a href="https://github.com/srujan66b4" target="_blank" rel="noopener noreferrer" className="social-icon">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.2c3-.3 6-1.5 6-6.5a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 5 3 6.2 6 6.5a4.8 4.8 0 0 0-1 3.2v4" /><path d="M9 18c-4.5 1.6-5-2.5-5.1-2.7" /></svg>
            </a>
            <a href="#" className="social-icon">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect width="4" height="12" x="2" y="9" /><circle cx="4" cy="4" r="2" /></svg>
            </a>
            <a href="mailto:srujanakhil9@gmail.com" className="social-icon"><Mail size={20} /></a>
          </div>
        </div>
        <div className="footer-bottom">
          <p>Copyright © 2025 Srujan Reddy. All Rights Reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;

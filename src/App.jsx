import React, { useState, useEffect, useRef } from 'react';
import { Database, BarChart3, Code2, Mail, Phone, MapPin, ChevronDown, GraduationCap, Award, Menu, X, ExternalLink } from 'lucide-react';

const GHIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
  </svg>
);
const LIIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
);

// ── Scroll reveal hook ──
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal');
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('on'); io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    els.forEach(el => io.observe(el));
    return () => io.disconnect();
  }, []);
}

// ── Typewriter hook ──
function useTypewriter(words, speed = 80, pause = 1800) {
  const [text, setText] = useState('');
  const [wi, setWi] = useState(0);
  const [deleting, setDeleting] = useState(false);
  useEffect(() => {
    const word = words[wi];
    const timer = setTimeout(() => {
      if (!deleting) {
        setText(word.slice(0, text.length + 1));
        if (text.length + 1 === word.length) setTimeout(() => setDeleting(true), pause);
      } else {
        setText(word.slice(0, text.length - 1));
        if (text.length - 1 === 0) { setDeleting(false); setWi((wi + 1) % words.length); }
      }
    }, deleting ? speed / 2 : speed);
    return () => clearTimeout(timer);
  }, [text, deleting, wi, words, speed, pause]);
  return text;
}

const SKILLS = ['Python','Power BI','SQL','Excel','Pandas','React.js','MongoDB','Node.js','JavaScript','Java','Figma','MySQL','Git','Data Analysis','REST APIs','HTML/CSS'];
const mqItems = [...SKILLS, ...SKILLS];

const CERTS = ['Power BI Fundamentals','Data Analytics Fundamentals','SQL Fundamentals','Python for Data Analysis','Excel for Business Analytics'];
const SOFTSKILLS = ['Analytical Thinking','Problem Solving','Communication','Team Collaboration','Attention to Detail','Time Management','Critical Thinking'];
const EDUS = [
  { deg: 'BSc (Hons) Computer Science (Software Engineering)', school: 'Kingston University London', status: 'Top-Up | Ongoing' },
  { deg: 'HND in Software Engineering', school: 'Pearson BTEC | ESOFT Metro Campus', status: 'Completed' },
  { deg: 'Diploma in Information Technology', school: 'ESOFT Metro Campus', status: 'Completed' },
];
const PROJECTS = [
  { title:'Sales Analytics Dashboard', tech:'Power BI · Excel', pts:['Interactive dashboard with KPI metrics and visual sales reports','Identified revenue growth opportunities through data-driven insights'] },
  { title:'Customer Data Analysis', tech:'Python · Pandas', pts:['Data cleaning and preprocessing on customer behaviour datasets','Conducted EDA and generated actionable business insights'] },
  { title:'Hotel Management System', tech:'MERN Stack · MongoDB', pts:['Full-stack platform with booking and reporting functionalities','Efficient customer and reservation database design'] },
  { title:'Inventory Management System', tech:'React · Node.js · MongoDB', pts:['Inventory tracking dashboards for real-time stock monitoring','Automated reporting improved management efficiency'] },
];

export default function App() {
  const [open, setOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const typed = useTypewriter(['Data Analyst','BI Developer','Full-Stack Dev','Problem Solver']);
  useReveal();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Background */}
      <div className="orb orb1" /><div className="orb orb2" /><div className="orb orb3" />
      <div className="grid-bg" />

      {/* Nav */}
      <div className={`nav-wrap ${isScrolled ? 'scrolled' : ''}`}>
        <nav className={`nav ${open ? 'nav-open' : ''}`}>
          <a href="#" className="logo grad-text">M.F.M Mukshith</a>
          
          <ul className={`nav-links${open?' open':''}`}>
            {['about','skills','experience','projects','education','contact'].map((s, i)=>(
              <li key={s} style={{'--i': i}}>
                <a href={`#${s}`} onClick={()=>{setOpen(false); document.body.style.overflow = 'auto';}}>
                  {s.charAt(0).toUpperCase()+s.slice(1)}
                </a>
              </li>
            ))}
          </ul>

          <div className="nav-actions">
            <a href="#contact" className="btn btn-p nav-cta" style={{padding:'0.5rem 1.25rem', fontSize:'0.85rem'}}>Let's Talk</a>
            <button 
              className="burger" 
              onClick={()=>{
                setOpen(!open);
                document.body.style.overflow = !open ? 'hidden' : 'auto';
              }} 
              aria-label="menu"
            >
              {open ? <X size={24}/> : <Menu size={24}/>}
            </button>
          </div>
        </nav>
      </div>
      
      {/* Mobile Menu Overlay */}
      <div 
        className={`nav-overlay ${open ? 'open' : ''}`} 
        onClick={()=>{setOpen(false); document.body.style.overflow = 'auto';}} 
      />

      <div className="wrap">
        {/* ── HERO ── */}
        <section id="home" className="hero">
          <div className="container hero-grid">

            {/* LEFT – Text content */}
            <div className="hero-left">
              <div className="badge" style={{animationDelay:'0s'}}>
                <span className="dot-live"/>&nbsp;Available for opportunities
              </div>

              <p className="hero-location">📍 Sri Lanka&nbsp;&nbsp;|&nbsp;&nbsp;BSc Computer Science</p>

              <h1 className="hero-title">
                Hi, I'm{' '}<br/>
                <span className="grad-text">M.F.M Mukshith</span>
              </h1>

              <div className="hero-role">
                <span className="role-prefix">I'm a&nbsp;</span>
                <span className="role-typed">{typed}<span className="cursor"/></span>
              </div>

              <p className="hero-desc">
                Motivated analyst passionate about transforming raw data into actionable
                insights and building scalable web solutions. Seeking roles in Data Analytics,
                Business Intelligence, and Full-Stack Development.
              </p>

              <div className="hero-btns">
                <a href="#projects" className="btn btn-p">🚀 View My Work</a>
                <a href="https://drive.google.com/file/d/1Qnv29g1m3bl70w3hL7p-sR5ammzJ5hTN/view?usp=sharing" target="_blank" rel="noreferrer" className="btn btn-s">
                  <ExternalLink size={17}/> Resume
                </a>
                <a href="#contact" className="btn btn-s"><Mail size={17}/>Contact Me</a>
                <a href="#experience" className="btn btn-s">💼 Experience</a>
              </div>

              <div className="hero-socials" style={{marginTop:'2rem'}}>
                <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="s-icon" title="LinkedIn"><LIIcon/></a>
                <a href="https://github.com" target="_blank" rel="noreferrer" className="s-icon" title="GitHub"><GHIcon/></a>
                <a href="mailto:mohamedmukshidh35@gmail.com" className="s-icon" title="Email"><Mail size={18}/></a>
              </div>

              <div className="stats-row" style={{marginTop:'2.5rem'}}>
                {[['4+','Projects'],['5+','Certifications'],['7+','Skills'],['1','Internship']].map(([n,l])=>(
                  <div key={l} className="stat-card">
                    <div className="stat-num">{n}</div>
                    <div className="stat-lbl">{l}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* RIGHT – Profile card */}
            <div className="hero-right">
              <div className="profile-card">
                {/* Avatar */}
                <div className="avatar-ring">
                  <div className="avatar">
                    <span className="avatar-initials">MFM</span>
                  </div>
                </div>

                <h3 className="profile-name">M.F.M Mukshith</h3>
                <p className="profile-title">Data Analyst &amp; Developer</p>

                <div className="profile-status">
                  <span className="dot-live"/>&nbsp;Open to Work
                </div>

                {/* Mini tech stack */}
                <div className="profile-stack">
                  {['Python','Power BI','SQL','React','Excel'].map(t=>(
                    <span key={t} className="stack-pill">{t}</span>
                  ))}
                </div>

                {/* Animated code snippet */}
                <div className="code-block">
                  <div className="code-dots">
                    <span style={{background:'#ff5f57'}}/>
                    <span style={{background:'#febc2e'}}/>
                    <span style={{background:'#28c840'}}/>
                  </div>
                  <pre className="code-text">{`analyst = {
  name: "Mukshith",
  skills: ["Python","SQL",
           "Power BI"],
  goal: "data → insights"
}`}</pre>
                </div>

                {/* Contact mini */}
                <div className="profile-contacts">
                  <div className="profile-contact-item"><Mail size={13}/><span>mohamedmukshidh35@gmail.com</span></div>
                  <div className="profile-contact-item"><Phone size={13}/><span>0761617178</span></div>
                </div>
              </div>
            </div>

          </div>

          <div className="scroll-hint">
            <a href="#about"><ChevronDown size={26}/></a>
          </div>
        </section>

        {/* ── ABOUT ── */}
        <section id="about" className="section section-alt">
          <div className="container">
            <h2>About Me</h2>
            <div className="card reveal">
              <p style={{fontSize:'1.05rem',color:'var(--txt)',marginBottom:'.75rem'}}>
                Motivated and analytical aspiring Data Analyst with a strong foundation in Computer Science,
                Software Engineering, Python, SQL, Excel, Power BI, and Data Visualization.
              </p>
              <p style={{fontSize:'1.05rem',color:'var(--txt)',marginBottom:0}}>
                Passionate about transforming raw data into actionable insights and business intelligence solutions.
                Seeking entry-level Data Analyst, BI Analyst, or Data &amp; Reporting Analyst opportunities.
              </p>
            </div>
          </div>
        </section>

        {/* ── SKILLS ── */}
        <section id="skills" className="section">
          <div className="container">
            <h2>Technical Expertise</h2>
            <div className="grid-3" style={{marginBottom:'2.5rem'}}>
              {[
                { icon:<BarChart3 size={22}/>, title:'Data Analytics', desc:'Dashboards, KPIs & visual reporting', tags:['Excel','Advanced Excel','Power BI','SQL','Python','Pandas','Data Cleaning','Data Visualization','BI'] },
                { icon:<Code2 size={22}/>, title:'Programming', desc:'Functional & responsive software', tags:['Python','JavaScript','Java','React.js','HTML/CSS','Node.js','Express.js'] },
                { icon:<Database size={22}/>, title:'Databases & Tools', desc:'Data integrity & industry tools', tags:['MySQL','MongoDB','SQLite','Git/GitHub','VS Code','Figma','Power BI'] },
              ].map((c,i)=>(
                <div key={i} className={`card reveal d${i+1}`}>
                  <div className="icon-box">{c.icon}</div>
                  <h3 style={{marginBottom:'.4rem'}}>{c.title}</h3>
                  <p style={{fontSize:'.88rem'}}>{c.desc}</p>
                  <div className="tags">{c.tags.map(t=><span key={t} className="skill-tag">{t}</span>)}</div>
                </div>
              ))}
            </div>
            {/* Marquee */}
            <div className="mq-wrap">
              <div className="mq-track">
                {mqItems.map((s,i)=><div key={i} className="mq-item">⚡ {s}</div>)}
              </div>
            </div>
          </div>
        </section>

        {/* ── EXPERIENCE ── */}
        <section id="experience" className="section section-alt">
          <div className="container">
            <h2>Experience</h2>
            <div className="tl">
              <div className="tl-item reveal">
                <div className="tl-dot"/>
                <div className="card">
                  <div className="company-row">
                    <div className="company-info">
                      <a href="https://fuchsius.com" target="_blank" rel="noreferrer" className="logo-box" title="Visit Fuchsius">
                        <img src="https://fuchsius.com/logo.png" alt="Fuchsius"
                          style={{width:'100%',height:'100%',objectFit:'contain'}}
                          onError={e=>{e.currentTarget.parentElement.innerHTML='<span style="font-weight:700;font-size:1.2rem;color:#7c3aed">F</span>'}}
                        />
                      </a>
                      <div>
                        <div style={{color:'var(--blue)',fontWeight:600,marginBottom:'.2rem',fontSize:'.92rem'}}>Full-Stack Web Developer Intern</div>
                        <a href="https://fuchsius.com" target="_blank" rel="noreferrer" className="company-link">Fuchsius Pvt Ltd ↗</a>
                        <div style={{fontSize:'.78rem',color:'var(--txt2)',marginTop:'.2rem'}}>fuchsius.com · Colombo, Sri Lanka</div>
                      </div>
                    </div>
                    <span className="exp-badge">Dec 2025 – Jun 2026</span>
                  </div>
                  <ul className="bullet">
                    {['Designed responsive web interfaces using HTML, CSS, JavaScript, and React.js',
                      'Built RESTful APIs with Node.js and Express.js backed by MongoDB/MySQL',
                      'Managed databases ensuring efficiency, scalability, and data integrity',
                      'Collaborated with team to deliver end-to-end software solutions',
                      'Wrote clean, well-documented code following industry standards',
                      'Demonstrated problem-solving and leadership skills in a team environment',
                    ].map((t,i)=><li key={i}>{t}</li>)}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── PROJECTS ── */}
        <section id="projects" className="section">
          <div className="container">
            <h2>Featured Projects</h2>
            <div className="grid-2">
              {PROJECTS.map((p,i)=>(
                <div key={i} className={`card project-card reveal d${(i%2)+1}`}>
                  <h3 style={{marginBottom:'.35rem'}}>{p.title}</h3>
                  <p style={{color:'var(--blue)',fontSize:'.82rem',marginBottom:'1rem'}}>{p.tech}</p>
                  <ul className="bullet" style={{flexGrow:1}}>
                    {p.pts.map((t,j)=><li key={j}>{t}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── EDUCATION ── */}
        <section id="education" className="section section-alt">
          <div className="container">
            <div className="grid-2">
              {/* Education */}
              <div>
                <h2 style={{display:'flex',alignItems:'center',gap:'.5rem'}}><GraduationCap size={28}/>Education</h2>
                <div className="tl">
                  {EDUS.map((e,i)=>(
                    <div key={i} className={`tl-item reveal d${i+1}`}>
                      <div className="tl-dot"/>
                      <div className="card" style={{padding:'1.25rem'}}>
                        <h3 style={{fontSize:'1rem',marginBottom:'.25rem'}}>{e.deg}</h3>
                        <p style={{color:'var(--blue)',marginBottom:'.3rem',fontSize:'.88rem'}}>{e.school}</p>
                        <span style={{fontSize:'.78rem',color:'var(--txt2)'}}>{e.status}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              {/* Right column */}
              <div>
                <h2 style={{display:'flex',alignItems:'center',gap:'.5rem'}}><Award size={28}/>Certifications</h2>
                <div className="card reveal" style={{marginBottom:'1.5rem'}}>
                  {CERTS.map((c,i)=>(
                    <div key={i} className="cert-item">
                      <Award size={18} color="var(--blue)"/><span style={{fontWeight:500,fontSize:'.92rem'}}>{c}</span>
                    </div>
                  ))}
                </div>
                <div className="card reveal d2">
                  <h3 style={{marginBottom:'.75rem'}}>Languages</h3>
                  <div className="tags" style={{marginBottom:'1.25rem'}}>
                    <span className="skill-tag">🇱🇰 Tamil — Native</span>
                    <span className="skill-tag">🇬🇧 English — Intermediate</span>
                  </div>
                  <h3 style={{marginBottom:'.75rem'}}>Soft Skills</h3>
                  <div className="tags">{SOFTSKILLS.map(s=><span key={s} className="skill-tag">{s}</span>)}</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── FOOTER / CONTACT ── */}
        <footer id="contact" className="footer">
          <div className="container">
            <h2 style={{display:'block',margin:'0 auto 1.75rem',textAlign:'center'}}>Let's Connect</h2>
            <div className="contact-row">
              {[
                [<Mail size={18} color="var(--blue)"/>,'mohamedmukshidh35@gmail.com'],
                [<Phone size={18} color="var(--blue)"/>,'0761617178'],
                [<MapPin size={18} color="var(--blue)"/>,'Sri Lanka'],
              ].map(([ic,txt],i)=>(
                <div key={i} className="contact-item">{ic}<span>{txt}</span></div>
              ))}
            </div>
            <div className="footer-socials">
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="s-icon" title="LinkedIn"><LIIcon/></a>
              <a href="https://github.com" target="_blank" rel="noreferrer" className="s-icon" title="GitHub"><GHIcon/></a>
              <a href="mailto:mohamedmukshidh35@gmail.com" className="s-icon" title="Email"><Mail size={18}/></a>
            </div>
            <p style={{fontSize:'.82rem',color:'var(--txt2)',marginBottom:0}}>
              © {new Date().getFullYear()} M.F.M Mukshith · All rights reserved
            </p>
          </div>
        </footer>
      </div>
    </>
  );
}

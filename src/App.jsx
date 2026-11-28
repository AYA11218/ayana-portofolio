import { useState } from 'react';
import { ArrowDown, ArrowDownRight, ArrowRight, ArrowUpRight, Boxes, BrainCircuit, Cloud, Code2, Github, Linkedin, Mail, Menu, X } from 'lucide-react';

const projects = [
  {
    number: '01',
    name: 'SOAPSync Enterprise',
    type: 'Enterprise platform',
    description: 'A distributed inventory synchronization platform connecting enterprise systems and keeping operations in sync.',
    stack: ['React', 'Next.js', 'TypeScript', 'PostgreSQL', 'AWS'],
    url: 'https://soapsync-enterprise.vercel.app/',
    className: 'project-blue',
    icon: Boxes,
    visual: 'sync',
  },
  {
    number: '02',
    name: 'CloudOps Flow',
    type: 'Cloud & observability',
    description: 'Multi-cloud observability and incident automation, from actionable monitoring to automated remediation workflows.',
    stack: ['React', 'TypeScript', 'AWS', 'Docker', 'Monitoring APIs'],
    url: 'https://cloudops-flow.vercel.app/',
    className: 'project-violet',
    icon: Cloud,
    visual: 'cloud',
  },
  {
    number: '03',
    name: 'Finance Story',
    type: 'Analytics & reporting',
    description: 'An interactive financial reporting experience that turns complex numbers into clear, executive-level insights.',
    stack: ['React', 'Chart.js', 'TypeScript', 'Financial Analytics'],
    url: 'https://financial-report-system-mu.vercel.app/',
    className: 'project-cyan',
    icon: ArrowDownRight,
    visual: 'chart',
  },
  {
    number: '04',
    name: 'Eve Slack Agent',
    type: 'AI & automation',
    description: 'An AI-powered Slack assistant that streamlines team workflows, communication, and everyday productivity.',
    stack: ['OpenAI', 'Slack API', 'Node.js', 'Vercel', 'React'],
    url: 'https://eve-slack-agent-liart-nu.vercel.app/',
    className: 'project-pink',
    icon: BrainCircuit,
    visual: 'agent',
  },
];

const skillGroups = [
  { title: 'Frontend', icon: Code2, skills: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'JavaScript', 'HTML5 / CSS3'] },
  { title: 'Backend', icon: Boxes, skills: ['Node.js', 'Express.js', 'REST APIs', 'GraphQL'] },
  { title: 'Cloud & DevOps', icon: Cloud, skills: ['AWS', 'Aurora PostgreSQL', 'Vercel', 'Docker', 'CI / CD', 'Cloud Architecture'] },
  { title: 'AI & Automation', icon: BrainCircuit, skills: ['OpenAI APIs', 'Copilot Integrations', 'Workflow Automation', 'Agent Systems', 'Slack Bots'] },
];

const experience = [
  { label: 'Focus', value: 'Full-stack product engineering' },
  { label: 'Specialty', value: 'Cloud-native AI workflows' },
  { label: 'Approach', value: 'Practical, scalable, human-first' },
];

function Logo({ small = false }) {
  return <a className={`brand ${small ? 'brand-small' : ''}`} href="#home" aria-label="Ayana Tamene home"><span className="brand-mark">AT</span><span className="brand-name">ayana<span>.</span></span></a>;
}

function Nav() {
  const [open, setOpen] = useState(false);
  const items = [['About', '#about'], ['Projects', '#projects'], ['Tech stack', '#stack'], ['Contact', '#contact']];
  return (
    <header className="site-header">
      <div className="nav-wrap"><Logo />
        <button className="menu-toggle" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>{open ? <X size={21} /> : <Menu size={21} />}</button>
        <nav className={open ? 'nav-links nav-open' : 'nav-links'} aria-label="Main navigation">
          {items.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}
          <a className="nav-contact" href="#contact" onClick={() => setOpen(false)}>Let’s talk <ArrowUpRight size={14} /></a>
        </nav>
      </div>
    </header>
  );
}

function ProjectCard({ project }) {
  const Icon = project.icon;
  return (
    <article className={`project-card glass-card ${project.className}`}>
      <div className={`project-art art-${project.visual}`} aria-hidden="true">
        <div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" />
        <div className="art-window"><div className="window-top"><i /><i /><i /><span>{project.type.toLowerCase()}</span></div>
          <div className="window-content"><div className="window-icon"><Icon size={20} /></div><div className="window-lines"><b /><b /><b /></div>
            {project.visual === 'chart' && <div className="mini-bars"><i /><i /><i /><i /><i /><i /><i /></div>}
            {project.visual === 'sync' && <div className="sync-dots"><span>ERP</span><ArrowRight size={15} /><span>SYNC</span><ArrowRight size={15} /><span>INV</span></div>}
            {project.visual === 'cloud' && <div className="cloud-pulse"><i /><i /><i /><i /></div>}
            {project.visual === 'agent' && <div className="chat-bubble">Workflow complete <span>✓</span></div>}
          </div>
        </div>
        <span className="art-glow" />
      </div>
      <div className="project-meta"><span className="eyebrow">PROJECT {project.number} <span className="meta-dot">/</span> {project.type}</span><a className="project-link" href={project.url} target="_blank" rel="noreferrer" aria-label={`Visit ${project.name}`}><ArrowUpRight size={19} /></a></div>
      <h3>{project.name}</h3><p className="project-description">{project.description}</p>
      <div className="tag-list">{project.stack.map((item) => <span className="tag" key={item}>{item}</span>)}</div>
    </article>
  );
}

function App() {
  return <>
    <Nav />
    <main>
      <section className="hero section-shell" id="home">
        <div className="hero-grid" aria-hidden="true" /><div className="hero-glow glow-a" /><div className="hero-glow glow-b" />
        <div className="hero-content">
          <div className="availability"><span className="pulse-dot" /> Building what’s next</div>
          <p className="hero-kicker">HELLO, I’M AYANA TAMENE</p>
          <h1>Ideas into<br /><span className="gradient-text">intelligent</span> impact<span className="period">.</span></h1>
          <p className="hero-role">Full Stack Developer <span>·</span> Cloud Solutions Architect <span>·</span> AI Workflow Engineer</p>
          <p className="hero-bio">I design and build cloud-native products, AI-powered automation, and thoughtful software that makes complex work feel simple.</p>
          <div className="hero-actions"><a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17} /></a><a className="button button-secondary" href="#contact">Get in touch <ArrowDown size={16} /></a></div>
          <div className="hero-socials"><a href="https://github.com/aya11218" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={17} /></a><a href="https://linkedin.com/in/ayana-tamene" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={17} /></a><a href="https://twitter.com/Ayana-Tamene" target="_blank" rel="noreferrer" aria-label="X / Twitter"><span className="x-mark">𝕏</span></a><span className="social-rule" /> <span className="social-label">BASED IN ETHIOPIA · WORKING WORLDWIDE</span></div>
        </div>
        <div className="hero-visual" aria-label="AT initials logo">
          <div className="visual-ring ring-outer" /><div className="visual-ring ring-inner" /><div className="visual-cross cross-one" /><div className="visual-cross cross-two" />
          <div className="avatar-monogram"><span>AT</span><i /></div>
          <div className="floating-card float-code"><span className="float-icon"><Code2 size={16} /></span><span><b>Clean code</b><small>built to scale</small></span></div>
          <div className="floating-card float-ai"><span className="float-icon"><BrainCircuit size={16} /></span><span><b>AI native</b><small>automation first</small></span></div>
          <span className="visual-caption">ENGINEERING THE FUTURE</span>
        </div>
        <a className="scroll-hint" href="#about"><span>SCROLL TO EXPLORE</span><span className="scroll-line" /></a>
      </section>

      <section className="section-shell about-section section-pad" id="about">
        <div className="section-heading"><div><p className="section-index">01 / A LITTLE ABOUT ME</p><h2>Engineering with<br /><span className="muted-heading">intention.</span></h2></div><p className="section-lead">I work at the intersection of software, cloud, and intelligent automation—turning ambitious ideas into useful, resilient products.</p></div>
        <div className="about-grid">
          <article className="about-copy glass-card"><span className="about-symbol">“</span><p className="about-intro">Innovative software engineer specializing in <strong>AI-powered automation</strong>, cloud-native applications, enterprise integrations, and modern web development.</p><p>From scalable SaaS platforms and workflow systems to observability tooling and financial reporting, I bring systems thinking and product craft to every build.</p><div className="about-foot"><span className="tiny-line" /> Curious by nature. Builder by default.</div></article>
          <div className="experience-panel"><p className="eyebrow">HOW I WORK</p>{experience.map((item, index) => <div className="experience-row" key={item.label}><span className="experience-num">0{index + 1}</span><div><span className="experience-label">{item.label}</span><strong>{item.value}</strong></div><ArrowUpRight size={16} /></div>)}<a className="text-link" href="#contact">Let’s build something <ArrowRight size={16} /></a></div>
        </div>
      </section>

      <section className="section-shell projects-section section-pad" id="projects">
        <div className="section-heading"><div><p className="section-index">02 / SELECTED WORK</p><h2>Made to make<br /><span className="muted-heading">a difference.</span></h2></div><p className="section-lead">A few products and experiments that bring together robust engineering, useful automation, and delightful experiences.</p></div>
        <div className="projects-grid">{projects.map((project) => <ProjectCard key={project.number} project={project} />)}</div>
      </section>

      <section className="section-shell stack-section section-pad" id="stack">
        <div className="section-heading stack-heading"><div><p className="section-index">03 / THE TOOLKIT</p><h2>My stack,<br /><span className="muted-heading">at a glance.</span></h2></div><p className="section-lead">The right tool for the job. A versatile toolkit for building end-to-end products and dependable systems.</p></div>
        <div className="skills-grid">{skillGroups.map((group, index) => { const Icon = group.icon; return <article className="skill-card glass-card" key={group.title}><div className="skill-card-top"><span className="skill-icon"><Icon size={19} /></span><span className="skill-number">0{index + 1}</span></div><h3>{group.title}</h3><div className="skill-pills">{group.skills.map((skill, i) => <span className="skill-pill" style={{ '--delay': `${i * 45}ms` }} key={skill}>{skill}</span>)}</div><div className="skill-meter"><span style={{ width: `${80 + index * 4}%` }} /></div></article>; })}</div>
        <div className="database-strip"><span className="eyebrow">ALSO IN MY TOOLBOX</span><div>{['PostgreSQL', 'MySQL', 'MongoDB', 'Redis'].map((db) => <span key={db}>{db}</span>)}</div></div>
      </section>

      <section className="contact-section section-shell" id="contact">
        <div className="contact-glow" /><div className="contact-inner"><p className="section-index">04 / YOUR NEXT MOVE</p><p className="contact-pretitle">Have an idea in mind?</p><h2>Let’s make it<br /><span className="gradient-text">real.</span></h2><p className="contact-copy">From the first sketch to the final deployment, I’d love to hear what you’re building.</p><a className="button button-primary contact-button" href="mailto:daniyaiftu@gmail.com">Start a conversation <ArrowUpRight size={17} /></a><div className="contact-links"><a href="mailto:daniyaiftu@gmail.com"><Mail size={15} /> daniyaiftu@gmail.com</a><a href="mailto:ayanatamene6@hotmail.com">Outlook <ArrowUpRight size={13} /></a></div></div>
        <div className="contact-side"><div className="contact-monogram">AT<span>.</span></div><p>Good things happen<br />when we build together.</p><div className="contact-socials"><a href="https://github.com/aya11218" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={18} /></a><a href="https://linkedin.com/in/ayana-tamene" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={18} /></a><a href="https://twitter.com/Ayana-Tamene" target="_blank" rel="noreferrer" aria-label="X / Twitter"><span className="x-mark">𝕏</span></a></div></div>
      </section>
    </main>
    <footer className="site-footer section-shell"><Logo small /><span>Designed & built with intention <span className="footer-heart">✳</span> © {new Date().getFullYear()} Ayana Tamene</span><a href="#home">Back to top ↑</a></footer>
  </>;
}

export default App;

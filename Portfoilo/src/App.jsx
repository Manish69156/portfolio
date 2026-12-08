import { useEffect, useState } from 'react'
import './App.css'

const CURRENT_YEAR = new Date().getFullYear()

const projects = [
  { number: '01', title: 'Employee Dashboard', type: 'Product', status: 'Shipped', className: 'employee' },
  { number: '02', title: 'Wayfare', type: 'Web experience', status: 'Live', className: 'wayfare' },
  { number: '03', title: 'Personal Portfolio', type: 'Brand', status: 'Live', className: 'folio' },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [openFaq, setOpenFaq] = useState(0)
  const closeMenu = () => setMenuOpen(false)

  useEffect(() => {
    const revealElements = document.querySelectorAll('[data-reveal]')

    if (!('IntersectionObserver' in window)) {
      revealElements.forEach((element) => element.classList.add('is-visible'))
      return
    }

    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          currentObserver.unobserve(entry.target)
        }
      })
    }, { threshold: 0.12, rootMargin: '0px 0px -36px 0px' })

    revealElements.forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])

  return (
    <div className="site-shell">
      <div className="status-bar">
        <div><span className="status-dot" /> Available for work</div>
        <div>Frontend developer &middot; Nepal &middot; UTC+5:45</div>
      </div>

      <header className="nav-wrap">
        <a className="brand" href="#home" onClick={closeMenu}>Manish.dev</a>
        <button
          className={menuOpen ? 'menu-button is-open' : 'menu-button'}
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((value) => !value)}
        >
          <span /><span />
        </button>
        <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'} aria-label="Main navigation">
          <a href="#work" onClick={closeMenu}>Work</a>
          <a href="#experience" onClick={closeMenu}>Experience</a>
          <a href="#stack" onClick={closeMenu}>Stack</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-copy" data-reveal="hero">
            <p className="terminal-line">~/portfolio <span>$</span> introduce --whoami</p>
            <h1>Manish.<span>Frontend developer, from interface to interaction.</span></h1>
            <div className="hero-actions">
              <a className="primary-link" href="#work">See my work <b>↓</b></a>
              <a className="secondary-link" href="#about">Resume <b>↗</b></a>
            </div>
          </div>
          <div className="hero-aside" data-reveal="hero">
            <div className="profile-photo">
              <img src="/manish-profile.jpg" alt="Manish Gurung" />
            </div>
            <div className="profile-details">
              <p>Currently</p>
              <strong>Building responsive web experiences</strong>
              <p>Focus</p>
              <strong>React, UI systems, accessibility</strong>
              <p>Based in</p>
              <strong>Nepal &middot; UTC+5:45</strong>
            </div>
          </div>
        </section>

        <section className="work section" id="work">
          <div className="section-heading">
            <p className="kicker">Selected work</p>
            <h2>Things I&apos;ve <em>shipped</em></h2>
            <p>Responsive products and digital experiences built with React, JavaScript, and a strong eye for detail.</p>
          </div>

          <div className="project-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.number} data-reveal>
                <div className={`project-preview ${project.className}`}>
                  <div className="browser-bar"><i /><i /><i /><span>manish.dev/{project.title.toLowerCase().replaceAll(' ', '-')}</span></div>
                  {project.className === 'employee' && (
                    <>
                      <aside className="dash-side"><b>M</b><i /><i /><i /><i /></aside>
                      <div className="dash-main">
                        <p>Overview</p>
                        <div className="dash-stats"><span /><span /><span /></div>
                        <div className="dash-chart"><i /><i /><i /><i /><i /><i /><i /></div>
                      </div>
                    </>
                  )}
                  {project.className === 'wayfare' && (
                    <div className="travel-screen">
                      <nav>WAYFARE <span>Explore &nbsp; Stays &nbsp; Trips</span></nav>
                      <h3>Find your<br /><em>next escape.</em></h3>
                      <div className="travel-mountain" />
                    </div>
                  )}
                  {project.className === 'folio' && (
                    <div className="folio-screen">
                      <span>MANISH</span>
                      <h3>Creative<br />Developer</h3>
                      <i />
                    </div>
                  )}
                </div>
                <div className="project-meta">
                  <div><h3>{project.title}</h3><p>{project.type}</p></div>
                  <span>{project.status}</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="experience section" id="experience">
          <div className="section-heading compact">
            <p className="kicker">Experience</p>
            <h2>Where I&apos;ve <em>worked</em></h2>
          </div>
          <div className="timeline">
            <article className="timeline-row is-visible" data-reveal>
              <span className="timeline-year">2026</span>
              <div><h3>Frontend Developer Intern</h3><p>Loopix Creations</p></div>
              <p className="timeline-detail">Frontend development internship at Loopix Creations.</p>
            </article>
          </div>
        </section>

        <section className="stack section" id="stack">
          <div className="section-heading">
            <p className="kicker">Toolbox</p>
            <h2>The whole <em>stack</em></h2>
            <p>I build complete interfaces: semantic markup, reusable components, responsive layouts, and polished interactions.</p>
          </div>
          <div className="stack-grid">
            {[
              ['What people click', 'Interface', ['React', 'JavaScript', 'HTML', 'Tailwind CSS']],
              ['How it is styled', 'Design', ['CSS', 'Responsive UI', 'Figma', 'Accessibility']],
              ['How it ships', 'Tools', ['Git', 'GitHub', 'Vite', 'npm']],
              ['What comes next', 'Learning', ['TypeScript', 'Testing', 'Next.js', 'Cybersecurity tools']],
            ].map(([label, title, items]) => (
              <article key={title} data-reveal>
                <p>{label}</p>
                <h3>{title}</h3>
                <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul>
              </article>
            ))}
          </div>
        </section>

        <section className="about section" id="about">
          <div className="section-heading compact">
            <p className="kicker">About</p>
            <h2>Start with the <em>problem</em></h2>
          </div>
          <div className="about-grid" data-reveal>
            <p className="about-lead">I turn ideas into clear, usable, and memorable digital experiences.</p>
            <div className="about-copy">
              <p>I&apos;m Manish, a frontend developer who enjoys building modern interfaces and learning new technologies. I work from the smallest layout detail to the complete product flow.</p>
              <p>I care about readable code, responsive design, accessibility, and interfaces that feel fast and natural on every screen.</p>
              <div className="about-links">
                <a href="#contact">Download resume ↗</a>
                <a href="https://github.com/Manish69156" target="_blank" rel="noreferrer">GitHub ↗</a>
                <a href="https://www.linkedin.com/in/manish-gurung-231741352/" target="_blank" rel="noreferrer">LinkedIn ↗</a>
              </div>
            </div>
          </div>
        </section>

        <section className="faq section" id="faq">
          <div className="section-heading compact">
            <p className="kicker">FAQ</p>
            <h2>Before you <em>ask</em></h2>
          </div>
          <div className="faq-list">
            {[
              ['What kind of work do you take on?', 'I build responsive websites, React interfaces, landing pages, dashboards, and reusable frontend components.'],
              ['Are you available for freelance or full-time work?', 'Yes. I am open to freelance projects, contract work, and suitable full-time frontend roles.'],
              ['What time zone do you work in?', 'I work in Nepal Standard Time, UTC+5:45, and can coordinate with teams across different time zones.'],
            ].map(([question, answer], index) => (
              <article className={openFaq === index ? 'faq-item open' : 'faq-item'} key={question} data-reveal>
                <button type="button" onClick={() => setOpenFaq(openFaq === index ? -1 : index)}>
                  <span>{question}</span><b>{openFaq === index ? '−' : '+'}</b>
                </button>
                {openFaq === index && <p>{answer}</p>}
              </article>
            ))}
          </div>
        </section>

        <section className="contact" id="contact" data-reveal>
          <p className="kicker">Contact</p>
          <h2>Got a project to build?</h2>
          <p>I&apos;m open to frontend roles, contracts, and freelance work. Tell me what you&apos;re making and I&apos;ll usually reply within a day.</p>
          <a href="mailto:hello@manish.dev">hello@manish.dev <b>↗</b></a>
        </section>
      </main>

      <footer>
        <a className="brand" href="#home">Manish.dev</a>
        <p>© {CURRENT_YEAR} Manish</p>
        <div>
          <a href="https://github.com/Manish69156" target="_blank" rel="noreferrer">GitHub</a>
          <a href="https://www.linkedin.com/in/manish-gurung-231741352/" target="_blank" rel="noreferrer">LinkedIn</a>
          <a href="#home">Top ↑</a>
        </div>
      </footer>
    </div>
  )
}

export default App

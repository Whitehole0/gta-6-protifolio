import { useLayoutEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './App.css'

gsap.registerPlugin(ScrollTrigger)

function App() {
  const scope = useRef(null)

  useLayoutEffect(() => {
    const select = gsap.utils.selector(scope)
    const media = gsap.matchMedia()

    const setupProjectCarousel = () => {
      const projectTrack = select('.project-track')[0]
      const projectViewport = select('.projects-viewport')[0]
      const projectCards = select('.project-card')
      const projectPositions = () => projectCards.map((card) => card.offsetLeft - projectCards[0].offsetLeft)
      const projectDistance = () => Math.max(1, projectPositions().at(-1))
      const projectSnapStops = () => projectPositions().map((position) => position / projectDistance())

      const projectsScene = gsap.timeline({
        scrollTrigger: {
          trigger: select('.projects-section')[0],
          start: 'top top',
          end: () => `+=${projectDistance()}`,
          pin: true,
          scrub: 0.85,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          snap: {
            snapTo: (progress) => gsap.utils.snap(projectSnapStops(), progress),
            duration: { min: 0.18, max: 0.55 },
            delay: 0.06,
            ease: 'power1.inOut',
          },
        },
      })

      projectsScene
        .to(projectTrack, {
          x: () => -projectPositions().at(-1),
          duration: 1,
          ease: 'none',
        }, 0)
        .fromTo(select('.projects-world img'), {
          scale: 1.24,
          xPercent: 3,
          yPercent: 2,
        }, {
          scale: 1.06,
          xPercent: -2,
          yPercent: -1,
          duration: 1,
          ease: 'none',
        }, 0)
        .fromTo(select('.projects-topline'), {
          autoAlpha: 0,
          y: -20,
        }, {
          autoAlpha: 1,
          y: 0,
          duration: 0.2,
          ease: 'none',
        }, 0)
        .fromTo(select('.projects-heading-row'), {
          autoAlpha: 0,
          y: 24,
        }, {
          autoAlpha: 1,
          y: 0,
          duration: 0.22,
          ease: 'none',
        }, 0.03)
        .fromTo(select('.projects-bottomline'), {
          autoAlpha: 0,
          y: 16,
        }, {
          autoAlpha: 1,
          y: 0,
          duration: 0.2,
          ease: 'none',
        }, 0.04)
    }


    media.add('(prefers-reduced-motion: reduce)', () => {
      gsap.set(select('.gta-transition'), { display: 'none' })
      setupProjectCarousel()
    })

    media.add('(prefers-reduced-motion: no-preference)', () => {
      const wordmark = select('.transition-wordmark')
      const heroArt = select('.hero-art')
      const intro = gsap.timeline({ defaults: { ease: 'power3.out' } })

      gsap.set(heroArt, { clipPath: 'inset(0 100% 0 0)' })

      intro
        .fromTo(wordmark, {
          autoAlpha: 0,
          scale: 0.86,
          filter: 'blur(12px)',
        }, {
          autoAlpha: 1,
          scale: 1,
          filter: 'blur(0px)',
          duration: 0.8,
          ease: 'power3.out',
        }, 0.1)
        .to(wordmark, {
          autoAlpha: 0,
          scale: 1.06,
          filter: 'blur(5px)',
          duration: 0.55,
          ease: 'power2.in',
        }, 1.3)
        .to(select('.gta-transition'), {
          autoAlpha: 0,
          duration: 0.75,
          ease: 'power2.inOut',
        }, 1.48)
        .to(heroArt, {
          clipPath: 'inset(0 0% 0 0)',
          duration: 1.55,
          ease: 'power4.inOut',
        }, 1.3)

      const isSmallScreen = window.matchMedia('(max-width: 760px)').matches
      const heroScene = gsap.timeline({
        scrollTrigger: {
          trigger: select('.portfolio')[0],
          start: 'top top',
          end: isSmallScreen ? 'bottom top' : '+=90%',
          pin: !isSmallScreen,
          scrub: 0.9,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      })

      heroScene
        .fromTo(select('.hero-art img'), {
          scale: 1.035,
          xPercent: 0,
          yPercent: 0,
        }, {
          scale: 1.24,
          xPercent: -2,
          yPercent: -1,
          ease: 'none',
        }, 0)
        .fromTo(select('.hero-copy'), {
          autoAlpha: 1,
          x: 0,
        }, {
          autoAlpha: 0,
          x: -96,
          ease: 'none',
        }, 0.28)
        .fromTo(select('.site-header'), {
          autoAlpha: 1,
          y: 0,
        }, {
          autoAlpha: 0,
          y: -28,
          ease: 'none',
        }, 0.08)
        .fromTo(select('.site-footer, .image-caption'), {
          autoAlpha: 1,
          y: 0,
        }, {
          autoAlpha: 0,
          y: 14,
          ease: 'none',
        }, 0.2)

      const aboutScene = gsap.timeline({
        scrollTrigger: {
          trigger: select('.about-section')[0],
          start: isSmallScreen ? 'top 82%' : 'top top',
          end: isSmallScreen ? 'bottom 18%' : '+=145%',
          pin: !isSmallScreen,
          scrub: 0.9,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      })

      aboutScene
        .fromTo(select('.about-world img'), {
          scale: 1.28,
          xPercent: 4,
          yPercent: 3,
        }, {
          scale: 1.06,
          xPercent: -2,
          yPercent: -1,
          ease: 'none',
        }, 0)
        .fromTo(select('.about-topline'), {
          autoAlpha: 0,
          y: -24,
        }, {
          autoAlpha: 1,
          y: 0,
          ease: 'none',
        }, 0.04)
        .fromTo(select('.about-copy'), {
          autoAlpha: 0,
          x: -84,
        }, {
          autoAlpha: 1,
          x: 0,
          ease: 'none',
        }, 0.12)
        .fromTo(select('.about-copy h2'), {
          autoAlpha: 0,
          y: 42,
        }, {
          autoAlpha: 1,
          y: 0,
          ease: 'none',
        }, 0.2)
        .fromTo(select('.about-dossier'), {
          autoAlpha: 0,
          x: 92,
          y: 24,
        }, {
          autoAlpha: 1,
          x: 0,
          y: 0,
          ease: 'none',
        }, 0.22)
        .fromTo(select('.about-bottomline'), {
          autoAlpha: 0,
          y: 16,
        }, {
          autoAlpha: 1,
          y: 0,
          ease: 'none',
        }, 0.34)

      const skillsScene = gsap.timeline({
        scrollTrigger: {
          trigger: select('.skills-section')[0],
          start: isSmallScreen ? 'top 82%' : 'top top',
          end: isSmallScreen ? 'bottom 18%' : '+=115%',
          pin: !isSmallScreen,
          scrub: 0.9,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      })

      skillsScene
        .fromTo(select('.skills-world img'), {
          scale: 1.26,
          xPercent: -3,
          yPercent: 3,
        }, {
          scale: 1.05,
          xPercent: 2,
          yPercent: -1,
          ease: 'none',
        }, 0)
        .fromTo(select('.skills-topline'), {
          autoAlpha: 0,
          y: -22,
        }, {
          autoAlpha: 1,
          y: 0,
          ease: 'none',
        }, 0.04)
        .fromTo(select('.skills-copy'), {
          autoAlpha: 0,
          x: -76,
        }, {
          autoAlpha: 1,
          x: 0,
          ease: 'none',
        }, 0.12)
        .fromTo(select('.skill-card'), {
          autoAlpha: 0,
          x: 78,
          y: 18,
        }, {
          autoAlpha: 1,
          x: 0,
          y: 0,
          stagger: 0.09,
          ease: 'none',
        }, 0.18)
        .fromTo(select('.skills-bottomline'), {
          autoAlpha: 0,
          y: 16,
        }, {
          autoAlpha: 1,
          y: 0,
          ease: 'none',
        }, 0.35)

      setupProjectCarousel()
      ScrollTrigger.refresh()
    })

    return () => media.revert()
  }, [])

  return (
    <>
      <main className="site-shell" ref={scope}>
      <section className="portfolio" id="home" aria-labelledby="hero-title">
        <div className="hero-art" aria-hidden="true">
          <img
            src="/images/gta6/Jason_and_Lucia_01_landscape.12x2gvspcm_3m.jpg"
            alt=""
          />
        </div>
        <div className="hero-shade" aria-hidden="true" />
        <div className="gta-transition" aria-hidden="true">
          <span className="transition-wordmark">
            <img src="/images/gta6/gta-wordmark.png" alt="" />
          </span>
        </div>

        <header className="site-header">
          <a className="brand" href="#home" aria-label="Kaleab Getu portfolio">
            <span className="brand-piece brand-numeral" aria-hidden="true">
              <img src="/images/gta6/gta-vi-mark.png" alt="" />
            </span>
            <span className="brand-copy">
              <span>KALEAB GETU</span>
              <small>SOFTWARE ENGINEER</small>
            </span>
          </a>
          <div className="header-note">
            <span>PERSONAL PORTFOLIO</span>
            <span className="header-note-rule" />
            <span>2026</span>
            <a className="about-link" href="#about" aria-label="Jump to the about section">
              ABOUT <span aria-hidden="true">&#8595;</span>
            </a>
          </div>
        </header>

        <section className="hero-content" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow">
              <span className="eyebrow-dot" />
              SOFTWARE ENGINEER
              <span className="eyebrow-divider">/</span>
              FRONTEND &amp; UI
            </p>

            <h1 id="hero-title">
              <span>Kaleab</span>
              <span className="surname">Getu<span className="title-period">.</span></span>
            </h1>

            <p className="hero-intro">
              I build thoughtful digital experiences with clean code, sharp
              interfaces, and a little bit of character.
            </p>

            <div className="hero-details">
              <span className="detail-index">01 <i /> 01</span>
              <span className="detail-caption">DESIGN MINDED<br />ENGINEER</span>
              <span className="detail-caption detail-caption-right">BUILT FOR<br />THE WEB</span>
            </div>
          </div>

          <div className="image-caption" aria-hidden="true">
            <span>VICE CITY</span>
            <span className="caption-line" />
            <span>FLORIDA · USA</span>
          </div>
        </section>

        <footer className="site-footer">
          <span>KALEAB GETU <b>©</b> 2026</span>
          <span className="footer-status"><i /> OPEN TO OPPORTUNITIES</span>
          <span>SOFTWARE ENGINEER</span>
        </footer>
      </section>

      <section className="about-section" id="about" aria-labelledby="about-title">
        <div className="about-world" aria-hidden="true">
          <img
            src="/images/gta6/Jason_and_Lucia_Beach_landscape.0419q._86ukpt.jpg"
            alt=""
          />
          <div className="about-world-shade" />
        </div>

        <div className="about-container">
          <div className="about-topline">
            <span><i /> LEONIDA STATE / EAST COAST</span>
            <span>ZONE 02 · PLAYER DOSSIER</span>
          </div>

          <div className="about-layout">
            <div className="about-copy">
              <p className="about-kicker">PLAYER PROFILE <span>NO. 001</span></p>
              <h2 id="about-title">ABOUT<br /><span>THE DEVELOPER</span></h2>
              <p className="about-role">SOFTWARE ENGINEER <i /> FRONTEND &amp; UI</p>
              <p className="about-lede">
                Thoughtful ideas. Clear interfaces. Code built to last.
              </p>
              <p className="about-description">
                Hey, I’m Kaleab Getu. I enjoy turning ideas into polished web
                experiences, pairing considered visual design with practical,
                reliable engineering.
              </p>
            </div>

            <aside className="about-dossier" aria-label="Kaleab Getu profile details">
              <div className="dossier-heading">
                <span>PERSONAL DATA</span>
                <span>FILE / 001</span>
              </div>
              <div className="dossier-name">
                <span className="dossier-monogram">KG</span>
                <span><small>PLAYER NAME</small><strong>KALEAB GETU</strong></span>
              </div>
              <div className="dossier-row"><span>ROLE</span><strong>SOFTWARE ENGINEER</strong></div>
              <div className="dossier-row"><span>FOCUS</span><strong>FRONTEND &amp; UI</strong></div>
              <div className="dossier-row"><span>BUILD MODE</span><strong>REACT · TAILWIND</strong></div>
              <div className="dossier-footer"><span>MISSION STATUS</span><strong><i /> READY</strong></div>
            </aside>
          </div>

          <div className="about-bottomline">
            <span>VICE CITY · LEONIDA</span>
            <span>SCROLL THROUGH PROFILE <i>&#8595;</i></span>
            <a href="#skills">NEXT: SKILLS <i>&#8595;</i></a>
          </div>
        </div>
      </section>
      
      <section className="skills-section" id="skills" aria-labelledby="skills-title">
        <div className="skills-world" aria-hidden="true">
          <img src="/images/gta6/Jason_Lucia_Lock_And_Load_landscape.0l9s5w7ih9p~3.jpg" alt="" />
          <div className="skills-world-shade" />
        </div>
        <div className="skills-container">
          <div className="skills-topline">
            <span><i /> LOADOUT / 003</span>
            <span>PLAYER ABILITIES</span>
          </div>
          <div className="skills-layout">
            <div className="skills-copy">
              <p className="skills-kicker">SKILL TREE <span>· SOFTWARE ENGINEERING</span></p>
              <h2 id="skills-title">SKILL<br /><span>LOADOUT</span></h2>
              <p>Tools and practices I use to bring thoughtful web experiences to life.</p>
            </div>
            <div className="skill-grid">
              <article className="skill-card">
                <div><span>01</span><small>INTERFACE SYSTEMS</small></div>
                <h3>FRONTEND</h3>
                <p>React · JavaScript · HTML</p>
              </article>
              <article className="skill-card">
                <div><span>02</span><small>VISUAL BUILD</small></div>
                <h3>STYLING</h3>
                <p>Tailwind CSS · CSS</p>
              </article>
              <article className="skill-card">
                <div><span>03</span><small>SCROLL EXPERIENCE</small></div>
                <h3>MOTION</h3>
                <p>GSAP · ScrollTrigger</p>
              </article>
            </div>
          </div>
          <div className="skills-bottomline">
            <span>FRONTEND / INTERFACE / MOTION</span>
            <span>SCROLL TO CONTINUE <i>&#8595;</i></span>
            <a href="#projects">NEXT: PROJECTS <i>&#8595;</i></a>
          </div>
        </div>
      </section>

      <section className="projects-section" id="projects" aria-labelledby="projects-title">
        <div className="projects-world" aria-hidden="true">
          <img src="/images/gta6/Jason_and_Lucia_Robbery_landscape.09c8a~do21h4p.jpg" alt="" />
          <div className="projects-world-shade" />
        </div>
        <div className="projects-container">
          <div className="projects-topline">
            <span><i /> SELECTED WORK / 004</span>
            <span>MISSION ARCHIVE</span>
          </div>
          <div className="projects-heading-row">
            <div className="projects-copy">
              <p className="projects-kicker">CURRENT BUILD <span>01 / 03</span></p>
              <h2 id="projects-title">PROJECT<br /><span>ARCHIVE</span></h2>
            </div>
            <p className="projects-scroll-hint">SCROLL TO SELECT <i>&#8594;</i></p>
          </div>
          <div className="projects-viewport" tabIndex={0} role="region" aria-roledescription="carousel" aria-label="Projects carousel">
            <div className="project-track">
              <article className="project-card" aria-label="Project 1 of 3">
                <div className="project-preview">
                  <img src="/images/gta6/Jason_and_Lucia_01_landscape.12x2gvspcm_3m.jpg" alt="" />
                  <div className="project-preview-shade" />
                  <span className="project-preview-logo"><img src="/images/gta6/gta-vi-mark.png" alt="" /></span>
                  <span className="project-preview-name">KALEAB GETU<br /><small>SOFTWARE ENGINEER</small></span>
                  <span className="project-preview-index">01 / PORTFOLIO</span>
                </div>
                <div className="project-card-copy">
                  <div className="project-card-meta"><span>WEB EXPERIENCE</span><span>IN PROGRESS</span></div>
                  <h3>Vice City Portfolio</h3>
                  <p>A GTA VI-inspired portfolio with a cinematic intro and scroll-driven scenes.</p>
                  <div className="project-tags"><span>REACT</span><span>TAILWIND</span><span>GSAP</span></div>
                </div>
              </article>
              <article className="project-card project-card-upcoming" aria-label="Project 2 of 3, coming soon">
                <div className="project-preview">
                  <img src="/images/gta6/Vice_City_Postcard_landscape.0v2njmlk2n-qm.jpg" alt="" />
                  <div className="project-preview-shade" />
                  <span className="project-preview-index">02 / NEXT MISSION</span>
                </div>
                <div className="project-card-copy">
                  <div className="project-card-meta"><span>MISSION FILE 02</span><span>COMING SOON</span></div>
                  <h3>Next Project</h3>
                  <p>This slot is reserved for the next project added to the portfolio.</p>
                  <div className="project-tags"><span>UP NEXT</span><span>IN DEVELOPMENT</span></div>
                </div>
              </article>
              <article className="project-card project-card-upcoming" aria-label="Project 3 of 3, coming soon">
                <div className="project-preview">
                  <img src="/images/gta6/Leonida_Keys_Postcard_landscape.05oezf2h--~ed.jpg" alt="" />
                  <div className="project-preview-shade" />
                  <span className="project-preview-index">03 / SIDE MISSION</span>
                </div>
                <div className="project-card-copy">
                  <div className="project-card-meta"><span>MISSION FILE 03</span><span>COMING SOON</span></div>
                  <h3>More Work Soon</h3>
                  <p>New builds and experiments will appear here as the archive grows.</p>
                  <div className="project-tags"><span>UP NEXT</span><span>IN DEVELOPMENT</span></div>
                </div>
              </article>
            </div>
          </div>
          <div className="projects-bottomline">
            <span>PROJECT FILES / 03</span>
            <span>SCROLL TO CHANGE PROJECT</span>
            <a href="#home">BACK TO THE TOP <i>&#8593;</i></a>
          </div>
        </div>
      </section>
    </main>
    </>
  )
}

export default App













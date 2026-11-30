import { lazy, Suspense, useState, useEffect } from "react";
import { Github, Linkedin, Mail, Phone, MapPin, Heart, Sparkles } from "lucide-react";
import { P, skills, experience, projects, education, achievements, certs } from "./data";
import { useReveal, useTyped, useNav, useTimeline, webglOK } from "./hooks";
import { Reveal, Tilt, Cursor } from "./components/Bits";

const Hero3D = lazy(() => import("./three/Hero3D"));
const Particles = lazy(() => import("./three/Particles"));

const NAV = [["about", "About"], ["skills", "Skills"], ["experience", "Experience"], ["projects", "Projects"], ["education", "Education"], ["sparkles", "Sparkles"], ["contact", "Contact"]];
const ids = ["home", ...NAV.map((n) => n[0])];

export default function App() {
  const typed = useTyped(P.tagline);
  const { hidden, active } = useNav(ids);
  const tl = useTimeline();
  const [gl, setGl] = useState(false);
  useReveal();
  useEffect(() => setGl(webglOK()), []);

  return (
    <>
      {gl && <Suspense fallback={null}><Particles /></Suspense>}
      <Cursor />
      <header className={`nav ${hidden ? "hide" : ""}`}>
        <div className="wrap">
          <nav className="nav-inner" aria-label="Main">
            <a href="#home" className="logo">Madhuri <Heart size={14} style={{ display: "inline", verticalAlign: "-1px" }} fill="currentColor" /></a>
            <div className="links">
              {NAV.map(([id, label]) => <a key={id} href={`#${id}`} className={active === id ? "active" : ""}>{label}</a>)}
            </div>
            <a href={`mailto:${P.email}`} className="btn btn-primary" style={{ padding: ".55rem 1.1rem" }}>Say hi</a>
          </nav>
        </div>
      </header>

      <main>
        <section id="home" className="hero">
          <div className="wrap hero-grid">
            <div>
              <p className="hello intro" style={{ animationDelay: ".1s" }}>hello, I'm ✨</p>
              <h1 className="h-name intro" style={{ animationDelay: ".25s" }}>Madhuri <span>Buddha</span></h1>
              <p className="h-role intro" style={{ animationDelay: ".45s" }}>{P.role}</p>
              <p className="tagline" aria-label={P.tagline}><span aria-hidden>{typed}</span><span className="caret" aria-hidden /></p>
              <div className="chips intro" style={{ animationDelay: ".7s" }}>
                <span className="chip"><MapPin size={14} style={{ display: "inline", verticalAlign: "-2px" }} /> {P.location}</span>
                <span className="chip">IIT Madras Shaastra Finalist</span>
                <span className="chip">Infosys Pragati</span>
              </div>
              <div className="cta intro" style={{ animationDelay: ".85s" }}>
                <a href="#projects" className="btn btn-primary"><Sparkles size={18} /> See my projects</a>
                <a href={`mailto:${P.email}`} className="btn btn-ghost"><Mail size={18} /> Email me</a>
              </div>
            </div>
            <div className="hero-art intro" style={{ animationDelay: ".3s" }}>
              <div className="arch"><img src="/img/madhuri.jpg" alt="Illustrated portrait of Madhuri" width={900} height={900} /></div>
              {gl ? <Suspense fallback={<div className="fallback-gem" />}><Hero3D /></Suspense> : <div className="fallback-gem" />}
            </div>
          </div>
        </section>

        <section id="about" className="about">
          <div className="wrap">
            <Reveal><span className="eyebrow">About me</span><h2 className="title">A little <em>hello</em> from me</h2></Reveal>
            <div className="about-grid">
              <Reveal className="card">{P.about.map((t, i) => <p key={i} style={{ margin: i ? "1rem 0 0" : 0 }}>{t}</p>)}</Reveal>
              <Reveal d={2} className="card">
                <ul className="facts">
                  <li><b>Studying</b>B.Tech CSE (AI & ML), Raghu Engineering College</li>
                  <li><b>Based in</b>{P.location}</li>
                  <li><b>Exploring</b>Generative AI · RAG · AI Agents · Cloud</li>
                  <li><b>Looking for</b>{P.open}</li>
                </ul>
              </Reveal>
            </div>
          </div>
        </section>

        <section id="skills">
          <div className="wrap">
            <Reveal><span className="eyebrow">Skills</span><h2 className="title">My little <em>garden</em> of skills</h2></Reveal>
            <div className="skill-grid">
              {skills.map((s, i) => (
                <Reveal key={s.title} d={i % 3} className="card skill-card">
                  <h3><span aria-hidden>{s.emoji}</span> {s.title}</h3>
                  <div className="badges">{s.items.map((b) => <span key={b} className="badge">{b}</span>)}</div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="experience">
          <div className="wrap">
            <Reveal><span className="eyebrow">Experience</span><h2 className="title">Where I've been <em>building</em></h2></Reveal>
            <div className="timeline" ref={tl}>
              <div className="tl-line"><div className="tl-fill" /></div>
              {experience.map((x) => (
                <Reveal key={x.org} className="tl-item">
                  <div className="card">
                    <div className="tl-head"><h3>{x.role}</h3><span className="date">{x.date}</span></div>
                    <p className="org">{x.org} · {x.place}</p>
                    <ul className="bul">{x.bullets.map((b) => <li key={b}>{b}</li>)}</ul>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="projects">
          <div className="wrap">
            <Reveal><span className="eyebrow">Projects</span><h2 className="title">Things I've <em>made</em></h2></Reveal>
            <div className="proj-grid">
              {projects.map((p, i) => (
                <Tilt key={p.title} d={i % 3} className="card proj">
                  <span className="num">0{i + 1}</span>
                  <h3>{p.title}</h3>
                  <p>{p.desc}</p>
                  <div className="tags">{p.tech.map((t) => <span key={t} className="tag">{t}</span>)}</div>
                  <a className="ulink" href={P.github} target="_blank" rel="noreferrer" style={{ fontWeight: 700, alignSelf: "flex-start" }}>GitHub →</a>
                </Tilt>
              ))}
            </div>
          </div>
        </section>

        <section id="education">
          <div className="wrap">
            <Reveal><span className="eyebrow">Education</span><h2 className="title">My learning <em>journey</em></h2></Reveal>
            <div className="edu-grid">
              {education.map((e, i) => (
                <Reveal key={e.school} d={i} className="card">
                  <span className="date">{e.years}</span>
                  <h3 style={{ margin: ".8rem 0 .3rem", fontSize: "1.2rem" }}>{e.school}</h3>
                  <p style={{ margin: 0, color: "var(--color-muted)", fontWeight: 600 }}>{e.deg}</p>
                  <span className="score">{e.score}</span>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="sparkles">
          <div className="wrap">
            <Reveal><span className="eyebrow">Sparkles</span><h2 className="title">Achievements & <em>certifications</em></h2></Reveal>
            <Reveal><div className="spark-list">{achievements.map((a) => <span key={a} className="spark">🏆 {a}</span>)}</div></Reveal>
            <Reveal d={1}><p className="sub">Certifications</p><div className="spark-list">{certs.map((a) => <span key={a} className="spark">🎀 {a}</span>)}</div></Reveal>
          </div>
        </section>

        <section id="contact">
          <div className="wrap">
            <Reveal className="contact">
              <h2>Let's build something lovely ✨</h2>
              <p>Let's connect to build innovative solutions and create meaningful impact. I'm just an email away.</p>
              <div className="row">
                <a className="btn" href={`mailto:${P.email}`}><Mail size={18} /> {P.email}</a>
                <a className="btn" href={`tel:${P.phone}`}><Phone size={18} /> {P.phone}</a>
                <a className="btn" href={P.linkedin} target="_blank" rel="noreferrer"><Linkedin size={18} /> LinkedIn</a>
                <a className="btn" href={P.github} target="_blank" rel="noreferrer"><Github size={18} /> GitHub</a>
              </div>
            </Reveal>
          </div>
        </section>
      </main>
      <footer>Made with <Heart size={14} style={{ display: "inline", verticalAlign: "-2px" }} fill="currentColor" /> by Madhuri Buddha · 2026</footer>
    </>
  );
}

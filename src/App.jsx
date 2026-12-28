import { useState } from 'react'
import Hero from './components/Hero'
import Campaigns from './components/Campaigns'
import Section from './components/Section'
import { profile, clients, experience, skills, education } from './data/content'

export default function App() {
  const [group, setGroup] = useState('Creators')
  return (
    <>
      <Hero />
      <main>
        <Campaigns />
        <Section id="clients" title="Clients">
          <div className="tabs">{Object.keys(clients).map((g) => (
            <button key={g} aria-pressed={g === group} onClick={() => setGroup(g)}>{g}</button>
          ))}</div>
          <ul className="chips" key={group}>{clients[group].map((n, i) => <li key={n} style={{ '--i': i }}>{n}</li>)}</ul>
        </Section>
        <Section id="experience" title="Experience">
          <ol className="timeline">{experience.map(([when, role, company, text]) => (
            <li key={company}><time>{when}</time><h3>{role}, {company}</h3><p>{text}</p></li>
          ))}</ol>
        </Section>
        <Section id="skills" title="Skills and education">
          <ul className="chips">{skills.map((s, i) => <li key={s} style={{ '--i': i }}>{s}</li>)}</ul>
          {education.map((e) => <p key={e}>{e}</p>)}
        </Section>
      </main>
      <footer id="contact">
        <div className="wrap">
          <h2>Have a story to tell?</h2>
          <a className="btn" href={`mailto:${profile.email}`}>Email Mouparna</a>
          {profile.linkedin && <a className="btn" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>}
        </div>
      </footer>
    </>
  )
}

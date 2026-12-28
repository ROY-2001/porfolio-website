import { useState } from 'react'
import { campaigns } from '../data/content'
import Section from './Section'
export default function Campaigns() {
  const [open, setOpen] = useState(0)
  return (
    <Section id="work" title="Campaigns in the press">
      {campaigns.map((c, i) => (
        <article key={c.title} className={`campaign ${open === i ? 'open' : ''}`}>
          <button aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
            <h3>{c.title}</h3><small>{c.client}</small>
          </button>
          <div className="body"><div>
            {c.image && <img src={c.image} alt={c.title} />}
            <p>{c.story}</p>
            <ul>{c.links.map((l) => (
              <li key={l.url}><a href={l.url} target="_blank" rel="noreferrer"><b>{l.outlet}</b>{l.label}</a></li>
            ))}</ul>
          </div></div>
        </article>
      ))}
    </Section>
  )
}

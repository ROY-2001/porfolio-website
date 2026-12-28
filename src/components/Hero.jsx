import { profile, clients } from '../data/content'
const names = Object.values(clients).flat()
export default function Hero() {
  const move = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--x', `${e.clientX - r.left}px`)
    e.currentTarget.style.setProperty('--y', `${e.clientY - r.top}px`)
  }
  return (
    <header className="hero" onPointerMove={move}>
      <nav><a href="#work">Work</a><a href="#experience">Experience</a><a href="#contact">Contact</a></nav>
      <div className="wrap">
        <h1><span>Mouparna</span><span>Dutta</span></h1>
        <p>{profile.summary}</p>
        <a className="btn" href="#work">See her campaigns</a>
      </div>
      <div className="ticker" aria-hidden="true">
        <div>{[...names, ...names].map((n, i) => <b key={i}>{n}</b>)}</div>
      </div>
    </header>
  )
}

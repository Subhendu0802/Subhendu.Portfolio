import { about, stats } from '../data/portfolio'

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <div className="section__header">
          <p className="eyebrow">About</p>
          <h2>Turning raw data into decisions</h2>
        </div>
        <div className="about__grid">
          {about.map((paragraph) => (
            <p key={paragraph.slice(0, 32)} className="about__text">
              {paragraph}
            </p>
          ))}
        </div>
        <div className="stats">
          {stats.map((stat) => (
            <div key={stat.label} className="stat">
              <span className="stat__value">{stat.value}</span>
              <span className="stat__label">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

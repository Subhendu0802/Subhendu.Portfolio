import { skills } from '../data/portfolio'

export default function Skills() {
  return (
    <section id="skills" className="section section--alt">
      <div className="container">
        <div className="section__header">
          <p className="eyebrow">Skills</p>
          <h2>Tools I use to move data at scale</h2>
        </div>
        <div className="skills__grid">
          {skills.map((group) => (
            <article key={group.category} className="skill-card">
              <h3>{group.category}</h3>
              <ul>
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

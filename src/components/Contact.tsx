import { site } from '../data/portfolio'

export default function Contact() {
  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="contact">
          <div className="contact__copy">
            <p className="eyebrow">Contact</p>
            <h2>Let&apos;s build something reliable</h2>
            <p>
              Whether you need help with pipeline design, warehouse modeling, or platform
              modernization — I&apos;d love to hear about your data challenges.
            </p>
          </div>
          <div className="contact__links">
            <a className="contact__card" href={`mailto:${site.email}`}>
              <span className="contact__label">Email</span>
              <span>{site.email}</span>
            </a>
            <a className="contact__card" href={site.github} target="_blank" rel="noreferrer">
              <span className="contact__label">GitHub</span>
              <span>View repositories</span>
            </a>
            <a className="contact__card" href={site.linkedin} target="_blank" rel="noreferrer">
              <span className="contact__label">LinkedIn</span>
              <span>Connect professionally</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

import { site } from '../data/portfolio'
import Logo from './Logo'

type HeroProps = {
  onCta: () => void
}

export default function Hero({ onCta }: HeroProps) {
  return (
    <section id="hero" className="hero">
      <div className="container hero__inner">
        <div className="hero__content">
          <Logo size={56} className="hero__logo" />
          {site.available && (
            <p className="hero__badge">
              <span className="hero__badge-dot" />
              Open to opportunities
            </p>
          )}
          <p className="eyebrow">Data Engineer</p>
          <h1>
            Hi, I&apos;m <span className="text-gradient">{site.name}</span>
          </h1>
          <p className="hero__tagline">{site.tagline}</p>
          <div className="hero__actions">
            <button type="button" className="btn btn--primary" onClick={onCta}>
              View projects
            </button>
            <a className="btn btn--ghost" href={`mailto:${site.email}`}>
              Get in touch
            </a>
          </div>
          <div className="hero__meta">
            <span>{site.location}</span>
            <span aria-hidden="true">·</span>
            <span>Pipelines · Warehouses · Analytics</span>
          </div>
        </div>

        <div className="hero__terminal" aria-label="Sample pipeline code">
          <div className="terminal__bar">
            <span />
            <span />
            <span />
            <p>pipeline.py</p>
          </div>
          <pre className="terminal__code">
            <code>{`@dag(schedule="@daily")
def analytics_pipeline():
    raw = ingest_from_kafka("events")
    clean = transform(raw).filter(valid())
    load_to_warehouse(clean, "gold.metrics")

    check_freshness("gold.metrics", sla="2h")`}</code>
          </pre>
        </div>
      </div>
    </section>
  )
}

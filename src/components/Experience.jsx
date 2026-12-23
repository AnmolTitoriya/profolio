import { useState } from 'react'
import SectionTitle from './SectionTitle'

// The journey, oldest first: each chapter shows one line, and opens to the full role when clicked.
export default function Experience({ experience, education }) {
  const chapters = [
    ...education.map((e) => ({
      key: e.institution,
      year: e.year,
      place: e.institution,
      period: e.period,
      headline: e.headline,
      role: `${e.degree} · ${e.note}`,
      points: [],
      tech: [],
    })),
    ...[...experience].reverse().map((job) => ({
      key: job.company,
      year: job.year,
      place: job.company,
      period: job.period,
      headline: job.headline,
      role: job.title,
      stages: job.stages,
      points: job.points,
      tech: job.tech,
      now: job.now,
    })),
  ]
  const [open, setOpen] = useState(() => new Set())

  function toggle(key) {
    setOpen((prev) => {
      const next = new Set(prev)
      if (next.has(key)) next.delete(key)
      else next.add(key)
      return next
    })
  }

  return (
    <section id="experience" className="section" aria-labelledby="experience-title">
      <div className="wrap">
        <SectionTitle id="experience-title">My journey</SectionTitle>
        <p className="story__hint mono">Open a chapter to read more</p>
        <ol className="story">
          {chapters.map((c) => {
            const isOpen = open.has(c.key)
            const bodyId = `chapter-${c.key.replace(/\W+/g, '-').toLowerCase()}`
            return (
              <li key={c.key} className={`chapter${isOpen ? ' is-open' : ''}${c.now ? ' is-now' : ''}`}>
                <h3 className="chapter__h">
                  <button type="button" className="chapter__head" aria-expanded={isOpen} aria-controls={bodyId} onClick={() => toggle(c.key)}>
                    <span className="chapter__year">{c.year}</span>
                    <span className="chapter__main">
                      <span className="chapter__place">
                        {c.place}
                        {c.now && (
                          <span className="chapter__now mono">
                            <i className="led" aria-hidden="true" />
                            Now
                          </span>
                        )}
                      </span>
                      <span className="chapter__line">{c.headline}</span>
                    </span>
                    <span className="chapter__period mono">{c.period}</span>
                    <span className="chapter__toggle" aria-hidden="true" />
                  </button>
                </h3>
                <div id={bodyId} className="chapter__body" inert={!isOpen}>
                  <div className="chapter__inner">
                    <p className="chapter__role">{c.role}</p>
                    {c.stages && (
                      <ol className="stages" aria-label="Projects at Acelucid">
                        {c.stages.map(([name, when]) => (
                          <li key={name}>
                            <span>{name}</span>
                            <span className="mono">{when}</span>
                          </li>
                        ))}
                      </ol>
                    )}
                    {c.points.length > 0 && (
                      <ul className="job__points">
                        {c.points.map((point) => (
                          <li key={point}>{point}</li>
                        ))}
                      </ul>
                    )}
                    {c.tech.length > 0 && (
                      <ul className="chips" aria-label="Technologies">
                        {c.tech.map((tech) => (
                          <li key={tech} className="chip">
                            {tech}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}

import SectionTitle from './SectionTitle'

export default function About({ profile, education }) {
  const specs = [
    ['Role', profile.role],
    ['Stack', profile.stack.join(' · ')],
    ['Location', profile.location],
    ['Availability', profile.availability],
    ...education.map((e) => ['Education', `${e.degree}, ${e.institution} (${e.period}${e.note ? `, ${e.note.toLowerCase()}` : ''})`]),
  ]

  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="wrap about">
        <div>
          <SectionTitle id="about-title">About</SectionTitle>
          <p className="about__text">{profile.about}</p>
          <h3 className="mono" style={{ margin: '4.8rem 0 0', color: 'var(--muted)' }}>
            What I focus on
          </h3>
          <ul className="focus">
            {profile.focusAreas.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <aside className="panel specs brackets" aria-label="At a glance">
          <p className="specs__title mono">
            <i className="led" aria-hidden="true" />
            Spec sheet
          </p>
          <dl>
            {specs.map(([label, value]) => (
              <div className="specs__row" key={label + value}>
                <dt className="mono">{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>
    </section>
  )
}

import SectionTitle from './SectionTitle'

export default function About({ profile, education }) {
  const sideA = [
    ['Role', profile.role],
    ['Stack', profile.stack.join(' · ')],
    ['Location', profile.location],
    ['Availability', profile.availability],
  ]
  const sideB = education.map((e) => ['Degree', `${e.degree}, ${e.institution} (${e.period}${e.note ? `, ${e.note.toLowerCase()}` : ''})`])

  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="wrap about">
        <div>
          <SectionTitle id="about-title">About</SectionTitle>
          <p className="about__text">{profile.intro}</p>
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

        {/* The spec sheet is a cassette J-card: the folded paper insert of a tape case, with a spine and two sides. */}
        <aside className="jcard" aria-label="At a glance">
          <p className="jcard__spine mono" aria-hidden="true">
            <span>{profile.name}</span>
            <span>Spec sheet</span>
          </p>
          <div className="jcard__face">
            <div className="jcard__band" aria-hidden="true" />
            <div className="jcard__head">
              <p className="jcard__title">Spec sheet</p>
              <p className="jcard__meta mono">Type II · 7 yrs</p>
            </div>
            <JCardSide side="A" name="Work" rows={sideA} />
            <JCardSide side="B" name="Education" rows={sideB} />
          </div>
        </aside>
      </div>
    </section>
  )
}

function JCardSide({ side, name, rows }) {
  return (
    <div className="jcard__side">
      <p className="jcard__sidename mono">
        <span className="jcard__sideletter">Side {side}</span> {name}
      </p>
      <dl>
        {rows.map(([label, value], i) => (
          <div className="jcard__row" key={label + value}>
            <dt className="mono">
              <span className="jcard__track" aria-hidden="true">{side}{i + 1}</span>
              {label}
            </dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}

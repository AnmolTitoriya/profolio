import SectionTitle from './SectionTitle'

// A rack of channels: one row per area, the indicator lights on hover.
export default function Skills({ skillGroups }) {
  return (
    <section id="skills" className="section" aria-labelledby="skills-title">
      <div className="wrap">
        <SectionTitle id="skills-title">Skills</SectionTitle>
        <div className="rack">
          {skillGroups.map((group) => (
            <div className="rack__row" key={group.category}>
              <div>
                <h3 className="rack__name">{group.category}</h3>
                <p className="rack__summary">{group.summary}</p>
              </div>
              <ul className="chips" aria-label={`${group.category} skills`}>
                {group.items.map((skill) => (
                  <li key={skill} className="chip">
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

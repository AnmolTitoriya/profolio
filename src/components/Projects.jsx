import homeShot from '../assets/work/ipaudiophile-home.webp'
import mobileShot from '../assets/work/ipaudiophile-mobile.webp'
import { ExternalIcon } from './Icons'
import SectionTitle from './SectionTitle'

export default function Projects({ featured, projects }) {
  return (
    <section id="projects" className="section" aria-labelledby="projects-title">
      <div className="wrap">
        <SectionTitle id="projects-title">Projects</SectionTitle>

        <article className="panel feature brackets" aria-labelledby="featured-title">
          <div>
            <h3 className="wordmark" id="featured-title">
              <span aria-hidden="true">ipAudio</span>
              <span className="wordmark__script" aria-hidden="true">
                phile
              </span>
              <span className="sr-only">{featured.title}</span>
            </h3>
            <p className="feature__status mono">
              <i className="led" aria-hidden="true" />
              Live at ipaudiophile.in
            </p>
            <p className="feature__desc">{featured.description}</p>
            <p className="feature__role">{featured.role}</p>
            <dl className="readouts">
              {featured.readouts.map(([label, value]) => (
                <div key={label}>
                  <dt className="mono">{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
            <div className="feature__actions">
              <a className="btn btn--fill" href={featured.url} target="_blank" rel="noreferrer">
                Visit ipaudiophile.in
                <ExternalIcon />
              </a>
            </div>
          </div>

          <div>
            <figure className="shots" style={{ margin: 0 }}>
              <div className="shots__desk">
                <img src={homeShot} width="1600" height="1000" loading="lazy" decoding="async" alt="The ipaudiophile.in home page: the ipAudiophile wordmark on electric blue, with a music player showing the newest listing." />
              </div>
              <div className="shots__phone">
                <img src={mobileShot} width="560" height="1212" loading="lazy" decoding="async" alt="The same home page on a phone." />
              </div>
            </figure>
            <ul className="inside">
              <li className="inside__title mono">Inside it</li>
              {featured.inside.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
            <ul className="chips" style={{ marginTop: '3.2rem' }} aria-label="Technologies">
              {featured.tags.map((tag) => (
                <li key={tag} className="chip">
                  {tag}
                </li>
              ))}
            </ul>
          </div>
        </article>

        <h3 className="more__title">More work</h3>
        <ul className="more">
          {projects.map((project) => (
            <li key={project.title} className="project">
              <div>
                <h4 className="project__title">{project.title}</h4>
                {project.note && !project.repoUrl && !project.liveUrl && (
                  <p className="project__note mono">{project.note}</p>
                )}
                {(project.repoUrl || project.liveUrl) && (
                  <div className="project__links mono">
                    {project.liveUrl && (
                      <a href={project.liveUrl} target="_blank" rel="noreferrer">
                        Live
                      </a>
                    )}
                    {project.repoUrl && (
                      <a href={project.repoUrl} target="_blank" rel="noreferrer">
                        Code
                      </a>
                    )}
                  </div>
                )}
              </div>
              <div>
                <p className="project__desc">{project.description}</p>
                {project.role && (
                  <p className="project__role">
                    <strong style={{ fontWeight: 600, color: 'var(--text)' }}>My role: </strong>
                    {project.role}
                  </p>
                )}
                <ul className="chips" aria-label="Technologies">
                  {project.tags.map((tag) => (
                    <li key={tag} className="chip">
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

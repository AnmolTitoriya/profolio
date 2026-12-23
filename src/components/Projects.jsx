import homeShot from '../assets/work/ipaudiophile-home.webp'
import mobileShot from '../assets/work/ipaudiophile-mobile.webp'
import qrDesk from '../assets/work/qrinator-desk.webp'
import qrTag from '../assets/work/qrinator-tag.webp'
import playerBanner from '../assets/work/ipaudioplayer-banner.webp'
import playerIcon from '../assets/work/ipaudioplayer-icon.webp'
import { ExternalIcon } from './Icons'
import SectionTitle from './SectionTitle'

// Real screenshots of each featured project: a desktop view, and a smaller piece layered over it.
const SHOTS = {
  ipaudiophile: {
    desk: { src: homeShot, width: 1600, height: 1000, alt: 'The ipaudiophile.in home page: the ipAudiophile wordmark on electric blue, with a music player in front of it showing the song it is playing.' },
    small: { src: mobileShot, width: 560, height: 1212, alt: 'The same home page on a phone.', kind: 'phone' },
  },
  qrinator: {
    desk: { src: qrDesk, width: 1600, height: 1000, alt: 'QRinator on a kraft-paper background: the settings on the left and a finished QR tag on the right.' },
    small: { src: qrTag, width: 560, height: 682, alt: 'A finished QRinator tag, dated and numbered, whose code opens this portfolio.', kind: 'tag' },
  },
  ipaudioplayer: {
    desk: { src: playerBanner, width: 1024, height: 500, alt: 'The ipAudioPlayer store banner: "Your music, on a touch wheel", beside the app\'s black touch wheel with a red centre button.' },
    icon: { src: playerIcon, width: 192, height: 192 },
  },
}

function Feature({ work, flip }) {
  const shots = SHOTS[work.key]
  const titleId = `${work.key}-title`
  return (
    <article className={`panel feature brackets${flip ? ' feature--flip' : ''}`} aria-labelledby={titleId}>
      <div className="feature__text">
        {shots.icon && <img className="feature__icon" src={shots.icon.src} width={shots.icon.width} height={shots.icon.height} alt="" />}
        <h3 className="wordmark" id={titleId}>
          <span aria-hidden="true">{work.wordmark[0]}</span>
          <span className="wordmark__script" aria-hidden="true">
            {work.wordmark[1]}
          </span>
          <span className="sr-only">{work.title}</span>
        </h3>
        <p className="feature__status mono">
          <i className="led" aria-hidden="true" />
          {work.status}
        </p>
        <p className="feature__desc">{work.description}</p>
        <p className="feature__role">{work.role}</p>
        <dl className="readouts">
          {work.readouts.map(([label, value]) => (
            <div key={label}>
              <dt className="mono">{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        {(work.url || work.repoUrl) && (
          <div className="feature__actions">
            {work.url && (
              <a className="btn btn--fill" href={work.url} target="_blank" rel="noreferrer">
                {work.cta}
                <ExternalIcon />
              </a>
            )}
            {work.repoUrl && (
              <a className="btn btn--ghost" href={work.repoUrl} target="_blank" rel="noreferrer">
                View code
              </a>
            )}
          </div>
        )}
      </div>

      <div className="feature__media">
        <figure className={`shots${shots.small ? '' : ' shots--single'}`} style={{ margin: 0 }}>
          <div className="shots__desk">
            <img {...shots.desk} loading="lazy" decoding="async" />
          </div>
          {shots.small && (
            <div className={`shots__small shots__small--${shots.small.kind}`}>
              <img src={shots.small.src} width={shots.small.width} height={shots.small.height} alt={shots.small.alt} loading="lazy" decoding="async" />
            </div>
          )}
        </figure>
        <ul className="inside">
          <li className="inside__title mono">Inside it</li>
          {work.inside.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
        <ul className="chips" style={{ marginTop: '3.2rem' }} aria-label="Technologies">
          {work.tags.map((tag) => (
            <li key={tag} className="chip">
              {tag}
            </li>
          ))}
        </ul>
      </div>
    </article>
  )
}

export default function Projects({ featured, projects }) {
  return (
    <section id="projects" className="section" aria-labelledby="projects-title">
      <div className="wrap">
        <SectionTitle id="projects-title">Projects</SectionTitle>
        <div className="features">
          {featured.map((work, i) => (
            <Feature key={work.key} work={work} flip={i % 2 === 1} />
          ))}
        </div>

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

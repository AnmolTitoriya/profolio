import { useEffect, useState, useSyncExternalStore } from 'react'
import shopShot from '../assets/work/ipaudiophile-shop.webp'
import homeShot from '../assets/work/ipaudiophile-home.webp'
import { ArrowIcon, DownloadIcon } from './Icons'
import ThemeToggle from './ThemeToggle'
import TrackList from './TrackList'

const SCREENS = [
  { src: homeShot, label: 'Home' },
  { src: shopShot, label: 'Shop' },
]
const CYCLE_MS = 6000

// A fixed pattern (not random per render), so the analyser looks the same on every load.
const BANDS = [
  [0.62, 0], [0.48, 0.1], [0.81, 0.2], [0.55, 0.05], [0.7, 0.3], [0.44, 0.15], [0.9, 0.05], [0.58, 0.25],
  [0.66, 0.1], [0.5, 0.35], [0.77, 0.2], [0.46, 0], [0.84, 0.3], [0.6, 0.12], [0.52, 0.22], [0.73, 0.08],
  [0.49, 0.28], [0.88, 0.16], [0.57, 0.04], [0.69, 0.24], [0.45, 0.18], [0.8, 0.1],
]

const motionQuery = () => window.matchMedia('(prefers-reduced-motion: reduce)')
function onMotionChange(notify) {
  const query = motionQuery()
  query.addEventListener('change', notify)
  return () => query.removeEventListener('change', notify)
}
// The last argument is the value in the prerendered HTML, where there is no window.
const usePrefersReducedMotion = () => useSyncExternalStore(onMotionChange, () => motionQuery().matches, () => false)

const navLinks = [
  { href: '#about', label: 'About' },
  { href: '#experience', label: 'Journey' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Work' },
  { href: '#contact', label: 'Contact' },
]

export default function Hero({ profile, featured, tracks, current }) {
  const reduced = usePrefersReducedMotion()
  const [screen, setScreen] = useState(0)
  const [first, ...rest] = profile.name.split(' ')
  const last = rest.join(' ')

  // The deck plays through the screens of ipaudiophile.in; it holds still when motion is reduced.
  useEffect(() => {
    if (reduced) return
    const id = setInterval(() => setScreen((s) => (s + 1) % SCREENS.length), CYCLE_MS)
    return () => clearInterval(id)
  }, [reduced])

  return (
    <header id="home" className="hero">
      <div className="hero__frame brackets" aria-hidden="true" />

      <div className="topbar">
        <a href="#home" className="mark" aria-label={`${profile.name}, back to the top`}>
          {first[0]}
          {last[0]}
        </a>
        <nav className="topnav" aria-label="Sections">
          <ul>
            {navLinks.map((link) => (
              <li key={link.href}>
                <a className="pill" href={link.href}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="topnav__tracks anchor">
            <TrackList tracks={tracks} current={current} placement="down" buttonClass="pill" withLabel />
          </div>
          <ThemeToggle className="pill pill--icon" />
        </nav>
      </div>

      <div className="hero__body">
        <div>
          <h1 className="name">
            <span className="name__heavy" aria-hidden="true">
              {first.split('').map((ch, i) => (
                <span key={i} style={{ '--i': i }}>
                  {ch}
                </span>
              ))}
            </span>
            <span className="name__script" aria-hidden="true">
              {last}
            </span>
            <span className="sr-only">{profile.name}</span>
          </h1>
          <p className="hero__title mono">{profile.title}</p>
          <p className="hero__tagline">{profile.tagline}</p>
          <div className="hero__actions">
            <a href="#projects" className="btn btn--white">
              View My Work
            </a>
            <a
              href={`${import.meta.env.BASE_URL}${profile.resumeUrl}`}
              download
              className="btn btn--outline-white"
            >
              <DownloadIcon />
              Download Resume
            </a>
            <a href="#contact" className="textlink">
              Get in touch
              <ArrowIcon />
            </a>
          </div>
        </div>

        <a
          className="deck brackets"
          href={featured.url}
          target="_blank"
          rel="noreferrer"
          aria-label={`Now playing: ${featured.title}, my own product, live at ipaudiophile.in (opens in a new tab)`}
        >
          <div className="deck__screen">
            <div className="deck__bar mono">
              <span>Now playing</span>
              <span className="deck__live">
                <i className="led" />
                Live
              </span>
            </div>
            <div className="deck__view">
              {SCREENS.map((s, i) => (
                <img
                  key={s.label}
                  src={s.src}
                  alt=""
                  width="1600"
                  height="1000"
                  className={i === screen ? 'is-on' : ''}
                  fetchPriority={i === 0 ? 'high' : 'low'}
                  decoding="async"
                />
              ))}
            </div>
            <div className="deck__foot">
              <div className="deck__meta mono">
                <span>ipaudiophile.in · {SCREENS[screen].label}</span>
                <span>
                  {String(screen + 1).padStart(2, '0')} / {String(SCREENS.length).padStart(2, '0')}
                </span>
              </div>
              <div className="deck__track">{featured.title}: my own product, live at ipaudiophile.in</div>
              <div className="deck__progress" style={{ '--cycle': `${CYCLE_MS}ms` }}>
                {!reduced && <i key={screen} />}
              </div>
            </div>
          </div>
        </a>
      </div>

      <div className="hero__foot mono">
        <div className="spectrum" aria-hidden="true">
          {BANDS.map(([still, t], i) => (
            <i key={i} style={{ '--d': `${0.55 + still * 0.5}s`, '--t': `-${t}s`, '--still': still }} />
          ))}
        </div>
        <a href="#about" className="cue">
          Scroll
          <i aria-hidden="true" />
        </a>
        <span>{profile.availability}</span>
      </div>
    </header>
  )
}

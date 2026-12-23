import { useEffect, useRef } from 'react'
import { NextIcon, PrevIcon } from './Icons'
import ThemeToggle from './ThemeToggle'
import TrackList from './TrackList'

// The page as a deck: once the hero is passed, this bar shows the section on screen as the track playing,
// skips between sections, and draws the scroll position as its progress line.
export default function NowPlaying({ tracks, current, visible }) {
  const bar = useRef(null)
  const index = Math.max(0, tracks.findIndex((t) => t.id === current))

  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const max = document.documentElement.scrollHeight - window.innerHeight
      bar.current?.style.setProperty('--p', max > 0 ? Math.min(1, window.scrollY / max).toFixed(4) : '0')
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(frame)
    }
  }, [])

  function go(step) {
    const target = tracks[index + step]
    if (!target) return
    document.getElementById(target.id)?.scrollIntoView({ block: 'start' })
    history.replaceState(null, '', `#${target.id}`)
  }

  return (
    <div className={`np${visible ? ' is-on' : ''}`} inert={!visible}>
      <div ref={bar} className="np__bar">
        <i className="np__progress" aria-hidden="true" />
        <button type="button" className="np__btn" onClick={() => go(-1)} disabled={index === 0} aria-label="Previous section">
          <PrevIcon />
        </button>
        <button
          type="button"
          className="np__btn"
          onClick={() => go(1)}
          disabled={index === tracks.length - 1}
          aria-label="Next section"
        >
          <NextIcon />
        </button>
        <div className="np__now" aria-live="polite">
          <span className="np__label mono">
            <i className="led" aria-hidden="true" />
            Now playing
          </span>
          <span className="np__track">{tracks[index].label}</span>
        </div>
        <span className="np__count mono" aria-hidden="true">
          {String(index + 1).padStart(2, '0')} / {String(tracks.length).padStart(2, '0')}
        </span>
        <TrackList tracks={tracks} current={current} placement="up" buttonClass="np__btn" />
        <ThemeToggle className="np__btn" />
      </div>
    </div>
  )
}

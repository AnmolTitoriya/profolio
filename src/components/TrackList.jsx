import { useEffect, useId, useRef, useState } from 'react'
import { ListIcon } from './Icons'

// Every section as a track; the one on screen is lit. Closes on Escape, an outside click, or a choice.
export default function TrackList({ tracks, current, placement = 'up', buttonClass, withLabel = false }) {
  const [open, setOpen] = useState(false)
  const id = useId()
  const root = useRef(null)
  const button = useRef(null)

  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false)
        button.current?.focus()
      }
    }
    const onClick = (e) => {
      if (!root.current?.contains(e.target)) setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onClick)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onClick)
    }
  }, [open])

  return (
    <div ref={root} className="anchor">
      <button
        ref={button}
        type="button"
        className={buttonClass}
        aria-expanded={open}
        aria-controls={id}
        aria-label={withLabel ? undefined : 'Tracklist: all sections'}
        onClick={() => setOpen((v) => !v)}
      >
        <ListIcon />
        {withLabel && 'Tracklist'}
      </button>
      {open && (
        <ol id={id} className={`tracklist tracklist--${placement}`}>
          {tracks.map((t, i) => (
            <li key={t.id}>
              <a href={`#${t.id}`} aria-current={t.id === current} onClick={() => setOpen(false)}>
                <span className="mono">{String(i + 1).padStart(2, '0')}</span>
                {t.label}
                <i className="led" aria-hidden="true" style={t.id === current ? undefined : { visibility: 'hidden' }} />
              </a>
            </li>
          ))}
        </ol>
      )}
    </div>
  )
}

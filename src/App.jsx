import { useEffect, useState } from 'react'
import About from './components/About'
import Contact from './components/Contact'
import Experience from './components/Experience'
import Hero from './components/Hero'
import NowPlaying from './components/NowPlaying'
import Projects from './components/Projects'
import Skills from './components/Skills'
import { education, experience, featured, ipaudioplayer, profile, projects, qrinator, skillGroups, tracks } from './data'

// Which section is on screen (the "track" playing), and whether the hero has been scrolled past.
function useDeck() {
  const [current, setCurrent] = useState(tracks[0].id)
  const [pastHero, setPastHero] = useState(false)

  useEffect(() => {
    const sections = tracks.map((t) => document.getElementById(t.id)).filter(Boolean)
    const onScreen = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setCurrent(e.target.id)
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    sections.forEach((s) => onScreen.observe(s))

    const hero = document.getElementById('home')
    const leaving = new IntersectionObserver(([e]) => setPastHero(!e.isIntersecting || e.intersectionRatio < 0.35), {
      threshold: [0, 0.35, 1],
    })
    if (hero) leaving.observe(hero)
    return () => {
      onScreen.disconnect()
      leaving.disconnect()
    }
  }, [])

  return { current, pastHero }
}

export default function App() {
  const { current, pastHero } = useDeck()

  return (
    <div className="page">
      <a href="#about" className="sr-only">
        Skip to content
      </a>
      <Hero profile={profile} featured={featured} tracks={tracks} current={current} />
      <main>
        <About profile={profile} education={education} />
        <Experience experience={experience} education={education} />
        <Skills skillGroups={skillGroups} />
        <Projects featured={[featured, qrinator, ipaudioplayer]} projects={projects} />
        <Contact profile={profile} />
      </main>
      <NowPlaying tracks={tracks} current={current} visible={pastHero} />
    </div>
  )
}

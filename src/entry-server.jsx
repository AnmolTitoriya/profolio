import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App.jsx'
import { ipaudioplayer, profile, qrinator } from './data'

const URL_ = 'https://anmoltitoriya.github.io/profolio/'
const PERSON = `${URL_}#person`

export const html = () =>
  renderToString(
    <StrictMode>
      <App />
    </StrictMode>,
  )

// Who the page is about. The @id is also used by anmoltitoriya.github.io and ipaudiophile.in/about, so all three name one person.
export const structuredData = () => ({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ProfilePage',
      '@id': `${URL_}#page`,
      url: URL_,
      name: `${profile.name} | Portfolio`,
      inLanguage: 'en',
      mainEntity: { '@id': PERSON },
    },
    {
      '@type': 'Person',
      '@id': PERSON,
      name: profile.name,
      url: URL_,
      jobTitle: profile.role,
      description: profile.intro,
      address: { '@type': 'PostalAddress', addressLocality: 'Dehradun', addressRegion: 'Uttarakhand', addressCountry: 'IN' },
      knowsAbout: ['.NET', 'C#', 'AWS', 'System design', 'Angular', 'React'],
      affiliation: { '@id': 'https://ipaudiophile.in/#organization' },
      sameAs: [...Object.values(profile.social), ...profile.sameAs],
    },
    {
      '@type': 'Organization',
      '@id': 'https://ipaudiophile.in/#organization',
      name: 'ipAudiophile',
      url: 'https://ipaudiophile.in',
      founder: { '@id': PERSON },
    },
    ...[qrinator, ipaudioplayer].map((p) => ({ '@type': 'CreativeWork', name: p.title, url: p.url, description: p.description, creator: { '@id': PERSON } })),
  ],
})

import ContactForm from './ContactForm'
import Footer from './Footer'

export default function Contact({ profile }) {
  return (
    <section id="contact" className="contact" aria-labelledby="contact-title">
      <div className="wrap">
        <div className="contact__grid">
          <div>
            <h2 className="closing" id="contact-title">
              Get in
              <span className="closing__script">touch.</span>
            </h2>
            <p className="contact__lede">
              Have a role, project, or idea you'd like to discuss? Reach out directly or send a message below.
            </p>
            <div className="reach">
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
              <a href={`tel:${profile.phone.replace(/\s+/g, '')}`}>{profile.phone}</a>
            </div>
            <div className="socials">
              {profile.social.linkedin && (
                <a className="btn" href={profile.social.linkedin} target="_blank" rel="noreferrer">
                  LinkedIn
                </a>
              )}
              {profile.social.github && (
                <a className="btn" href={profile.social.github} target="_blank" rel="noreferrer">
                  GitHub
                </a>
              )}
            </div>
          </div>
          <ContactForm email={profile.email} />
        </div>
        <Footer profile={profile} />
      </div>
    </section>
  )
}

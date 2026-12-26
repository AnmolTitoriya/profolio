export default function Footer({ profile }) {
  return (
    <footer className="footer mono">
      <span suppressHydrationWarning>
        &copy; {new Date().getFullYear()} {profile.name}.
      </span>
      <nav aria-label="Elsewhere">
        {profile.social.linkedin && (
          <a href={profile.social.linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
        )}
        {profile.social.github && (
          <a href={profile.social.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
        )}
        <a href={`mailto:${profile.email}`}>Email</a>
      </nav>
    </footer>
  )
}

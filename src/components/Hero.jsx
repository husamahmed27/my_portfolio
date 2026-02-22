import Button from './ui/Button'
import Container from './ui/Container'

// Intro area with CTAs and initials avatar.
export default function Hero({ profile }) {
  const scrollToContact = () => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section id="home" className="pt-28">
      <Container className="py-14 md:py-20">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div>
            <p className="mb-2 text-sm font-medium text-blue-600 dark:text-blue-300">{profile.role}</p>
            <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white md:text-5xl">
              {profile.fullName}
            </h1>
            <p className="gradient-text mt-3 text-lg font-semibold">{profile.tagline}</p>
            <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">📍 {profile.location}</p>

            <div className="mt-7 flex flex-wrap gap-3">
              <Button onClick={scrollToContact}>Contact Me</Button>
              <a href={profile.contact.github} target="_blank" rel="noreferrer">
                <Button variant="secondary">View GitHub</Button>
              </a>
              <div title="Resume is not available yet">
                <Button variant="secondary" disabled>
                  Resume (Coming soon)
                </Button>
              </div>
            </div>
          </div>

          <div className="flex justify-center md:justify-end">
            <div className="flex h-44 w-44 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 via-cyan-400 to-blue-700 text-5xl font-bold text-white shadow-soft md:h-52 md:w-52">
              {profile.avatarInitials}
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}

import { useEffect, useMemo, useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Timeline from './components/Timeline'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Toast from './components/ui/Toast'
import { profile } from './data/profile'
import { useActiveSection } from './hooks/useActiveSection'
import { useLocalStorage } from './hooks/useLocalStorage'

// Main single-page portfolio composition.
export default function App() {
  const sectionIds = useMemo(() => profile.navLinks.map((item) => item.toLowerCase()), [])
  const activeSection = useActiveSection(sectionIds)
  const [theme, setTheme] = useLocalStorage('theme', 'light')
  const [toastMessage, setToastMessage] = useState('')

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
  }, [theme])

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 transition-colors dark:bg-slate-950 dark:text-slate-100">
      <Navbar
        navLinks={profile.navLinks}
        activeSection={activeSection}
        onThemeToggle={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
        theme={theme}
      />
      <main>
        <Hero profile={profile} />
        <About about={profile.about} focuses={profile.focuses} />
        <Skills skills={profile.skills} />
        <Projects projects={profile.projects} />
        <Timeline
          education={profile.education}
          experience={profile.experience}
          certifications={profile.certifications}
        />
        <Contact
          contact={profile.contact}
          onSuccess={(message) => {
            setToastMessage(message)
            setTimeout(() => setToastMessage(''), 2500)
          }}
        />
      </main>
      <Footer name={profile.fullName} navLinks={profile.navLinks} />
      <Toast message={toastMessage} onClose={() => setToastMessage('')} />
    </div>
  )
}

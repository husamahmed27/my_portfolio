import { useState } from 'react'
import Button from './ui/Button'
import Container from './ui/Container'

// Sticky navbar with active section state, mobile menu, and theme toggle.
export default function Navbar({ navLinks, activeSection, onThemeToggle, theme }) {
  const [isOpen, setIsOpen] = useState(false)

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setIsOpen(false)
  }

  return (
    <header className="glass fixed inset-x-0 top-0 z-50 border-b border-slate-200/80 dark:border-slate-800">
      <Container className="py-3">
        <div className="flex items-center justify-between">
          <button
            className="text-sm font-semibold tracking-wide text-slate-900 dark:text-white"
            onClick={() => scrollTo('home')}
          >
            HC Portfolio
          </button>

          <nav className="hidden items-center gap-2 md:flex" aria-label="Main navigation">
            {navLinks.map((link) => {
              const id = link.toLowerCase()
              const isActive = activeSection === id
              return (
                <button
                  key={link}
                  onClick={() => scrollTo(id)}
                  className={`rounded-md px-3 py-2 text-sm transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                    isActive
                      ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-200'
                      : 'text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800'
                  }`}
                >
                  {link}
                </button>
              )
            })}
          </nav>

          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              onClick={onThemeToggle}
              className="px-2 py-2"
              aria-label="Toggle dark mode"
            >
              {theme === 'dark' ? '☀️' : '🌙'}
            </Button>

            <Button
              variant="ghost"
              className="px-2 py-2 md:hidden"
              aria-label="Toggle menu"
              onClick={() => setIsOpen((prev) => !prev)}
            >
              ☰
            </Button>
          </div>
        </div>

        {isOpen ? (
          <nav className="mt-3 flex flex-col gap-1 border-t border-slate-200 pt-3 md:hidden dark:border-slate-800" aria-label="Mobile navigation">
            {navLinks.map((link) => {
              const id = link.toLowerCase()
              return (
                <button
                  key={link}
                  onClick={() => scrollTo(id)}
                  className="rounded-md px-3 py-2 text-left text-sm text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  {link}
                </button>
              )
            })}
          </nav>
        ) : null}
      </Container>
    </header>
  )
}

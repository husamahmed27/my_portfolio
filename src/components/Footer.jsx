import Container from './ui/Container'

// Footer with quick links and technology note.
export default function Footer({ name, navLinks }) {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-slate-200 py-8 dark:border-slate-800">
      <Container className="flex flex-col gap-4 text-sm text-slate-600 dark:text-slate-300 md:flex-row md:items-center md:justify-between">
        <p>© {year} {name}</p>
        <div className="flex flex-wrap gap-3">
          {navLinks.map((link) => (
            <button
              key={link}
              onClick={() => document.getElementById(link.toLowerCase())?.scrollIntoView({ behavior: 'smooth' })}
              className="hover:text-blue-600 dark:hover:text-blue-300"
            >
              {link}
            </button>
          ))}
        </div>
        <p>Built with React + Tailwind</p>
      </Container>
    </footer>
  )
}

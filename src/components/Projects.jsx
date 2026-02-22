import Container from './ui/Container'
import SectionTitle from './ui/SectionTitle'
import Button from './ui/Button'

// Placeholder section for future projects without faking portfolio entries.
export default function Projects() {
  const cards = ['Coming Soon', 'Coming Soon', 'Coming Soon']

  return (
    <section id="projects" className="py-16">
      <Container>
        <SectionTitle title="Projects" subtitle="Projects will be added soon." />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((title, index) => (
            <article
              key={`${title}-${index}`}
              className="rounded-xl border border-dashed border-slate-300 bg-white p-5 shadow-sm dark:border-slate-700 dark:bg-slate-900"
            >
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{title}</h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                This space is reserved for a future project card with description and links.
              </p>
              <Button
                variant="secondary"
                className="mt-4"
                onClick={() => document.getElementById('project-note')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Add a project
              </Button>
            </article>
          ))}
        </div>

        <p
          id="project-note"
          className="mt-6 rounded-lg border border-blue-200 bg-blue-50 p-4 text-sm text-blue-700 dark:border-blue-900 dark:bg-blue-950/50 dark:text-blue-200"
        >
          To add projects, edit <code className="font-semibold">src/data/profile.js</code> and update the{' '}
          <code className="font-semibold">projects</code> array.
        </p>
      </Container>
    </section>
  )
}

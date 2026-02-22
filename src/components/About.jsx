import Container from './ui/Container'
import SectionTitle from './ui/SectionTitle'

// About narrative and current learning focus list.
export default function About({ about, focuses }) {
  return (
    <section id="about" className="py-16">
      <Container>
        <SectionTitle title="About Me" subtitle="A quick introduction and what I am currently learning." />
        <div className="grid gap-8 md:grid-cols-2">
          <p className="rounded-xl border border-slate-200 bg-white p-6 leading-relaxed text-slate-700 shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200">
            {about}
          </p>

          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Currently focusing on</h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-700 dark:text-slate-300">
              {focuses.map((focus) => (
                <li key={focus} className="flex items-start gap-2">
                  <span className="mt-1 text-blue-600">•</span>
                  <span>{focus}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  )
}

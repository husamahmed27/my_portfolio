import Container from './ui/Container'
import SectionTitle from './ui/SectionTitle'

// Clean stacked timeline for education and experience details.
export default function Timeline({ education, experience, certifications }) {
  const timelineItems = [...education, ...experience]

  return (
    <section id="education" className="py-16">
      <Container>
        <SectionTitle title="Education & Experience" subtitle="My current academic and professional journey." />

        <div className="relative mx-auto max-w-3xl space-y-4 before:absolute before:left-4 before:top-2 before:h-[calc(100%-1rem)] before:w-0.5 before:bg-blue-200 dark:before:bg-blue-900">
          {timelineItems.map((item, idx) => (
            <article
              key={`${item.title}-${idx}`}
              className="relative ml-10 rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
            >
              <span className="absolute -left-9 top-6 h-3 w-3 rounded-full bg-blue-600" aria-hidden />
              <p className="text-xs uppercase tracking-wide text-blue-600 dark:text-blue-300">{item.type}</p>
              <h3 className="mt-1 text-lg font-semibold text-slate-900 dark:text-white">{item.title}</h3>
              <p className="text-sm text-slate-600 dark:text-slate-300">{item.organization}</p>
              {item.subtitle ? <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{item.subtitle}</p> : null}
              <p className="mt-2 text-xs font-medium text-slate-500 dark:text-slate-400">{item.period}</p>
            </article>
          ))}
        </div>

        <div className="mt-8 rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Certifications</h3>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
            {certifications.length > 0 ? certifications.join(', ') : 'No certifications yet.'}
          </p>
        </div>
      </Container>
    </section>
  )
}

import Container from './ui/Container'
import SectionTitle from './ui/SectionTitle'
import Badge from './ui/Badge'

// Skill cards grouped by category with separate soft skills display.
export default function Skills({ skills }) {
  return (
    <section id="skills" className="py-16">
      <Container>
        <SectionTitle title="Skills" subtitle="Technical strengths and supportive soft skills." />

        <div className="grid gap-5 md:grid-cols-3">
          {skills.technical.map((category) => (
            <article
              key={category.title}
              className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
            >
              <h3 className="text-base font-semibold text-slate-900 dark:text-white">{category.title}</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {category.items.map((item) => (
                  <Badge key={item}>{item}</Badge>
                ))}
              </div>
            </article>
          ))}
        </div>

        <div className="mt-6 rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <h3 className="text-base font-semibold text-slate-900 dark:text-white">Soft Skills</h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {skills.soft.map((item) => (
              <span
                key={item}
                className="rounded-full border border-slate-300 px-3 py-1 text-xs text-slate-600 dark:border-slate-700 dark:text-slate-300"
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}

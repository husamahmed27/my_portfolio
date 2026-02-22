// Standardized heading and section intro text.
export default function SectionTitle({ title, subtitle }) {
  return (
    <div className="mb-8 text-center md:mb-10">
      <h2 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-white">{title}</h2>
      {subtitle ? (
        <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-600 dark:text-slate-300">{subtitle}</p>
      ) : null}
    </div>
  )
}

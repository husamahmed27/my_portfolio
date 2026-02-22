// Small badge chip used for skill tags.
export default function Badge({ children }) {
  return (
    <span className="rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700 dark:border-blue-900 dark:bg-blue-950/60 dark:text-blue-200">
      {children}
    </span>
  )
}

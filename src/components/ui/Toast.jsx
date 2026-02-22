// Lightweight toast/banner used after successful contact form submission.
export default function Toast({ message, onClose }) {
  if (!message) return null

  return (
    <div className="fixed bottom-4 right-4 z-[70] max-w-sm rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700 shadow-soft dark:border-emerald-700 dark:bg-emerald-900/60 dark:text-emerald-100">
      <div className="flex items-start justify-between gap-3">
        <p>{message}</p>
        <button
          type="button"
          onClick={onClose}
          className="text-emerald-700 transition hover:opacity-80 dark:text-emerald-100"
          aria-label="Close success message"
        >
          ✕
        </button>
      </div>
    </div>
  )
}

import { useState } from 'react'
import Container from './ui/Container'
import SectionTitle from './ui/SectionTitle'
import Button from './ui/Button'
import { validateContactForm } from '../utils/validators'

// Contact form with frontend validation and clipboard copy action.
export default function Contact({ contact, onSuccess }) {
  const [values, setValues] = useState({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState({})

  const onChange = (event) => {
    const { name, value } = event.target
    setValues((prev) => ({ ...prev, [name]: value }))
  }

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email)
      onSuccess('Email copied to clipboard.')
    } catch {
      const textArea = document.createElement('textarea')
      textArea.value = contact.email
      document.body.appendChild(textArea)
      textArea.select()
      document.execCommand('copy')
      document.body.removeChild(textArea)
      onSuccess('Email copied to clipboard.')
    }
  }

  const onSubmit = (event) => {
    event.preventDefault()
    const formErrors = validateContactForm(values)
    setErrors(formErrors)

    if (Object.keys(formErrors).length === 0) {
      onSuccess("Thanks! I'll get back to you soon.")
      setValues({ name: '', email: '', message: '' })
    }
  }

  const inputClass =
    'mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white'

  return (
    <section id="contact" className="py-16">
      <Container>
        <SectionTitle title="Contact" subtitle="Feel free to reach out for collaboration or learning opportunities." />

        <div className="grid gap-6 md:grid-cols-2">
          <form
            onSubmit={onSubmit}
            noValidate
            className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900"
          >
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-200">
              Name
              <input
                name="name"
                value={values.name}
                onChange={onChange}
                className={inputClass}
                aria-label="Name"
                required
              />
              {errors.name ? <span className="mt-1 block text-xs text-red-600">{errors.name}</span> : null}
            </label>

            <label className="mt-4 block text-sm font-medium text-slate-700 dark:text-slate-200">
              Email
              <input
                type="email"
                name="email"
                value={values.email}
                onChange={onChange}
                className={inputClass}
                aria-label="Email"
                required
              />
              {errors.email ? <span className="mt-1 block text-xs text-red-600">{errors.email}</span> : null}
            </label>

            <label className="mt-4 block text-sm font-medium text-slate-700 dark:text-slate-200">
              Message
              <textarea
                name="message"
                rows="4"
                value={values.message}
                onChange={onChange}
                className={inputClass}
                aria-label="Message"
                required
              />
              {errors.message ? <span className="mt-1 block text-xs text-red-600">{errors.message}</span> : null}
            </label>

            <Button type="submit" className="mt-5">
              Send Message
            </Button>
          </form>

          <aside className="space-y-4">
            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <h3 className="text-base font-semibold text-slate-900 dark:text-white">Email</h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{contact.email}</p>
              <Button variant="secondary" className="mt-3" onClick={copyEmail}>
                Copy Email
              </Button>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <h3 className="text-base font-semibold text-slate-900 dark:text-white">GitHub</h3>
              <a
                className="mt-2 inline-block text-sm text-blue-600 underline-offset-4 hover:underline dark:text-blue-300"
                href={contact.github}
                target="_blank"
                rel="noreferrer"
              >
                {contact.github}
              </a>
            </div>
          </aside>
        </div>
      </Container>
    </section>
  )
}

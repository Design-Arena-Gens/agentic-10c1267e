export const metadata = { title: 'Contact' }

export default function ContactPage() {
  return (
    <div className="space-y-6 max-w-2xl">
      <h1 className="section-title">Contact</h1>
      <p className="text-gray-600 dark:text-gray-300">
        I?m open to roles and collaborations. Email me or connect on LinkedIn.
      </p>
      <div className="card p-6 space-y-4">
        <div className="space-y-2">
          <div className="font-medium">Email</div>
          <a href="mailto:ml.engineer@example.com" className="text-brand-600 hover:text-brand-700">ml.engineer@example.com</a>
        </div>
        <div className="space-y-2">
          <div className="font-medium">LinkedIn</div>
          <a href="https://www.linkedin.com" target="_blank" rel="noreferrer" className="text-brand-600 hover:text-brand-700">/in/ml-engineer</a>
        </div>
        <div className="space-y-2">
          <div className="font-medium">GitHub</div>
          <a href="https://github.com" target="_blank" rel="noreferrer" className="text-brand-600 hover:text-brand-700">@ml-engineer</a>
        </div>
      </div>
    </div>
  )
}

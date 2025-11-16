export const metadata = { title: 'Publications' }

export default function PublicationsPage() {
  return (
    <div className="space-y-6">
      <h1 className="section-title">Publications</h1>
      <div className="prose-custom">
        <p>
          A short selection of talks, papers, and articles. Replace with your own.
        </p>
        <ul>
          <li>
            Efficient Fine-tuning of LLMs with LoRA in Production (2024)
          </li>
          <li>
            Scalable Vector Retrieval for Multi-Modal Search (2023)
          </li>
          <li>
            Online Learning for Real-time Personalization (2022)
          </li>
        </ul>
      </div>
    </div>
  )
}

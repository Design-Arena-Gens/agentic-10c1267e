import Link from 'next/link'
import { ProjectCard } from '../components/ProjectCard'
import { ThemeToggle } from '../components/ThemeToggle'
import { projects } from '../lib/data'

export default function HomePage() {
  return (
    <div className="space-y-12">
      <section className="grid gap-8 lg:grid-cols-3 items-center">
        <div className="lg:col-span-2 space-y-6">
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight">
            Building robust, production-grade Machine Learning systems
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl">
            I design, deploy, and scale ML solutions end-to-end ? from research and model training to MLOps, monitoring, and iterative improvement.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/projects" className="btn-primary">View Projects</Link>
            <Link href="/publications" className="inline-flex items-center gap-2 px-4 py-2 rounded-md border border-gray-300 dark:border-gray-700">Publications</Link>
            <Link href="/contact" className="inline-flex items-center gap-2 px-4 py-2">Contact</Link>
          </div>
        </div>
        <div className="justify-self-end">
          <ThemeToggle />
        </div>
      </section>

      <section className="space-y-6">
        <h2 className="section-title">Highlighted Projects</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.slice(0, 3).map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>
        <div>
          <Link href="/projects" className="text-brand-600 hover:text-brand-700 font-medium">See all projects ?</Link>
        </div>
      </section>

      <section className="grid lg:grid-cols-3 gap-6 card p-6">
        <div className="space-y-2">
          <h3 className="font-semibold text-xl">Core skills</h3>
          <ul className="list-disc pl-5 text-gray-700 dark:text-gray-300">
            <li>Deep Learning (PyTorch, TensorFlow), LLMs, CV, NLP</li>
            <li>MLOps (Docker, Kubernetes, Ray, MLflow, Weights & Biases)</li>
            <li>Serving & Infra (FastAPI, Triton, OpenAI API, vector DBs)</li>
          </ul>
        </div>
        <div className="space-y-2">
          <h3 className="font-semibold text-xl">Experience</h3>
          <p className="text-gray-700 dark:text-gray-300">
            5+ years shipping ML features to millions of users, improving key metrics with measurable impact.
          </p>
        </div>
        <div className="space-y-2">
          <h3 className="font-semibold text-xl">Interests</h3>
          <p className="text-gray-700 dark:text-gray-300">
            Applied LLMs, agent systems, retrieval, model evaluation, and efficient training.
          </p>
        </div>
      </section>
    </div>
  )
}

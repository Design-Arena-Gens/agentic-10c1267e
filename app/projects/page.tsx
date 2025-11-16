import { projects } from '../../lib/data'
import { ProjectCard } from '../../components/ProjectCard'

export const metadata = {
  title: 'Projects'
}

export default function ProjectsPage() {
  return (
    <div className="space-y-6">
      <h1 className="section-title">Projects</h1>
      <p className="text-gray-600 dark:text-gray-300 max-w-2xl">
        Selected machine learning projects demonstrating end-to-end delivery: data, training, evaluation, deployment, and monitoring.
      </p>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((p) => (
          <ProjectCard key={p.slug} project={p} />
        ))}
      </div>
    </div>
  )
}

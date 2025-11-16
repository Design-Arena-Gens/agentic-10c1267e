import Link from 'next/link'

export type Project = {
  slug: string
  title: string
  description: string
  tags: string[]
  href?: string
}

export function ProjectCard({ project }: { project: Project }) {
  return (
    <div className="card p-5 flex flex-col gap-3">
      <div className="flex-1">
        <h3 className="font-semibold text-lg">{project.title}</h3>
        <p className="text-sm text-gray-600 dark:text-gray-300">{project.description}</p>
      </div>
      <div className="flex flex-wrap gap-2">
        {project.tags.map((t) => (
          <span key={t} className="text-xs px-2 py-1 rounded-md bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300">{t}</span>
        ))}
      </div>
      <div>
        {project.href ? (
          <Link href={project.href} target="_blank" className="text-brand-600 hover:text-brand-700 text-sm font-medium">View ?</Link>
        ) : (
          <Link href={`/projects`} className="text-brand-600 hover:text-brand-700 text-sm font-medium">Details ?</Link>
        )}
      </div>
    </div>
  )
}

export function Footer() {
  return (
    <footer className="border-t border-gray-200 dark:border-gray-800 mt-12">
      <div className="container-responsive h-16 flex items-center justify-between text-sm text-gray-500">
        <p>? {new Date().getFullYear()} ML Engineer</p>
        <p>Built with Next.js ? Tailwind</p>
      </div>
    </footer>
  )
}

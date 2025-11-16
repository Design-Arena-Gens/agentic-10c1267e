import Link from 'next/link'

const links = [
  { href: '/', label: 'Home' },
  { href: '/projects', label: 'Projects' },
  { href: '/publications', label: 'Publications' },
  { href: '/contact', label: 'Contact' },
]

export function Navbar() {
  return (
    <header className="border-b border-gray-200 dark:border-gray-800">
      <div className="container-responsive h-16 flex items-center justify-between">
        <Link href="/" className="font-semibold">ML Engineer</Link>
        <nav className="flex items-center gap-5 text-sm">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="hover:text-brand-700 text-gray-700 dark:text-gray-300">
              {l.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  )
}

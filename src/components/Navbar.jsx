import { useState } from 'react'

const links = [
  { label: 'Beranda', href: '#beranda' },
  { label: 'Menu', href: '#menu' },
  { label: 'Tentang', href: '#tentang' },
  { label: 'Kontak', href: '#kontak' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-cream/90 backdrop-blur border-b border-coffee-light/30">
      <nav className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
        <a href="#beranda" className="text-2xl font-bold text-coffee-dark">
          ☕ Ngopi<span className="text-coffee">.</span>
        </a>

        {/* Menu desktop */}
        <ul className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-coffee-dark/80 hover:text-coffee font-medium transition-colors"
              >
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#menu"
              className="bg-coffee text-cream px-5 py-2 rounded-full font-medium hover:bg-coffee-dark transition-colors"
            >
              Pesan Sekarang
            </a>
          </li>
        </ul>

        {/* Tombol mobile */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-coffee-dark text-2xl"
          aria-label="Buka menu"
        >
          {open ? '✕' : '☰'}
        </button>
      </nav>

      {/* Menu mobile */}
      {open && (
        <ul className="md:hidden bg-cream border-t border-coffee-light/30 px-4 py-3 space-y-2">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className="block py-2 text-coffee-dark/80 hover:text-coffee font-medium"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  )
}

import { useState } from 'react'
import { menuItems, kategoriList } from '../data/menu'
import MenuCard from './MenuCard'

export default function Menu({ onAdd }) {
  const [aktif, setAktif] = useState('Semua')

  const items =
    aktif === 'Semua'
      ? menuItems
      : menuItems.filter((m) => m.kategori === aktif)

  return (
    <section id="menu" className="bg-cream py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-coffee-dark">
            Menu Favorit
          </h2>
          <p className="text-coffee-dark/60 mt-2">
            Pilih menu kesukaanmu hari ini.
          </p>
        </div>

        {/* Filter kategori */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {kategoriList.map((k) => (
            <button
              key={k}
              onClick={() => setAktif(k)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-colors ${
                aktif === k
                  ? 'bg-coffee text-cream'
                  : 'bg-white text-coffee-dark hover:bg-coffee-light/30'
              }`}
            >
              {k}
            </button>
          ))}
        </div>

        {/* Grid menu */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((item) => (
            <MenuCard key={item.id} item={item} onAdd={onAdd} />
          ))}
        </div>
      </div>
    </section>
  )
}

import { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Menu from './components/Menu'
import About from './components/About'
import Footer from './components/Footer'

export default function App() {
  const [keranjang, setKeranjang] = useState([])

  const tambahKeranjang = (item) => {
    setKeranjang((prev) => [...prev, item])
  }

  const totalHarga = keranjang.reduce((sum, item) => sum + item.harga, 0)

  return (
    <div className="font-sans text-coffee-dark">
      <Navbar />
      <main>
        <Hero />
        <Menu onAdd={tambahKeranjang} />
        <About />
      </main>
      <Footer />

      {/* Indikator keranjang melayang */}
      {keranjang.length > 0 && (
        <div className="fixed bottom-5 right-5 z-50 bg-coffee text-cream rounded-2xl shadow-lg px-5 py-4 flex items-center gap-4">
          <div>
            <p className="text-sm">🛒 {keranjang.length} item</p>
            <p className="font-bold">
              Rp {totalHarga.toLocaleString('id-ID')}
            </p>
          </div>
          <button
            onClick={() => setKeranjang([])}
            className="bg-cream text-coffee text-sm font-medium px-3 py-2 rounded-full hover:bg-white transition-colors"
          >
            Reset
          </button>
        </div>
      )}
    </div>
  )
}

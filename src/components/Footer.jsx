export default function Footer() {
  return (
    <footer id="kontak" className="bg-coffee-dark text-cream">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 grid sm:grid-cols-3 gap-8">
        <div>
          <h3 className="text-xl font-bold mb-3">☕ Ngopi.</h3>
          <p className="text-cream/70 text-sm">
            Tempat ngopi favoritmu. Hangat, nyaman, dan penuh cerita.
          </p>
        </div>
        <div>
          <h4 className="font-semibold mb-3">Kontak</h4>
          <ul className="space-y-2 text-sm text-cream/70">
            <li>📍 Jl. Kopi No. 17, Jakarta</li>
            <li>📞 0812-3456-7890</li>
            <li>✉️ halo@ngopi.id</li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-3">Jam Buka</h4>
          <ul className="space-y-2 text-sm text-cream/70">
            <li>Senin - Jumat: 07.00 - 22.00</li>
            <li>Sabtu - Minggu: 08.00 - 23.00</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-cream/20 py-4 text-center text-sm text-cream/60">
        © 2026 Ngopi Coffee Shop. Dibuat untuk tugas praktikum.
      </div>
    </footer>
  )
}

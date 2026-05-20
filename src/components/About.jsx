const fitur = [
  { emoji: '🌱', judul: 'Biji Pilihan', teks: 'Biji arabika lokal yang dipanggang segar.' },
  { emoji: '⏱️', judul: 'Cepat & Hangat', teks: 'Pesanan siap dalam hitungan menit.' },
  { emoji: '💚', judul: 'Ramah Lingkungan', teks: 'Cup dan sedotan ramah lingkungan.' },
]

export default function About() {
  return (
    <section id="tentang" className="bg-white py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-3xl md:text-4xl font-bold text-coffee-dark">
            Tentang Ngopi
          </h2>
          <p className="mt-4 text-coffee-dark/70 leading-relaxed">
            Ngopi lahir dari kecintaan kami pada kopi dan kebersamaan. Kami
            percaya secangkir kopi yang baik mampu mengubah suasana hati dan
            mendekatkan orang. Sejak 2020, kami menyajikan kopi berkualitas
            dengan suasana hangat dan nyaman.
          </p>
          <div className="mt-8 grid grid-cols-3 gap-4 text-center">
            <div>
              <p className="text-2xl font-bold text-coffee">5K+</p>
              <p className="text-sm text-coffee-dark/60">Pelanggan</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-coffee">20+</p>
              <p className="text-sm text-coffee-dark/60">Menu</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-coffee">4.9</p>
              <p className="text-sm text-coffee-dark/60">Rating</p>
            </div>
          </div>
        </div>

        <div className="grid gap-4">
          {fitur.map((f) => (
            <div
              key={f.judul}
              className="flex items-start gap-4 bg-cream rounded-xl p-5"
            >
              <span className="text-3xl">{f.emoji}</span>
              <div>
                <h3 className="font-semibold text-coffee-dark">{f.judul}</h3>
                <p className="text-sm text-coffee-dark/60">{f.teks}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

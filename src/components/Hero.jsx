export default function Hero() {
  return (
    <section
      id="beranda"
      className="bg-gradient-to-b from-cream to-coffee-light/20"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 md:py-24 grid md:grid-cols-2 gap-10 items-center">
        <div className="text-center md:text-left">
          <span className="inline-block bg-coffee-light/30 text-coffee-dark px-4 py-1 rounded-full text-sm font-medium mb-4">
            Kopi segar setiap hari
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-coffee-dark leading-tight">
            Mulai harimu <br /> dengan secangkir{' '}
            <span className="text-coffee">Ngopi</span>
          </h1>
          <p className="mt-5 text-coffee-dark/70 text-lg max-w-md mx-auto md:mx-0">
            Biji kopi pilihan, diseduh dengan cinta. Temukan ketenangan di
            tengah hari yang sibuk.
          </p>
          <div className="mt-8 flex flex-wrap gap-4 justify-center md:justify-start">
            <a
              href="#menu"
              className="bg-coffee text-cream px-7 py-3 rounded-full font-medium hover:bg-coffee-dark transition-colors"
            >
              Lihat Menu
            </a>
            <a
              href="#tentang"
              className="border-2 border-coffee text-coffee px-7 py-3 rounded-full font-medium hover:bg-coffee hover:text-cream transition-colors"
            >
              Tentang Kami
            </a>
          </div>
        </div>

        <div className="flex justify-center">
          <div className="text-[10rem] md:text-[14rem] leading-none drop-shadow-xl">
            ☕
          </div>
        </div>
      </div>
    </section>
  )
}

const formatRupiah = (angka) =>
  'Rp ' + angka.toLocaleString('id-ID')

export default function MenuCard({ item, onAdd }) {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all border border-coffee-light/20">
      <div className="text-5xl mb-4">{item.emoji}</div>
      <div className="flex items-start justify-between gap-2">
        <h3 className="text-lg font-semibold text-coffee-dark">{item.nama}</h3>
        <span className="text-xs bg-cream text-coffee px-2 py-1 rounded-full whitespace-nowrap">
          {item.kategori}
        </span>
      </div>
      <p className="text-sm text-coffee-dark/60 mt-2 min-h-[40px]">{item.desc}</p>
      <div className="flex items-center justify-between mt-4">
        <span className="font-bold text-coffee">{formatRupiah(item.harga)}</span>
        <button
          onClick={() => onAdd(item)}
          className="bg-coffee text-cream text-sm px-4 py-2 rounded-full hover:bg-coffee-dark transition-colors"
        >
          + Tambah
        </button>
      </div>
    </div>
  )
}

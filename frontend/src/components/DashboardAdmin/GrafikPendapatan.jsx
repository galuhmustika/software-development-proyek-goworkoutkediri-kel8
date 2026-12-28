
import { useState } from 'react'

const pilihanFilter = ['Mingguan', 'Bulanan', 'Tahunan']

const formatRupiah = (nilai) => {
  const jumlah = Number(nilai) || 0

  if (jumlah >= 1000000) {
    return `Rp${(jumlah / 1000000).toLocaleString('id-ID', {
      maximumFractionDigits: 1,
    })} jt`
  }

  if (jumlah >= 1000) {
    return `Rp${(jumlah / 1000).toLocaleString('id-ID', {
      maximumFractionDigits: 1,
    })} rb`
  }

  return `Rp${jumlah.toLocaleString('id-ID')}`
}

function GrafikPendapatan({
  totalPendapatan = 0,
  pendapatanBulanIni = 0,
}) {
  const [filter, setFilter] = useState('Bulanan')

  const indexFilter = pilihanFilter.indexOf(filter)

  // NILAI PENDAPATAN DARI BACKEND
  const total =
    filter === 'Bulanan'
      ? Number(pendapatanBulanIni) || 0
      : Number(totalPendapatan) || 0

  // BELUM ADA DATA RINCIAN GRAFIK DARI BACKEND
  const belumAdaDataGrafik = true

  return (
    <div className="animate-[fadeUp_0.7s_ease-out_0.15s_both]">

      {/* KARTU GRAFIK */}
      <section className="gwo-card group rounded-2xl border border-[#292929] bg-[#171717] p-5 transition-all duration-300 hover:border-[#F01E2C]/60 hover:bg-[#1F1718] hover:shadow-lg hover:shadow-[#F01E2C]/10">

        {/* HEADER */}
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="text-sm font-semibold text-white transition-all duration-300 group-hover:translate-x-1">
              Grafik Pendapatan
            </h2>
          </div>

          {/* FILTER */}
          <div className="relative grid grid-cols-3 rounded-lg border border-[#303030] bg-[#202020] p-1">

            <div
              className="absolute bottom-1 left-1 top-1 w-[calc((100%-8px)/3)] rounded-md bg-fit-red shadow-md transition-transform duration-300 ease-in-out"
              style={{
                transform: `translateX(${indexFilter * 100}%)`,
              }}
            />

            {pilihanFilter.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setFilter(item)}
                className={`gwo-button relative z-10 rounded-md px-2 py-1.5 text-[10px] transition-colors duration-300 sm:px-2.5 ${
                  filter === item
                    ? 'font-medium text-white'
                    : 'text-[#888888] hover:text-white'
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        {/* TOTAL PENDAPATAN */}
        <div className="mb-3 mt-3">
          <p className="text-[11px] text-[#888888] transition-transform duration-300 group-hover:translate-x-1">
            {filter === 'Bulanan'
              ? 'Pendapatan bulan ini'
              : 'Total pendapatan keseluruhan'}
          </p>

          <h3
            key={filter}
            className="mt-1 animate-[fadeUp_0.35s_ease-out_both] text-xl font-bold text-white transition-transform duration-300 group-hover:translate-x-1"
          >
            {formatRupiah(total)}
          </h3>

          <p className="mt-1 text-[10px] text-[#777777] transition-transform duration-300 group-hover:translate-x-1">
            Data dari backend
          </p>
        </div>

        {/* AREA GRAFIK */}
        <div className="flex h-[185px] flex-col items-center justify-center rounded-xl border border-dashed border-[#303030] bg-[#141414] px-5 text-center">

          <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-fit-red/10 text-fit-red">
            <span className="text-xl">↗</span>
          </div>

          <p className="text-xs font-medium text-[#B8B8B8]">
            Data grafik belum tersedia
          </p>

          <p className="mt-1 max-w-xs text-[10px] leading-relaxed text-[#777777]">
            Backend belum menyediakan rincian pendapatan
            {` ${filter.toLowerCase()}`}.
            Grafik akan ditampilkan setelah endpoint menyediakan datanya.
          </p>
        </div>

        {/* KETERANGAN */}
        <div className="mt-4 flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-fit-red transition-transform duration-300 group-hover:scale-125" />

          <span className="text-[10px] text-[#888888] transition-transform duration-300 group-hover:translate-x-1">
            Ringkasan pendapatan
          </span>
        </div>

      </section>
    </div>
  )
}

export default GrafikPendapatan

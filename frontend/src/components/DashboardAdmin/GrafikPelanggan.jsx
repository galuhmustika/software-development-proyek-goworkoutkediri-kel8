import { useState } from 'react'
const dataPelanggan = {
  Mingguan: [
    { label: 'Sen', jumlah: 3 },
    { label: 'Sel', jumlah: 5 },
    { label: 'Rab', jumlah: 4 },
    { label: 'Kam', jumlah: 6 },
    { label: 'Jum', jumlah: 7 },
    { label: 'Sab', jumlah: 9 },
    { label: 'Min', jumlah: 5 },
  ],
  Bulanan: [
    { label: 'M1', jumlah: 9 },
    { label: 'M2', jumlah: 14 },
    { label: 'M3', jumlah: 11 },
    { label: 'M4', jumlah: 14 },
  ],
  Tahunan: [
    { label: 'Jan', jumlah: 22 },
    { label: 'Feb', jumlah: 28 },
    { label: 'Mar', jumlah: 32 },
    { label: 'Apr', jumlah: 25 },
    { label: 'Mei', jumlah: 35 },
    { label: 'Jun', jumlah: 40 },
    { label: 'Jul', jumlah: 38 },
    { label: 'Agu', jumlah: 45 },
    { label: 'Sep', jumlah: 42 },
    { label: 'Okt', jumlah: 50 },
    { label: 'Nov', jumlah: 46 },
    { label: 'Des', jumlah: 55 },
  ],
}

const pilihanFilter = ['Mingguan', 'Bulanan', 'Tahunan']

function GrafikPelanggan() {
  const [filter, setFilter] = useState('Bulanan')

  const indexFilter = pilihanFilter.indexOf(filter)

  const data = dataPelanggan[filter]
  const total = data.reduce((sum, item) => sum + item.jumlah, 0)
  const maxJumlah = Math.max(...data.map((item) => item.jumlah))

  return (
    // WRAPPER ANIMASI MASUK
    <div className="animate-[fadeUp_0.7s_ease-out_0.25s_both]">

      {/* KARTU GRAFIK */}
      <section className="gwo-card group rounded-2xl border border-[#292929] bg-[#171717] p-5 transition-all duration-300 hover:border-[#F01E2C]/60 hover:bg-[#1F1718] hover:shadow-lg hover:shadow-[#F01E2C]/10">

        {/* HEADER */}
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="text-sm font-semibold text-white transition-all duration-300 group-hover:translate-x-1">
              Grafik Pelanggan
            </h2>
          </div>

          {/* FILTER */}
          <div className="relative grid grid-cols-3 rounded-lg border border-[#303030] bg-[#202020] p-1">

            {/* BACKGROUND FILTER AKTIF */}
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

        {/* TOTAL PELANGGAN */}
        <div className="mb-3 mt-3">
          <p className="text-[11px] text-[#888888] transition-transform duration-300 group-hover:translate-x-1">
            Total pelanggan · {filter}
          </p>

          <h3
            key={filter}
            className="mt-1 animate-[fadeUp_0.35s_ease-out_both] text-xl font-bold text-white transition-transform duration-300 group-hover:translate-x-1"
          >
            {total.toLocaleString('id-ID')} Pelanggan
          </h3>

          <p className="mt-1 text-[10px] text-[#777777] transition-transform duration-300 group-hover:translate-x-1">
            Data contoh
          </p>
        </div>

        {/* GRAFIK BATANG */}
        <div
          className="flex h-[185px] items-end justify-between gap-2 px-1 sm:gap-4"
          role="img"
          aria-label={`Grafik jumlah pelanggan ${filter.toLowerCase()}`}
        >
          {data.map((item, index) => {
            const tinggi = (item.jumlah / (maxJumlah * 1.2)) * 115

            return (
              <div
                key={`${filter}-${item.label}`}
                className="group/bar flex h-full min-w-0 flex-1 flex-col items-center justify-end"
              >
                {/* NILAI DI ATAS BATANG */}
                <span
                  key={`${filter}-${item.jumlah}`}
                  className="mb-2 animate-[fadeUp_0.35s_ease-out_both] text-[10px] font-medium text-[#AAAAAA] transition-colors duration-300 group-hover/bar:text-white"
                >
                  {item.jumlah}
                </span>

                {/* BATANG */}
                <div className="flex h-[115px] w-full items-end justify-center">
                  <div
                    style={{
                      height: `${tinggi}px`,
                      animationDelay: `${index * 50}ms`,
                    }}
                    className="w-full max-w-[42px] animate-[fadeUp_0.6s_ease-out_both] rounded-t-md bg-fit-red/70 transition-all duration-500 ease-out group-hover/bar:bg-fit-red group-hover/bar:shadow-lg group-hover/bar:shadow-[#F01E2C]/20"
                  />
                </div>

                {/* LABEL */}
                <span className="mt-3 text-[10px] text-[#888888] transition-colors duration-300 group-hover/bar:text-white">
                  {item.label}
                </span>
              </div>
            )
          })}
        </div>

        {/* KETERANGAN */}
        <div className="mt-2 flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-fit-red transition-transform duration-300 group-hover:scale-125" />

          <span className="text-[10px] text-[#888888] transition-transform duration-300 group-hover:translate-x-1">
            Pelanggan {filter.toLowerCase()}
          </span>
        </div>

      </section>
    </div>
  )
}

export default GrafikPelanggan

import { useState } from 'react'

const dataPendapatan = {
  Mingguan: [
    { label: 'Sen', nilai: 120000 },
    { label: 'Sel', nilai: 180000 },
    { label: 'Rab', nilai: 150000 },
    { label: 'Kam', nilai: 220000 },
    { label: 'Jum', nilai: 190000 },
    { label: 'Sab', nilai: 280000 },
    { label: 'Min', nilai: 250000 },
  ],
  Bulanan: [
    { label: 'M1', nilai: 450000 },
    { label: 'M2', nilai: 620000 },
    { label: 'M3', nilai: 580000 },
    { label: 'M4', nilai: 800000 },
  ],
  Tahunan: [
    { label: 'Jan', nilai: 1200000 },
    { label: 'Feb', nilai: 1500000 },
    { label: 'Mar', nilai: 1800000 },
    { label: 'Apr', nilai: 1600000 },
    { label: 'Mei', nilai: 2100000 },
    { label: 'Jun', nilai: 2450000 },
    { label: 'Jul', nilai: 2200000 },
    { label: 'Agu', nilai: 2800000 },
    { label: 'Sep', nilai: 2600000 },
    { label: 'Okt', nilai: 3100000 },
    { label: 'Nov', nilai: 2900000 },
    { label: 'Des', nilai: 3500000 },
  ],
}

const pilihanFilter = ['Mingguan', 'Bulanan', 'Tahunan']

const formatRupiah = (nilai) => {
  if (nilai >= 1000000) {
    return `Rp${(nilai / 1000000).toLocaleString('id-ID', {
      maximumFractionDigits: 1,
    })} jt`
  }

  return `Rp${(nilai / 1000).toLocaleString('id-ID')} rb`
}

function GrafikPendapatan() {
  const [filter, setFilter] = useState('Bulanan')

  const indexFilter = pilihanFilter.indexOf(filter)

  const data = dataPendapatan[filter]
  const total = data.reduce((sum, item) => sum + item.nilai, 0)
  const maxNilai = Math.max(...data.map((item) => item.nilai)) * 1.2

  const lebar = 1200
  const jarak = data.length > 1 ? 1140 / (data.length - 1) : 0

  const titik = data.map((item, index) => ({
    x: 30 + index * jarak,
    y: 155 - (item.nilai / maxNilai) * 125,
    ...item,
  }))

  const garis = titik.map((item) => `${item.x},${item.y}`).join(' ')
  const area = `30,165 ${garis} ${titik[titik.length - 1].x},165`

  return (
    // WRAPPER ANIMASI MASUK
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

        {/* TOTAL PENDAPATAN */}
        <div className="mb-3 mt-3">
          <p className="text-[11px] text-[#888888] transition-transform duration-300 group-hover:translate-x-1">
            Total pendapatan · {filter}
          </p>

          <h3
            key={filter}
            className="mt-1 animate-[fadeUp_0.35s_ease-out_both] text-xl font-bold text-white transition-transform duration-300 group-hover:translate-x-1"
          >
            {formatRupiah(total)}
          </h3>

          <p className="mt-1 text-[10px] text-[#777777] transition-transform duration-300 group-hover:translate-x-1">
            Data contoh
          </p>
        </div>

        {/* GRAFIK */}
        <svg
          viewBox={`0 0 ${lebar} 205`}
          className="h-[185px] w-full"
          role="img"
          aria-label={`Grafik pendapatan ${filter.toLowerCase()}`}
        >
          <defs>
            <linearGradient
              id="pendapatanArea"
              x1="0"
              y1="0"
              x2="0"
              y2="1"
            >
              <stop offset="0%" stopColor="#F01E2C" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#F01E2C" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* GARIS HORIZONTAL */}
          {[30, 75, 120, 165].map((y) => (
            <line
              key={y}
              x1="30"
              y1={y}
              x2="1170"
              y2={y}
              stroke="#303030"
              strokeDasharray="4 5"
            />
          ))}

          {/* AREA GRAFIK */}
          <polygon
            points={area}
            fill="url(#pendapatanArea)"
          />

          {/* GARIS GRAFIK */}
          <polyline
            points={garis}
            fill="none"
            stroke="#F01E2C"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* TITIK DAN LABEL */}
          {titik.map((item) => (
            <g key={item.label}>
              <circle
                cx={item.x}
                cy={item.y}
                r="5"
                fill="#171717"
                stroke="#F01E2C"
                strokeWidth="3"
                className="transition-all duration-300"
              />

              <text
                x={item.x}
                y="195"
                textAnchor="middle"
                fill="#888888"
                fontSize={data.length > 7 ? '24' : '28'}
                className="transition-colors duration-300"
              >
                {item.label}
              </text>
            </g>
          ))}
        </svg>

        {/* KETERANGAN */}
        <div className="mt-2 flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-fit-red transition-transform duration-300 group-hover:scale-125" />

          <span className="text-[10px] text-[#888888] transition-transform duration-300 group-hover:translate-x-1">
            Pendapatan {filter.toLowerCase()}
          </span>
        </div>

      </section>
    </div>
  )
}

export default GrafikPendapatan


import { useMemo } from 'react'
import { FiTrendingUp } from 'react-icons/fi'

function formatRupiah(nilai) {
  return Number(nilai || 0).toLocaleString('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  })
}

function GrafikPendapatan({ data = [] }) {
  const grafikData = useMemo(() => {
    const hasil = {}

    data.forEach((item) => {
      if (item.status !== 'Lunas') return

      const label = item.tanggal.slice(5, 10)
      hasil[label] = (hasil[label] || 0) + Number(item.jumlah || 0)
    })

    return Object.entries(hasil)
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([label, nilai]) => ({ label, nilai }))
  }, [data])

  const total = grafikData.reduce((sum, item) => sum + item.nilai, 0)
  const nilaiMaksimum = Math.max(...grafikData.map((item) => item.nilai), 1)

  const titik = grafikData.map((item, index) => {
    const x =
      grafikData.length <= 1
        ? 50
        : 35 + (index / (grafikData.length - 1)) * 730

    const y = 175 - (item.nilai / nilaiMaksimum) * 125

    return `${x},${y}`
  }).join(' ')

  return (
    <div className="gwo-card space-y-5 rounded-2xl border border-[#292929] bg-[#171717] p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-base font-semibold text-white">
            Grafik Pendapatan
          </h3>
          <p className="mt-1 text-xs text-[#888888]">
            Pergerakan pendapatan berdasarkan tanggal.
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-lg bg-[#F01E2C]/10 px-3 py-2 text-xs text-[#F01E2C]">
          <FiTrendingUp size={15} />
          Pendapatan lunas
        </div>
      </div>

      <div>
        <p className="text-xs text-[#888888]">Total pendapatan lunas</p>
        <p className="mt-1 text-xl font-bold text-white sm:text-2xl">
          {formatRupiah(total)}
        </p>
      </div>

      <div className="w-full overflow-hidden">
        {grafikData.length > 0 ? (
          <svg
            viewBox="0 0 800 230"
            className="h-auto w-full"
            role="img"
            aria-label="Grafik pendapatan berdasarkan tanggal"
          >
            {[50, 90, 130, 175].map((y) => (
              <line
                key={y}
                x1="25"
                y1={y}
                x2="775"
                y2={y}
                stroke="#303030"
                strokeDasharray="4 5"
              />
            ))}

            <polyline
              points={`35,175 ${titik} 765,175`}
              fill="rgba(240,30,44,0.10)"
              stroke="none"
            />

            <polyline
              points={titik}
              fill="none"
              stroke="#F01E2C"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {grafikData.map((item, index) => {
              const x =
                grafikData.length <= 1
                  ? 50
                  : 35 + (index / (grafikData.length - 1)) * 730

              const y = 175 - (item.nilai / nilaiMaksimum) * 125

              return (
                <g key={item.label}>
                  <circle
                    cx={x}
                    cy={y}
                    r="5"
                    fill="#F01E2C"
                    stroke="#171717"
                    strokeWidth="2"
                  />
                  <text
                    x={x}
                    y="205"
                    fill="#888888"
                    fontSize="11"
                    textAnchor="middle"
                  >
                    {item.label}
                  </text>
                </g>
              )
            })}
          </svg>
        ) : (
          <div className="flex h-44 items-center justify-center text-sm text-[#777777]">
            Belum ada data pendapatan pada periode ini.
          </div>
        )}
      </div>
    </div>
  )
}

export default GrafikPendapatan

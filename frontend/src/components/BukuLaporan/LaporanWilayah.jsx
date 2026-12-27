
import { useMemo } from 'react'
import { FiMapPin, FiUsers } from 'react-icons/fi'

function LaporanWilayah({ data = [] }) {
  // Mengelompokkan pelanggan berdasarkan kecamatan
  const hasil = useMemo(() => {
    const daftar = {}

    data.forEach((item) => {
      const namaWilayah =
        item.kecamatan ||
        item.kelurahan ||
        item.wilayah ||
        ''

      const wilayah = String(namaWilayah).trim()

      if (!wilayah) return

      daftar[wilayah] = (daftar[wilayah] || 0) + 1
    })

    return Object.entries(daftar)
      .map(([nama, jumlah]) => ({
        nama,
        jumlah,
      }))
      .sort((a, b) => b.jumlah - a.jumlah)
  }, [data])

  const total = hasil.reduce(
    (sum, item) => sum + item.jumlah,
    0,
  )

  const jumlahWilayahAktif = hasil.length

  const wilayahTerbanyak =
    hasil.length > 0 ? hasil[0].nama : '-'

  const nilaiMaksimum = Math.max(
    ...hasil.map((item) => item.jumlah),
    1,
  )

  return (
    <section className="space-y-4 animate-[fadeUp_0.4s_ease-out_both]">

      {/* JUDUL */}
      <div>
        <h2 className="text-lg font-bold text-white sm:text-xl">
          Laporan Wilayah
        </h2>

        <p className="mt-1 text-xs text-[#888888]">
          Distribusi pelanggan berdasarkan wilayah alamat latihan.
        </p>
      </div>

      {/* RINGKASAN WILAYAH */}
      <div className="grid grid-cols-2 gap-3 sm:gap-4">

        {/* JUMLAH WILAYAH */}
        <div className="gwo-card group min-w-0 rounded-2xl border border-[#292929] bg-[#171717] p-3 transition-all duration-300 hover:border-blue-500/30 sm:p-5">
          <div className="flex items-center justify-between gap-2 sm:gap-3">
            <div className="min-w-0">
              <p className="text-[10px] leading-snug text-[#888888] sm:text-xs">
                Jumlah Wilayah
              </p>

              <h3 className="mt-2 text-xl font-bold text-white transition-colors duration-300 group-hover:text-blue-400 sm:text-2xl">
                {jumlahWilayahAktif}
              </h3>
            </div>

            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400 transition-transform duration-300 group-hover:scale-110 sm:h-11 sm:w-11">
              <FiUsers size={19} />
            </div>
          </div>
        </div>

        {/* WILAYAH TERBANYAK */}
        <div className="gwo-card group min-w-0 rounded-2xl border border-[#292929] bg-[#171717] p-3 transition-all duration-300 hover:border-green-500/30 sm:p-5">
          <div className="flex items-center justify-between gap-2 sm:gap-3">
            <div className="min-w-0">
              <p className="text-[10px] leading-snug text-[#888888] sm:text-xs">
                Wilayah Terbanyak
              </p>

              <h3 className="mt-2 truncate text-base font-bold text-white transition-colors duration-300 group-hover:text-green-400 sm:text-2xl">
                {wilayahTerbanyak}
              </h3>
            </div>

            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-green-500/10 text-green-400 transition-transform duration-300 group-hover:scale-110 sm:h-11 sm:w-11">
              <FiMapPin size={19} />
            </div>
          </div>
        </div>
      </div>

      {/* SEBARAN PELANGGAN */}
      <div className="gwo-card space-y-5 rounded-2xl border border-[#292929] bg-[#171717] p-4 sm:p-6">

        {/* HEADER SEBARAN */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F01E2C]/10 text-[#F01E2C]">
              <FiMapPin size={20} />
            </div>

            <div className="min-w-0">
              <h3 className="text-sm font-semibold text-white">
                Sebaran Pelanggan
              </h3>

              <p className="mt-1 text-xs text-[#888888]">
                Berdasarkan wilayah dari data pelanggan.
              </p>
            </div>
          </div>

          {/* TOTAL PELANGGAN */}
          <div className="rounded-lg bg-[#101010] px-3 py-2">
            <p className="text-[10px] text-[#888888]">
              Total pelanggan
            </p>

            <p className="text-lg font-bold text-white">
              {total}
            </p>
          </div>
        </div>

        {/* GRAFIK SEBARAN */}
        {hasil.length > 0 ? (
          <div className="space-y-5">
            {hasil.map((item, index) => {
              const persentase = total
                ? (item.jumlah / total) * 100
                : 0

              return (
                <div key={item.nama} className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex min-w-0 items-center gap-2">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#252525] text-xs text-[#B8B8B8]">
                        {index + 1}
                      </span>

                      <span className="truncate text-xs font-medium text-white sm:text-sm">
                        {item.nama}
                      </span>
                    </div>

                    <div className="shrink-0 text-right">
                      <span className="text-xs font-semibold text-white">
                        {item.jumlah} pelanggan
                      </span>

                      <span className="ml-2 text-[10px] text-[#888888]">
                        {persentase.toFixed(1)}%
                      </span>
                    </div>
                  </div>

                  {/* PROGRESS BAR */}
                  <div className="h-2.5 overflow-hidden rounded-full bg-[#292929]">
                    <div
                      className="h-full rounded-full bg-[#F01E2C] transition-all duration-700 ease-out"
                      style={{
                        width: `${(item.jumlah / nilaiMaksimum) * 100}%`,
                      }}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        ) : (
          <div className="py-8 text-center">
            <FiMapPin
              size={28}
              className="mx-auto mb-3 text-[#555555]"
            />

            <p className="text-sm text-[#B8B8B8]">
              Belum ada data wilayah.
            </p>

            <p className="mt-1 text-xs text-[#777777]">
              Data wilayah akan ditampilkan jika alamat pelanggan tersedia.
            </p>
          </div>
        )}
      </div>
    </section>
  )
}

export default LaporanWilayah

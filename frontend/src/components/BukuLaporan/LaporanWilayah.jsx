
import { FiMapPin, FiUsers } from 'react-icons/fi'

function LaporanWilayah({ data = [] }) {
  const daftarWilayah = ['Mojoroto', 'Kota', 'Pesantren']

  const hasil = daftarWilayah.map((wilayah) => ({
    nama: wilayah,
    jumlah: data.filter(
      (item) => item.kecamatan === wilayah,
    ).length,
  }))

  const total = hasil.reduce(
    (sum, item) => sum + item.jumlah,
    0,
  )

  const nilaiMaksimum = Math.max(
    ...hasil.map((item) => item.jumlah),
    1,
  )

  const jumlahWilayahAktif = hasil.filter(
    (item) => item.jumlah > 0,
  ).length

  const wilayahTerbanyak = total
    ? hasil.reduce((a, b) =>
        a.jumlah >= b.jumlah ? a : b,
      ).nama
    : '-'

  return (
    <section className="space-y-4 animate-[fadeUp_0.4s_ease-out_both]">

      {/* JUDUL */}
      <div>
        <h2 className="text-lg font-bold text-white sm:text-xl">
          Laporan Wilayah
        </h2>

        <p className="mt-1 text-xs text-[#888888]">
          Distribusi pelanggan berdasarkan kecamatan.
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

            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3 sm:h-11 sm:w-11">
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

            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-green-500/10 text-green-400 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3 sm:h-11 sm:w-11">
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
                Berdasarkan data kecamatan.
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
                      Kecamatan {item.nama}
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
                      width: `${persentase}%`,
                    }}
                  />
                </div>

              </div>
            )
          })}

          {/* DATA KOSONG */}
          {total === 0 && (
            <div className="py-8 text-center text-xs text-[#777777]">
              Belum ada data wilayah pada periode ini.
            </div>
          )}
        </div>

      </div>

    </section>
  )
}

export default LaporanWilayah

import {
  FiClock,
  FiCalendar,
  FiUsers,
  FiArrowRight,
} from 'react-icons/fi'

function tanggalHariIni() {
  const sekarang = new Date()
  const tahun = sekarang.getFullYear()
  const bulan = String(sekarang.getMonth() + 1).padStart(2, '0')
  const hari = String(sekarang.getDate()).padStart(2, '0')

  return `${tahun}-${bulan}-${hari}`
}

function waktuSekarang() {
  const sekarang = new Date()
  const jam = String(sekarang.getHours()).padStart(2, '0')
  const menit = String(sekarang.getMinutes()).padStart(2, '0')

  return `${jam}:${menit}`
}

function formatTanggal(tanggal) {
  return new Date(`${tanggal}T00:00:00`).toLocaleDateString(
    'id-ID',
    {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }
  )
}

function JadwalMendatang({ jadwal = [] }) {
  const dataJadwal = Array.isArray(jadwal) ? jadwal : []

  const hariIni = tanggalHariIni()
  const jamSekarang = waktuSekarang()

  const jadwalMendatang = dataJadwal
    .filter((item) => {
      if (item.status !== 'Aktif') return false
      if (item.tanggal < hariIni) return false

      if (
        item.tanggal === hariIni &&
        item.jamMulai <= jamSekarang
      ) {
        return false
      }

      return true
    })
    .sort((a, b) => {
      const tanggalA = `${a.tanggal} ${a.jamMulai}`
      const tanggalB = `${b.tanggal} ${b.jamMulai}`

      return tanggalA.localeCompare(tanggalB)
    })
    .slice(0, 5)

  return (
    <section className="gwo-card group min-w-0 rounded-2xl border border-[#292929] bg-[#171717] p-4 sm:p-6">
      <div className="mb-5 flex items-center gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-red-500/10 text-xl text-[#F01E2C] transition-transform duration-300 group-hover:scale-105 sm:h-12 sm:w-12">
          <FiClock />
        </div>

        <div className="min-w-0">
          <h2 className="text-lg font-bold text-white">
            Jadwal Mendatang
          </h2>

          <p className="mt-1 text-xs text-[#777777]">
            Lima sesi latihan terdekat
          </p>
        </div>
      </div>

      {jadwalMendatang.length > 0 ? (
        <div className="space-y-3">
          {jadwalMendatang.map((sesi, index) => {
            const jumlahBooking = Number(sesi.jumlahBooking || 0)
            const kuota = Number(sesi.kuota || 0)
            const sisaKuota = Math.max(kuota - jumlahBooking, 0)
            const penuh = sisaKuota === 0

            return (
              <div
                key={sesi.id}
                className="gwo-card animate-[fadeUp_0.4s_ease-out_both] rounded-xl border border-[#292929] bg-[#111111] p-4 hover:bg-[#1A1A1A]"
                style={{ animationDelay: `${index * 70}ms` }}
              >
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                  <div className="min-w-0">
                    <div className="mb-2 flex flex-wrap items-center gap-2">
                      <span className="rounded-md bg-red-500/10 px-2 py-1 text-[10px] font-bold text-red-400">
                        SESI {index + 1}
                      </span>

                      <span
                        className={`rounded-md px-2 py-1 text-[10px] font-semibold ${
                          penuh
                            ? 'bg-yellow-500/10 text-yellow-400'
                            : 'bg-green-500/10 text-green-400'
                        }`}
                      >
                        {penuh ? 'Penuh' : 'Tersedia'}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 text-sm font-semibold text-white">
                      <FiCalendar className="shrink-0 text-[#888888]" />

                      <span className="break-words">
                        {formatTanggal(sesi.tanggal)}
                      </span>
                    </div>

                    <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#999999]">
                      <span className="flex items-center gap-1.5">
                        <FiClock className="shrink-0 text-[#888888]" />
                        {sesi.jamMulai} – {sesi.jamSelesai}
                      </span>

                      <span className="flex items-center gap-1.5">
                        <FiUsers className="shrink-0 text-[#888888]" />
                        {jumlahBooking}/{kuota} peserta
                      </span>
                    </div>

                    {sesi.catatan && (
                      <p className="mt-2 text-xs leading-relaxed text-[#777777]">
                        {sesi.catatan}
                      </p>
                    )}
                  </div>

                  <div className="flex shrink-0 items-center justify-between gap-3 border-t border-[#292929] pt-3 sm:flex-col sm:items-end sm:border-0 sm:pt-0">
                    <div className="text-left sm:text-right">
                      <p className="text-[10px] text-[#777777]">
                        Sisa Kuota
                      </p>

                      <p
                        className={`mt-1 text-lg font-bold ${
                          penuh ? 'text-yellow-400' : 'text-white'
                        }`}
                      >
                        {sisaKuota}
                      </p>
                    </div>

                    <FiArrowRight className="text-[#555555]" />
                  </div>
                </div>

                <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/5">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      penuh ? 'bg-yellow-500' : 'bg-[#F01E2C]'
                    }`}
                    style={{
                      width: `${
                        kuota > 0
                          ? Math.min((jumlahBooking / kuota) * 100, 100)
                          : 0
                      }%`,
                    }}
                  />
                </div>
              </div>
            )
          })}
        </div>
      ) : (
        <div className="animate-[fadeUp_0.4s_ease-out_both] rounded-xl border border-dashed border-[#303030] bg-[#111111] px-5 py-10 text-center">
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[#252525] text-xl text-[#777777]">
            <FiCalendar />
          </div>

          <h3 className="text-sm font-semibold text-white">
            Belum Ada Jadwal Mendatang
          </h3>

          <p className="mx-auto mt-2 max-w-xs text-xs leading-relaxed text-[#777777]">
            Sesi latihan yang akan datang akan ditampilkan di sini setelah jadwal dibuat.
          </p>
        </div>
      )}
    </section>
  )
}

export default JadwalMendatang
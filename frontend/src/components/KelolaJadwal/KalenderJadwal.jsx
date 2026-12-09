import { useEffect, useMemo, useState } from 'react'
import {
  FiChevronLeft,
  FiChevronRight,
  FiCalendar,
  FiRotateCcw,
} from 'react-icons/fi'

function formatTanggalISO(tanggal) {
  const tahun = tanggal.getFullYear()
  const bulan = String(tanggal.getMonth() + 1).padStart(2, '0')
  const hari = String(tanggal.getDate()).padStart(2, '0')

  return `${tahun}-${bulan}-${hari}`
}

function KalenderJadwal({
  jadwal = [],
  tanggalAktif,
  tanggalTerpilih = [],
  onToggleTanggal,
  onResetPilihan,
  onPilihTanggal,
}) {
  const [bulanAktif, setBulanAktif] = useState(() => {
    const tanggal = tanggalAktif
      ? new Date(`${tanggalAktif}T00:00:00`)
      : new Date()

    return new Date(tanggal.getFullYear(), tanggal.getMonth(), 1)
  })

  useEffect(() => {
    if (!tanggalAktif) return

    const tanggal = new Date(`${tanggalAktif}T00:00:00`)

    if (Number.isNaN(tanggal.getTime())) return

    setBulanAktif(
      new Date(tanggal.getFullYear(), tanggal.getMonth(), 1)
    )
  }, [tanggalAktif])

  const namaBulan = bulanAktif.toLocaleDateString('id-ID', {
    month: 'long',
    year: 'numeric',
  })

  const hari = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min']

  const tanggalKalender = useMemo(() => {
    const tahun = bulanAktif.getFullYear()
    const bulan = bulanAktif.getMonth()
    const jumlahHari = new Date(tahun, bulan + 1, 0).getDate()
    const offsetAwal = (new Date(tahun, bulan, 1).getDay() + 6) % 7

    return [
      ...Array(offsetAwal).fill(null),
      ...Array.from({ length: jumlahHari }, (_, i) => i + 1),
    ]
  }, [bulanAktif])

  const tanggalDenganSesi = useMemo(() => {
    const data = Array.isArray(jadwal) ? jadwal : []

    return new Set(
      data
        .filter((item) => item?.tanggal)
        .map((item) => item.tanggal)
    )
  }, [jadwal])

  const hariIni = formatTanggalISO(new Date())

  const pilihan = Array.isArray(tanggalTerpilih)
    ? tanggalTerpilih
    : []

  const ubahBulan = (arah) => {
    setBulanAktif((sebelumnya) =>
      new Date(
        sebelumnya.getFullYear(),
        sebelumnya.getMonth() + arah,
        1
      )
    )
  }

  const pilihHari = (nomorHari) => {
    if (!nomorHari) return

    const tanggal = formatTanggalISO(
      new Date(
        bulanAktif.getFullYear(),
        bulanAktif.getMonth(),
        nomorHari
      )
    )

    onToggleTanggal?.(tanggal)
  }

  const pilihHariIni = () => {
    setBulanAktif(
      new Date(new Date().getFullYear(), new Date().getMonth(), 1)
    )

    onPilihTanggal?.(hariIni)
  }

  return (
    <div className="gwo-card group min-w-0 rounded-2xl border border-[#292929] bg-[#171717] p-4 sm:p-6">
      <div className="mb-5 flex flex-col gap-3 min-[420px]:flex-row min-[420px]:items-center min-[420px]:justify-between">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <FiCalendar className="shrink-0 text-[#B8B8B8]" />

            <h2 className="text-lg font-bold text-[#F5F5F5]">
              Kalender Jadwal
            </h2>
          </div>

          <p className="mt-1 text-xs leading-relaxed text-[#777777]">
            Klik tanggal untuk memilih beberapa hari sekaligus.
          </p>
        </div>

        <div className="flex items-center justify-between gap-2 min-[420px]:justify-end">
          <button
            type="button"
            onClick={() => ubahBulan(-1)}
            className="rounded-lg border border-[#303030] p-2 text-[#B8B8B8] transition-all duration-200 hover:border-[#F01E2C]/40 hover:bg-[#252525] hover:text-white active:scale-95"
            aria-label="Bulan sebelumnya"
          >
            <FiChevronLeft />
          </button>

          <span className="min-w-[125px] text-center text-sm font-semibold capitalize text-white">
            {namaBulan}
          </span>

          <button
            type="button"
            onClick={() => ubahBulan(1)}
            className="rounded-lg border border-[#303030] p-2 text-[#B8B8B8] transition-all duration-200 hover:border-[#F01E2C]/40 hover:bg-[#252525] hover:text-white active:scale-95"
            aria-label="Bulan berikutnya"
          >
            <FiChevronRight />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-1 sm:gap-2">
        {hari.map((nama) => (
          <div
            key={nama}
            className="py-2 text-center text-[10px] font-semibold text-[#777777] sm:text-xs"
          >
            {nama}
          </div>
        ))}

        {tanggalKalender.map((nomor, index) => {
          if (!nomor) {
            return <div key={`kosong-${index}`} />
          }

          const tanggal = formatTanggalISO(
            new Date(
              bulanAktif.getFullYear(),
              bulanAktif.getMonth(),
              nomor
            )
          )

          const dipilih = pilihan.includes(tanggal)
          const aktif = tanggal === tanggalAktif
          const hariSekarang = tanggal === hariIni
          const memilikiSesi = tanggalDenganSesi.has(tanggal)

          return (
            <button
              key={tanggal}
              type="button"
              onClick={() => pilihHari(nomor)}
              aria-pressed={dipilih}
              aria-label={`${dipilih ? 'Batalkan pilihan' : 'Pilih'} tanggal ${nomor}`}
              className={`relative flex aspect-square min-w-0 flex-col items-center justify-center rounded-lg text-xs transition-all duration-200 active:scale-90 sm:rounded-xl sm:text-sm ${
                dipilih
                  ? 'bg-[#F01E2C] font-bold text-white shadow-md shadow-red-950/20'
                  : hariSekarang
                    ? 'border border-[#F01E2C] text-white hover:bg-white/10'
                    : 'text-[#D0D0D0] hover:bg-[#252525] hover:text-white'
              } ${
                aktif && dipilih
                  ? 'ring-2 ring-white/50 ring-offset-2 ring-offset-[#171717]'
                  : ''
              }`}
            >
              {nomor}

              {memilikiSesi && (
                <span
                  className={`absolute bottom-1 h-1 w-1 rounded-full ${
                    dipilih ? 'bg-white' : 'bg-[#F01E2C]'
                  }`}
                />
              )}
            </button>
          )
        })}
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-[#292929] pt-4">
        <div className="flex items-center gap-2 text-xs text-[#999999]">
          <span className="h-2 w-2 rounded-full bg-[#F01E2C]" />
          Memiliki sesi
        </div>

        <div className="flex items-center gap-2 text-xs text-[#999999]">
          <span className="h-2 w-2 rounded-full border border-[#F01E2C]" />
          Hari ini
        </div>
      </div>

      <div className="gwo-card mt-4 animate-[fadeUp_0.4s_ease-out_both] rounded-xl border border-[#292929] bg-[#111111] p-3 sm:p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs text-[#777777]">
              Tanggal Terpilih
            </p>

            <p className="mt-1 text-xl font-bold text-white">
              {pilihan.length}{' '}
              <span className="text-sm font-medium text-[#999999]">
                tanggal
              </span>
            </p>
          </div>

          <div className="flex w-full gap-2 min-[380px]:w-auto">
            <button
              type="button"
              onClick={pilihHariIni}
              className="flex-1 rounded-lg border border-[#303030] px-3 py-2 text-xs font-semibold text-[#B8B8B8] transition-all duration-200 hover:border-[#F01E2C]/40 hover:bg-[#252525] hover:text-white active:scale-95 min-[380px]:flex-none"
            >
              Hari ini
            </button>

            <button
              type="button"
              onClick={onResetPilihan}
              disabled={pilihan.length === 0}
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-red-500/20 px-3 py-2 text-xs font-semibold text-red-400 transition-all duration-200 hover:border-red-500/40 hover:bg-red-500/10 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40 min-[380px]:flex-none"
            >
              <FiRotateCcw />
              Reset
            </button>
          </div>
        </div>

        {pilihan.length > 0 ? (
          <div className="mt-3 flex flex-wrap gap-2">
            {pilihan.map((tanggal, index) => (
              <span
                key={tanggal}
                className="animate-[fadeUp_0.3s_ease-out_both] rounded-lg border border-red-500/10 bg-red-500/10 px-2.5 py-1.5 text-xs font-medium text-red-400"
                style={{ animationDelay: `${index * 40}ms` }}
              >
                {new Date(`${tanggal}T00:00:00`).toLocaleDateString(
                  'id-ID',
                  {
                    day: 'numeric',
                    month: 'short',
                    year: 'numeric',
                  }
                )}
              </span>
            ))}
          </div>
        ) : (
          <p className="mt-3 text-xs leading-relaxed text-[#777777]">
            Belum ada tanggal dipilih. Pilih tanggal pada kalender untuk mulai mengatur sesi.
          </p>
        )}
      </div>
    </div>
  )
}

export default KalenderJadwal
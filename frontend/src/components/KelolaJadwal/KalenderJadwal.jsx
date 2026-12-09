
import { useEffect, useMemo, useState } from 'react'
import {
  FiChevronLeft,
  FiChevronRight,
  FiCalendar,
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
  onPilihTanggal,
}) {
  const [bulanAktif, setBulanAktif] = useState(() => {
    const tanggal = tanggalAktif
      ? new Date(`${tanggalAktif}T00:00:00`)
      : new Date()

    return new Date(
      tanggal.getFullYear(),
      tanggal.getMonth(),
      1
    )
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
        .filter((item) => item && item.tanggal)
        .map((item) => item.tanggal)
    )
  }, [jadwal])

  const hariIni = formatTanggalISO(new Date())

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

    onPilihTanggal?.(tanggal)
  }

  return (
    <div className="min-w-0 rounded-2xl border border-white/5 bg-[#1F1F1F] p-5 sm:p-6">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <FiCalendar className="text-[#F01E2C]" />

            <h2 className="text-lg font-bold text-[#F5F5F5]">
              Kalender Jadwal
            </h2>
          </div>

          <p className="mt-1 text-xs text-[#888888]">
            Pilih tanggal untuk melihat sesi.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => ubahBulan(-1)}
            className="rounded-lg border border-white/10 p-2 text-white transition hover:bg-white/10 active:scale-95"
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
            className="rounded-lg border border-white/10 p-2 text-white transition hover:bg-white/10 active:scale-95"
            aria-label="Bulan berikutnya"
          >
            <FiChevronRight />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-1.5 sm:gap-2">
        {hari.map((nama) => (
          <div
            key={nama}
            className="py-2 text-center text-[10px] font-semibold text-[#888888] sm:text-xs"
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

          const dipilih = tanggal === tanggalAktif
          const hariSekarang = tanggal === hariIni
          const memilikiSesi = tanggalDenganSesi.has(tanggal)

          return (
            <button
              key={tanggal}
              type="button"
              onClick={() => pilihHari(nomor)}
              aria-label={`Pilih tanggal ${nomor}`}
              className={`relative flex aspect-square min-w-0 flex-col items-center justify-center rounded-lg text-xs transition-all duration-200 sm:rounded-xl sm:text-sm ${
                dipilih
                  ? 'bg-[#F01E2C] font-bold text-white shadow-lg shadow-red-900/30'
                  : hariSekarang
                    ? 'border border-[#F01E2C] text-white hover:bg-white/10'
                    : 'text-[#D0D0D0] hover:bg-white/10'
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

      <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-white/5 pt-4">
        <div className="flex items-center gap-2 text-xs text-[#AAAAAA]">
          <span className="h-2 w-2 rounded-full bg-[#F01E2C]" />
          Memiliki sesi
        </div>

        <div className="flex items-center gap-2 text-xs text-[#AAAAAA]">
          <span className="h-2 w-2 rounded-full border border-[#F01E2C]" />
          Hari ini
        </div>

        <button
          type="button"
          onClick={() => {
            const sekarang = new Date()

            setBulanAktif(
              new Date(sekarang.getFullYear(), sekarang.getMonth(), 1)
            )

            onPilihTanggal?.(hariIni)
          }}
          className="ml-auto text-xs font-semibold text-[#F01E2C] transition hover:text-red-400"
        >
          Hari ini
        </button>
      </div>
    </div>
  )
}

export default KalenderJadwal


import { useState } from 'react'
import {
  FiCalendar,
  FiClock,
  FiChevronLeft,
  FiChevronRight,
  FiSunrise,
  FiSun,
  FiMoon,
} from 'react-icons/fi'

function PilihJadwal({ dataBooking, updateData }) {

  // DAFTAR SESI DAN JAM WORKOUT
  const daftarSesi = [
    {
      nama: 'Sesi Pagi',
      keterangan: 'Pagi hari',
      icon: FiSunrise,
      jam: ['07:00', '08:00', '09:00'],
    },
    {
      nama: 'Sesi Siang',
      keterangan: 'Siang hari',
      icon: FiSun,
      jam: ['10:00', '11:00'],
    },
    {
      nama: 'Sesi Sore',
      keterangan: 'Malam hari',
      icon: FiMoon,
      jam: ['19:30'],
    },
  ]

  // NAMA BULAN
  const namaBulan = [
    'Januari',
    'Februari',
    'Maret',
    'April',
    'Mei',
    'Juni',
    'Juli',
    'Agustus',
    'September',
    'Oktober',
    'November',
    'Desember',
  ]

  // NAMA HARI
  const namaHari = [
    'Sen',
    'Sel',
    'Rab',
    'Kam',
    'Jum',
    'Sab',
    'Min',
  ]

  // TANGGAL HARI INI
  const tanggalHariIni = new Date()
  tanggalHariIni.setHours(0, 0, 0, 0)

  // BULAN YANG SEDANG DITAMPILKAN
  const [bulanAktif, setBulanAktif] = useState(() => {
    if (dataBooking.tanggal) {
      return new Date(`${dataBooking.tanggal}T00:00:00`)
    }

    return new Date()
  })

  // STYLE TOMBOL JAM
  const styleJam = (terpilih) => `
    flex items-center justify-center
    rounded-xl border px-3 py-3.5
    text-sm font-semibold transition-all duration-200
    ${
      terpilih
        ? 'border-fit-red bg-fit-red text-white shadow-lg shadow-fit-red/20'
        : 'border-white/10 bg-black/30 text-gray-300 hover:border-fit-red hover:bg-fit-red/5 hover:text-fit-red'
    }
  `

  // FORMAT TANGGAL YYYY-MM-DD
  const formatTanggalKey = (tanggal) => {
    const tahun = tanggal.getFullYear()
    const bulan = String(tanggal.getMonth() + 1).padStart(2, '0')
    const hari = String(tanggal.getDate()).padStart(2, '0')

    return `${tahun}-${bulan}-${hari}`
  }

  // FORMAT TANGGAL LENGKAP
  const formatTanggalLengkap = (tanggal) => {
    if (!tanggal) return 'Belum dipilih'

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

  // JUMLAH HARI DALAM BULAN
  const jumlahHari = new Date(
    bulanAktif.getFullYear(),
    bulanAktif.getMonth() + 1,
    0
  ).getDate()

  // POSISI HARI PERTAMA BULAN
  const hariPertama = new Date(
    bulanAktif.getFullYear(),
    bulanAktif.getMonth(),
    1
  ).getDay()

  const posisiHariPertama = (hariPertama + 6) % 7

  // SUSUNAN TANGGAL KALENDER
  const daftarTanggal = [
    ...Array(posisiHariPertama).fill(null),
    ...Array.from({ length: jumlahHari }, (_, index) => index + 1),
  ]

  // PILIH TANGGAL
  const pilihTanggal = (tanggal) => {
    updateData('tanggal', tanggal)
  }

  // PINDAH BULAN
  const ubahBulan = (arah) => {
    setBulanAktif((prev) => {
      return new Date(
        prev.getFullYear(),
        prev.getMonth() + arah,
        1
      )
    })
  }

  // CEK APAKAH BULAN SEBELUMNYA BISA DIBUKA
  const bulanSebelumnyaDisabled =
    bulanAktif.getFullYear() === tanggalHariIni.getFullYear() &&
    bulanAktif.getMonth() === tanggalHariIni.getMonth()

  return (
    <div className="space-y-7">

      {/* HEADER */}
      <div>
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-fit-red">
          Tahap 02 — Jadwal
        </p>

        <h2 className="text-2xl font-bold text-white sm:text-3xl">
          Pilih Jadwal Workout
        </h2>

        <p className="mt-2 text-sm leading-relaxed text-gray-400">
          Pilih tanggal dan jam yang sesuai dengan waktu
          workout yang kamu inginkan.
        </p>
      </div>

      {/* KALENDER DAN PILIHAN JAM */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.15fr_0.85fr]">

        {/* BAGIAN KIRI - KALENDER */}
        <section className="rounded-2xl border border-white/10 bg-[#1A1A1A] p-5 sm:p-6">

          {/* HEADER KALENDER */}
          <div className="mb-7 flex items-center justify-between">

            <div>
              <div className="flex items-center gap-2 text-fit-red">
                <FiCalendar size={16} />

                <span className="text-xs font-semibold uppercase tracking-wider">
                  Kalender
                </span>
              </div>

              <h3 className="mt-2 text-xl font-bold text-white">
                {namaBulan[bulanAktif.getMonth()]}{' '}
                {bulanAktif.getFullYear()}
              </h3>
            </div>

            {/* NAVIGASI BULAN */}
            <div className="flex gap-2">

              <button
                type="button"
                onClick={() => ubahBulan(-1)}
                disabled={bulanSebelumnyaDisabled}
                aria-label="Bulan sebelumnya"
                className="rounded-xl border border-white/10 p-2.5 text-white transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-30"
              >
                <FiChevronLeft size={18} />
              </button>

              <button
                type="button"
                onClick={() => ubahBulan(1)}
                aria-label="Bulan berikutnya"
                className="rounded-xl border border-white/10 p-2.5 text-white transition hover:bg-white/10"
              >
                <FiChevronRight size={18} />
              </button>

            </div>
          </div>

          {/* NAMA HARI */}
          <div className="mb-3 grid grid-cols-7 gap-1 sm:gap-2">

            {namaHari.map((hari) => (
              <div
                key={hari}
                className="py-2 text-center text-xs font-semibold text-gray-500"
              >
                {hari}
              </div>
            ))}

          </div>

          {/* TANGGAL KALENDER */}
          <div className="grid grid-cols-7 gap-1 sm:gap-2">

            {daftarTanggal.map((tanggal, index) => {

              if (!tanggal) {
                return (
                  <div key={`kosong-${index}`} />
                )
              }

              const tanggalObjek = new Date(
                bulanAktif.getFullYear(),
                bulanAktif.getMonth(),
                tanggal
              )

              const tanggalKey = formatTanggalKey(tanggalObjek)

              const sudahLewat =
                tanggalObjek.getTime() < tanggalHariIni.getTime()

              const sedangDipilih =
                dataBooking.tanggal === tanggalKey

              const hariIni =
                tanggalKey === formatTanggalKey(tanggalHariIni)

              return (
                <button
                  key={tanggalKey}
                  type="button"
                  disabled={sudahLewat}
                  onClick={() => pilihTanggal(tanggalKey)}
                  className={`
                    relative flex aspect-square items-center justify-center
                    rounded-xl text-sm font-medium transition-all duration-200

                    ${
                      sedangDipilih
                        ? 'bg-fit-red text-white shadow-lg shadow-fit-red/20'
                        : sudahLewat
                          ? 'cursor-not-allowed text-gray-700'
                          : 'text-gray-300 hover:bg-fit-red/15 hover:text-fit-red'
                    }

                    ${
                      hariIni && !sedangDipilih
                        ? 'border border-fit-red/60'
                        : ''
                    }
                  `}
                >
                  {tanggal}

                  {sedangDipilih && (
                    <span className="absolute bottom-1 h-1 w-1 rounded-full bg-white" />
                  )}

                </button>
              )
            })}

          </div>

          {/* LEGENDA KALENDER */}
          <div className="mt-7 flex flex-wrap gap-4 border-t border-white/10 pt-5">

            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-fit-red" />

              <span className="text-xs text-gray-400">
                Dipilih
              </span>
            </div>

            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full border border-fit-red" />

              <span className="text-xs text-gray-400">
                Hari ini
              </span>
            </div>

            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-gray-700" />

              <span className="text-xs text-gray-400">
                Tidak tersedia
              </span>
            </div>

          </div>

        </section>

        {/* BAGIAN KANAN - PILIH JAM */}
        <section className="rounded-2xl border border-white/10 bg-[#1A1A1A] p-5 sm:p-6">

          {/* HEADER JAM */}
          <div className="mb-6">

            <div className="flex items-center gap-2 text-fit-red">
              <FiClock size={16} />

              <span className="text-xs font-semibold uppercase tracking-wider">
                Waktu Workout
              </span>
            </div>

            <h3 className="mt-2 text-xl font-bold text-white">
              Pilih Jam
            </h3>

            <p className="mt-2 text-xs text-gray-400">
              {formatTanggalLengkap(dataBooking.tanggal)}
            </p>

          </div>

          {/* DAFTAR SESI - SELALU DITAMPILKAN */}
          <div className="space-y-6">

            {daftarSesi.map((sesi) => {

              const IconSesi = sesi.icon

              return (
                <div key={sesi.nama}>

                  {/* JUDUL SESI */}
                  <div className="mb-3 flex items-center gap-3">

                    <div className="rounded-lg bg-fit-red/10 p-2.5 text-fit-red">
                      <IconSesi size={18} />
                    </div>

                    <div>
                      <h4 className="text-sm font-semibold text-white">
                        {sesi.nama}
                      </h4>

                      <p className="text-xs text-gray-500">
                        {sesi.keterangan}
                      </p>
                    </div>

                  </div>

                  {/* PILIHAN JAM */}
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-2">

                    {sesi.jam.map((jam) => {

                      const sedangDipilih =
                        dataBooking.jam === jam

                      return (
                        <button
                          key={jam}
                          type="button"
                          onClick={() => updateData('jam', jam)}
                          className={styleJam(sedangDipilih)}
                        >
                          {jam}
                        </button>
                      )
                    })}

                  </div>

                </div>
              )
            })}

          </div>

          {/* JAM TERPILIH */}
          {dataBooking.jam && (
            <div className="mt-7 rounded-xl border border-fit-red/20 bg-fit-red/5 p-4">

              <p className="text-xs font-semibold uppercase tracking-wider text-fit-red">
                Jam Terpilih
              </p>

              <p className="mt-2 text-2xl font-bold text-white">
                {dataBooking.jam}
              </p>

            </div>
          )}

        </section>

      </div>

      {/* RINGKASAN JADWAL */}
      <section className="rounded-2xl border border-white/10 bg-[#1A1A1A] p-5 sm:p-6">

        <h3 className="mb-5 font-semibold text-white">
          Ringkasan Jadwal
        </h3>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

          {/* TANGGAL */}
          <div className="flex items-center gap-3">

            <div className="rounded-xl bg-fit-red/10 p-3 text-fit-red">
              <FiCalendar size={20} />
            </div>

            <div>
              <p className="text-xs text-gray-500">
                Tanggal Workout
              </p>

              <p className="mt-1 text-sm font-medium text-white">
                {formatTanggalLengkap(dataBooking.tanggal)}
              </p>
            </div>

          </div>

          {/* JAM */}
          <div className="flex items-center gap-3">

            <div className="rounded-xl bg-fit-red/10 p-3 text-fit-red">
              <FiClock size={20} />
            </div>

            <div>
              <p className="text-xs text-gray-500">
                Jam Workout
              </p>

              <p className="mt-1 text-sm font-medium text-white">
                {dataBooking.jam || 'Belum dipilih'}
              </p>
            </div>

          </div>

        </div>

      </section>

      {/* CATATAN */}
      <div className="rounded-xl border border-fit-red/20 bg-fit-red/5 p-4">

        <p className="text-sm leading-relaxed text-gray-300">
          <span className="font-semibold text-fit-red">
            Informasi:
          </span>{' '}
          Jadwal yang kamu pilih merupakan permintaan waktu
          workout. Ketersediaan pelatih tetap perlu dikonfirmasi
          sebelum booking dinyatakan berhasil.
        </p>

      </div>

    </div>
  )
}

export default PilihJadwal

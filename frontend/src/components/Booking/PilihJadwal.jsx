
import { useEffect, useState } from 'react'
import {
  FiCalendar,
  FiClock,
  FiChevronLeft,
  FiChevronRight,
  FiSunrise,
  FiSun,
  FiMoon,
} from 'react-icons/fi'
import api from '../../services/api'

// MODE SIMULASI UNTUK PENGEMBANGAN FE
// Ubah menjadi false ketika backend jadwal sudah siap.
const MODE_SIMULASI = true

// Jadwal sementara khusus pengujian frontend.
const jadwalSimulasi = [
  '07:00',
  '08:00',
  '09:00',
  '10:00',
  '11:00',
  '19:30',
].map((jam, index) => ({
  id_jadwal: `simulasi-${index + 1}`,
  jam_mulai: jam,
  tersedia: true,
  sisa_kuota: 5,
}))

function PilihJadwal({ dataBooking, updateData }) {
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

  const namaBulan = [
    'Januari', 'Februari', 'Maret', 'April',
    'Mei', 'Juni', 'Juli', 'Agustus',
    'September', 'Oktober', 'November', 'Desember',
  ]

  const namaHari = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min']

  const tanggalHariIni = new Date()
  tanggalHariIni.setHours(0, 0, 0, 0)

  const [bulanAktif, setBulanAktif] = useState(() => {
    if (dataBooking.tanggal) {
      return new Date(`${dataBooking.tanggal}T00:00:00`)
    }

    return new Date()
  })

  const [daftarJadwal, setDaftarJadwal] = useState([])
  const [loadingJadwal, setLoadingJadwal] = useState(false)
  const [errorJadwal, setErrorJadwal] = useState('')

  // AMBIL JADWAL DARI BACKEND
  useEffect(() => {
    if (MODE_SIMULASI || !dataBooking.tanggal) {
      setDaftarJadwal([])
      setErrorJadwal('')
      setLoadingJadwal(false)
      return
    }

    let masihAktif = true

    const ambilJadwal = async () => {
      setLoadingJadwal(true)
      setErrorJadwal('')

      try {
        const response = await api.get('/jadwal', {
          params: {
            tanggal: dataBooking.tanggal,
          },
        })

        const hasil = response.data?.data || []

        if (masihAktif) {
          setDaftarJadwal(
            hasil.filter(
              (jadwal) =>
                !jadwal.tanggal ||
                jadwal.tanggal === dataBooking.tanggal
            )
          )
        }
      } catch (error) {
        console.error('Gagal mengambil jadwal:', error)

        if (masihAktif) {
          setDaftarJadwal([])
          setErrorJadwal(
            error.response?.data?.message ||
            'Jadwal gagal dimuat. Silakan coba lagi.'
          )
        }
      } finally {
        if (masihAktif) {
          setLoadingJadwal(false)
        }
      }
    }

    ambilJadwal()

    return () => {
      masihAktif = false
    }
  }, [dataBooking.tanggal])

  const styleJam = (terpilih, tersedia) => `
    flex items-center justify-center
    rounded-xl border px-3 py-3.5
    text-sm font-semibold transition-all duration-200
    ${
      terpilih
        ? 'border-fit-red bg-fit-red text-white shadow-lg shadow-fit-red/20'
        : tersedia
          ? 'border-white/10 bg-black/30 text-gray-300 hover:border-fit-red hover:bg-fit-red/5 hover:text-fit-red'
          : 'cursor-not-allowed border-white/5 bg-black/20 text-gray-600 opacity-50'
    }
  `

  const formatTanggalKey = (tanggal) => {
    const tahun = tanggal.getFullYear()
    const bulan = String(tanggal.getMonth() + 1).padStart(2, '0')
    const hari = String(tanggal.getDate()).padStart(2, '0')

    return `${tahun}-${bulan}-${hari}`
  }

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

  // PILIH SUMBER JADWAL
  const sumberJadwal = MODE_SIMULASI
    ? jadwalSimulasi
    : daftarJadwal

  // CARI JADWAL BERDASARKAN JAM
  const cariJadwal = (jam) => {
    return sumberJadwal.find((jadwal) => {
      const jamBackend = jadwal.jam_mulai?.slice(0, 5)
      return jamBackend === jam
    })
  }

  // CEK KETERSEDIAAN
  const cekKetersediaan = (jam) => {
    const jadwal = cariJadwal(jam)

    return Boolean(
      jadwal &&
      (
        jadwal.tersedia === true ||
        jadwal.tersedia === 1 ||
        jadwal.tersedia === '1'
      ) &&
      Number(jadwal.sisa_kuota) > 0
    )
  }

  const jumlahHari = new Date(
    bulanAktif.getFullYear(),
    bulanAktif.getMonth() + 1,
    0
  ).getDate()

  const hariPertama = new Date(
    bulanAktif.getFullYear(),
    bulanAktif.getMonth(),
    1
  ).getDay()

  const posisiHariPertama = (hariPertama + 6) % 7

  const daftarTanggal = [
    ...Array(posisiHariPertama).fill(null),
    ...Array.from({ length: jumlahHari }, (_, index) => index + 1),
  ]

  // PILIH TANGGAL
  const pilihTanggal = (tanggal) => {
    updateData('tanggal', tanggal)
    updateData('jam', '')
    updateData('id_jadwal', '')
  }

  // PILIH JAM
  const pilihJam = (jam) => {
    const jadwal = cariJadwal(jam)

    if (!jadwal || !cekKetersediaan(jam)) return

    updateData('jam', jam)

    updateData(
      'id_jadwal',
      MODE_SIMULASI
        ? `simulasi-${jam}`
        : Number(jadwal.id_jadwal)
    )
  }

  const ubahBulan = (arah) => {
    setBulanAktif((prev) => {
      return new Date(
        prev.getFullYear(),
        prev.getMonth() + arah,
        1
      )
    })
  }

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

        {MODE_SIMULASI && (
          <p className="mt-3 text-xs text-yellow-400">
            Mode simulasi aktif — jadwal hanya untuk pengujian frontend.
          </p>
        )}
      </div>

      {/* KALENDER DAN PILIHAN JAM */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.15fr_0.85fr]">

        {/* KALENDER */}
        <section className="rounded-2xl border border-white/10 bg-[#1A1A1A] p-5 sm:p-6">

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

          {/* TANGGAL */}
          <div className="grid grid-cols-7 gap-1 sm:gap-2">
            {daftarTanggal.map((tanggal, index) => {
              if (!tanggal) {
                return <div key={`kosong-${index}`} />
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

          {/* LEGENDA */}
          <div className="mt-7 flex flex-wrap gap-4 border-t border-white/10 pt-5">
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-fit-red" />
              <span className="text-xs text-gray-400">Dipilih</span>
            </div>

            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full border border-fit-red" />
              <span className="text-xs text-gray-400">Hari ini</span>
            </div>

            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-gray-700" />
              <span className="text-xs text-gray-400">Tidak tersedia</span>
            </div>
          </div>
        </section>

        {/* PILIH JAM */}
        <section className="rounded-2xl border border-white/10 bg-[#1A1A1A] p-5 sm:p-6">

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

          {!dataBooking.tanggal ? (
            <p className="rounded-xl border border-white/10 bg-black/20 p-4 text-sm text-gray-400">
              Silakan pilih tanggal terlebih dahulu.
            </p>
          ) : loadingJadwal ? (
            <p className="rounded-xl border border-white/10 bg-black/20 p-4 text-sm text-gray-400">
              Memuat ketersediaan jadwal...
            </p>
          ) : errorJadwal ? (
            <p className="rounded-xl border border-red-500/20 bg-red-500/5 p-4 text-sm text-red-400">
              {errorJadwal}
            </p>
          ) : (
            <div className="space-y-6">

              {daftarSesi.map((sesi) => {
                const IconSesi = sesi.icon

                return (
                  <div key={sesi.nama}>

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

                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-2">
                      {sesi.jam.map((jam) => {
                        const tersedia = cekKetersediaan(jam)
                        const sedangDipilih =
                          dataBooking.jam === jam

                        return (
                          <button
                            key={jam}
                            type="button"
                            disabled={!tersedia || loadingJadwal}
                            onClick={() => pilihJam(jam)}
                            title={
                              tersedia
                                ? 'Jadwal tersedia'
                                : 'Jadwal tidak tersedia'
                            }
                            className={styleJam(
                              sedangDipilih,
                              tersedia
                            )}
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
          )}

        </section>
      </div>

      {/* RINGKASAN JADWAL */}
      <section className="rounded-2xl border border-white/10 bg-[#1A1A1A] p-5 sm:p-6">
        <h3 className="mb-5 font-semibold text-white">
          Ringkasan Jadwal
        </h3>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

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

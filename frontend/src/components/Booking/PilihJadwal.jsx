import { useEffect, useState } from 'react'
import {
  FiCalendar,
  FiClock,
  FiChevronLeft,
  FiChevronRight,
  FiRefreshCw,
  FiSunrise,
  FiSun,
  FiMoon,
} from 'react-icons/fi'

import api from '../../services/api'

// Mengambil array jadwal dari beberapa kemungkinan struktur response API
function ambilArrayJadwal(responseData) {
  if (Array.isArray(responseData)) return responseData
  if (Array.isArray(responseData?.data)) return responseData.data
  if (Array.isArray(responseData?.data?.data)) return responseData.data.data
  if (Array.isArray(responseData?.jadwal)) return responseData.jadwal

  return []
}

function formatJam(jam) {
  return String(jam || '').slice(0, 5)
}

function jamKeMenit(jam) {
  const [jamAngka, menit] = formatJam(jam).split(':').map(Number)
  return jamAngka * 60 + menit
}

function formatTanggalKey(tanggal) {
  const tahun = tanggal.getFullYear()
  const bulan = String(tanggal.getMonth() + 1).padStart(2, '0')
  const hari = String(tanggal.getDate()).padStart(2, '0')

  return `${tahun}-${bulan}-${hari}`
}

function formatTanggalLengkap(tanggal) {
  if (!tanggal) return 'Belum dipilih'

  return new Date(`${tanggal}T00:00:00`).toLocaleDateString('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

// Pemeriksaan ketersediaan berdasarkan data dari API
function jadwalTersedia(jadwal) {
  const tersedia = jadwal.tersedia
  const sisaKuota = Number(jadwal.sisa_kuota)

  if (
    tersedia === false ||
    tersedia === 0 ||
    tersedia === '0'
  ) {
    return false
  }

  if (
    tersedia === true ||
    tersedia === 1 ||
    tersedia === '1'
  ) {
    return jadwal.sisa_kuota == null || sisaKuota > 0
  }

  if (jadwal.sisa_kuota != null) {
    return sisaKuota > 0
  }

  return false
}

function kelompokSesi(jam) {
  const menit = jamKeMenit(jam)

  if (menit < 10 * 60) {
    return {
      nama: 'Sesi Pagi',
      keterangan: 'Pagi hari',
      icon: FiSunrise,
    }
  }

  if (menit < 17 * 60) {
    return {
      nama: 'Sesi Siang',
      keterangan: 'Siang hingga sore hari',
      icon: FiSun,
    }
  }

  return {
    nama: 'Sesi Malam',
    keterangan: 'Sore hingga malam hari',
    icon: FiMoon,
  }
}

function PilihJadwal({ dataBooking, updateData }) {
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

  const namaHari = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min']

  const [bulanAktif, setBulanAktif] = useState(() => {
    if (dataBooking.tanggal) {
      const tanggalAwal = new Date(`${dataBooking.tanggal}T00:00:00`)

      if (!Number.isNaN(tanggalAwal.getTime())) {
        return tanggalAwal
      }
    }

    return new Date()
  })

  const [daftarJadwal, setDaftarJadwal] = useState([])
  const [loadingJadwal, setLoadingJadwal] = useState(false)
  const [errorJadwal, setErrorJadwal] = useState('')
  const [nomorPercobaan, setNomorPercobaan] = useState(0)

  const tanggalHariIni = new Date()
  tanggalHariIni.setHours(0, 0, 0, 0)

  // Mengambil jadwal langsung dari API.
  // Tidak ada jadwal simulasi atau data cadangan.
  useEffect(() => {
    let masihAktif = true

    const fetchJadwal = async () => {
      if (!dataBooking.tanggal) {
        setDaftarJadwal([])
        setErrorJadwal('')
        setLoadingJadwal(false)
        return
      }

      setLoadingJadwal(true)
      setErrorJadwal('')
      setDaftarJadwal([])

      try {
        const response = await api.get('/jadwal', {
          params: {
            tanggal: dataBooking.tanggal,
          },
        })

        if (!masihAktif) return

        const hasil = ambilArrayJadwal(response.data)

        const jadwalTanggalIni = hasil
          .filter((jadwal) => {
            return (
              !jadwal.tanggal ||
              String(jadwal.tanggal).slice(0, 10) === dataBooking.tanggal
            )
          })
          .map((jadwal) => ({
            ...jadwal,
            id: jadwal.id_jadwal ?? jadwal.id,
            jam: formatJam(
              jadwal.jam_mulai ??
              jadwal.jam ??
              jadwal.waktu_mulai
            ),
          }))
          .filter((jadwal) => jadwal.id != null && jadwal.jam)
          .sort((a, b) => jamKeMenit(a.jam) - jamKeMenit(b.jam))

        setDaftarJadwal(jadwalTanggalIni)
      } catch (error) {
        if (!masihAktif) return

        console.error('Gagal mengambil jadwal:', error)

        setDaftarJadwal([])
        setErrorJadwal(
          error.response?.data?.message ||
          'Jadwal gagal dimuat. Silakan coba lagi.'
        )
      } finally {
        if (masihAktif) {
          setLoadingJadwal(false)
        }
      }
    }

    fetchJadwal()

    return () => {
      masihAktif = false
    }
  }, [dataBooking.tanggal, nomorPercobaan])

  const pilihTanggal = (tanggal) => {
    updateData('tanggal', tanggal)
    updateData('jam', '')
    updateData('id_jadwal', '')
  }

  const pilihJam = (jadwal) => {
    if (!jadwalTersedia(jadwal)) return

    updateData('jam', jadwal.jam)
    updateData('id_jadwal', jadwal.id)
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

  const bulanSebelumnyaDisabled =
    bulanAktif.getFullYear() === tanggalHariIni.getFullYear() &&
    bulanAktif.getMonth() === tanggalHariIni.getMonth()

  const kelompokJadwal = daftarJadwal.reduce((hasil, jadwal) => {
    const sesi = kelompokSesi(jadwal.jam)

    if (!hasil[sesi.nama]) {
      hasil[sesi.nama] = {
        ...sesi,
        jadwal: [],
      }
    }

    hasil[sesi.nama].jadwal.push(jadwal)

    return hasil
  }, {})

  const daftarKelompok = Object.values(kelompokJadwal)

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
          Pilih tanggal dan jam yang sesuai dengan waktu workout yang kamu
          inginkan.
        </p>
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

              const sedangDipilih = dataBooking.tanggal === tanggalKey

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
              <span className="text-xs text-gray-400">Tanggal lampau</span>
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

            <h3 className="mt-2 text-xl font-bold text-white">Pilih Jam</h3>

            <p className="mt-2 text-xs text-gray-400">
              {formatTanggalLengkap(dataBooking.tanggal)}
            </p>
          </div>

          {!dataBooking.tanggal ? (
            <p className="rounded-xl border border-white/10 bg-black/20 p-4 text-sm text-gray-400">
              Silakan pilih tanggal terlebih dahulu.
            </p>
          ) : loadingJadwal ? (
            <div className="rounded-xl border border-white/10 bg-black/20 p-6 text-center">
              <div className="mx-auto mb-3 h-7 w-7 animate-spin rounded-full border-2 border-white/20 border-t-fit-red" />
              <p className="text-sm text-gray-400">
                Memuat ketersediaan jadwal...
              </p>
            </div>
          ) : errorJadwal ? (
            <div className="rounded-xl border border-red-500/20 bg-red-500/5 p-5 text-center">
              <p className="text-sm text-red-400">{errorJadwal}</p>

              <button
                type="button"
                onClick={() => setNomorPercobaan((prev) => prev + 1)}
                className="mt-4 inline-flex items-center gap-2 rounded-lg bg-fit-red px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-red-700"
              >
                <FiRefreshCw size={14} />
                Coba Lagi
              </button>
            </div>
          ) : daftarJadwal.length === 0 ? (
            <p className="rounded-xl border border-white/10 bg-black/20 p-4 text-sm text-gray-400">
              Belum ada jadwal yang tersedia pada tanggal ini. Silakan pilih
              tanggal lainnya.
            </p>
          ) : (
            <div className="space-y-6">
              {daftarKelompok.map((sesi) => {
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
                      {sesi.jadwal.map((jadwal) => {
                        const tersedia = jadwalTersedia(jadwal)

                        const sedangDipilih =
                          String(dataBooking.id_jadwal) ===
                          String(jadwal.id)

                        return (
                          <button
                            key={jadwal.id}
                            type="button"
                            disabled={!tersedia || loadingJadwal}
                            onClick={() => pilihJam(jadwal)}
                            title={
                              tersedia
                                ? 'Jadwal tersedia'
                                : 'Jadwal tidak tersedia'
                            }
                            className={styleJam(sedangDipilih, tersedia)}
                          >
                            {jadwal.jam}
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
        <h3 className="mb-5 font-semibold text-white">Ringkasan Jadwal</h3>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-fit-red/10 p-3 text-fit-red">
              <FiCalendar size={20} />
            </div>

            <div>
              <p className="text-xs text-gray-500">Tanggal Workout</p>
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
              <p className="text-xs text-gray-500">Jam Workout</p>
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
          <span className="font-semibold text-fit-red">Informasi:</span>{' '}
          Jadwal yang kamu pilih merupakan permintaan waktu workout.
          Ketersediaan pelatih tetap perlu dikonfirmasi sebelum booking
          dinyatakan berhasil.
        </p>
      </div>
    </div>
  )
}

export default PilihJadwal


import { useEffect, useState } from 'react'
import { FiCalendar } from 'react-icons/fi'

import api from '../../services/api'

import StatistikJadwal from '../../components/KelolaJadwal/StatistikJadwal'
import KalenderJadwal from '../../components/KelolaJadwal/KalenderJadwal'
import DaftarSesi from '../../components/KelolaJadwal/DaftarSesi'
import ModalSesi from '../../components/KelolaJadwal/ModalSesi'
import ModalHapusSesi from '../../components/KelolaJadwal/ModalHapusSesi'
import JadwalMendatang from '../../components/KelolaJadwal/JadwalMendatang'

function tanggalHariIni() {
  const sekarang = new Date()

  const tahun = sekarang.getFullYear()
  const bulan = String(sekarang.getMonth() + 1).padStart(2, '0')
  const hari = String(sekarang.getDate()).padStart(2, '0')

  return `${tahun}-${bulan}-${hari}`
}

function formatTanggal(tanggal) {
  if (!tanggal) return '-'

  return new Date(`${tanggal}T00:00:00`).toLocaleDateString(
    'id-ID',
    {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }
  )
}

function waktuKeMenit(waktu) {
  if (!waktu || !waktu.includes(':')) return 0

  const [jam, menit] = waktu.split(':').map(Number)

  return jam * 60 + menit
}

function waktuBertabrakan(
  jamMulaiA,
  jamSelesaiA,
  jamMulaiB,
  jamSelesaiB
) {
  return (
    waktuKeMenit(jamMulaiA) < waktuKeMenit(jamSelesaiB) &&
    waktuKeMenit(jamSelesaiA) > waktuKeMenit(jamMulaiB)
  )
}

// NORMALISASI DATA JADWAL
function normalisasiJadwal(item) {
  const statusBackend = String(
    item.status_ketersediaan ?? item.status ?? 'Aktif'
  )

  const statusLower = statusBackend.toLowerCase()

  let status = 'Aktif'

  if (
    statusLower.includes('nonaktif') ||
    statusLower.includes('tidak tersedia') ||
    statusLower === 'non-aktif'
  ) {
    status = 'Nonaktif'
  } else if (
    statusLower.includes('aktif') ||
    statusLower === 'tersedia'
  ) {
    status = 'Aktif'
  } else {
    status = statusBackend
  }

  return {
    id: item.id_jadwal ?? item.id,
    tanggal: item.tanggal,
    jamMulai: String(item.jam_mulai ?? item.jamMulai ?? '').slice(0, 5),
    jamSelesai: String(item.jam_selesai ?? item.jamSelesai ?? '').slice(0, 5),
    kuota: Number(item.kuota ?? 0),
    jumlahBooking: Number(item.terpakai ?? item.jumlahBooking ?? 0),
    sisaKuota: Number(item.sisa_kuota ?? 0),
    tersedia: item.tersedia,
    catatan: item.catatan ?? '',
    status,
  }
}

// MENGAMBIL JADWAL DARI BACKEND
async function ambilJadwalTerbaru() {
  const response = await api.get('/jadwal')

  const hasil = response.data?.data ?? response.data

  const daftar = Array.isArray(hasil)
    ? hasil
    : Array.isArray(hasil?.data)
      ? hasil.data
      : []

  return daftar.map(normalisasiJadwal)
}

function KelolaJadwal({ jadwal = [], setJadwal }) {
  const hariIni = tanggalHariIni()

  const [tanggalTerpilih, setTanggalTerpilih] = useState([hariIni])
  const [tanggalAktif, setTanggalAktif] = useState(hariIni)

  const [modalSesiOpen, setModalSesiOpen] = useState(false)
  const [modalHapusOpen, setModalHapusOpen] = useState(false)

  const [sesiEdit, setSesiEdit] = useState(null)
  const [sesiHapus, setSesiHapus] = useState(null)

  const [pesan, setPesan] = useState('')
  const [jenisPesan, setJenisPesan] = useState('success')

  const [loadingJadwal, setLoadingJadwal] = useState(true)
  const [loadingSimpan, setLoadingSimpan] = useState(false)
  const [loadingHapus, setLoadingHapus] = useState(false)

  const tampilkanPesan = (teks, jenis = 'success') => {
    setPesan(teks)
    setJenisPesan(jenis)
  }

  // MEMUAT DATA JADWAL
  const muatJadwal = async () => {
    try {
      setLoadingJadwal(true)

      const dataTerbaru = await ambilJadwalTerbaru()

      setJadwal(dataTerbaru)
    } catch (error) {
      console.error(
        'Gagal mengambil jadwal:',
        error.response?.data || error
      )

      tampilkanPesan(
        error.response?.data?.message ||
        'Gagal mengambil data jadwal dari server.',
        'error'
      )
    } finally {
      setLoadingJadwal(false)
    }
  }

  useEffect(() => {
    muatJadwal()
  }, [])

  useEffect(() => {
    if (!pesan) return

    const timer = setTimeout(() => {
      setPesan('')
    }, 3500)

    return () => clearTimeout(timer)
  }, [pesan])

  // PILIH TANGGAL
  const toggleTanggal = (tanggal) => {
    const sudahDipilih = tanggalTerpilih.includes(tanggal)

    if (sudahDipilih) {
      const hasil = tanggalTerpilih.filter(
        (item) => item !== tanggal
      )

      setTanggalTerpilih(hasil)

      if (tanggalAktif === tanggal) {
        setTanggalAktif(
          hasil.length > 0 ? hasil[hasil.length - 1] : ''
        )
      }
    } else {
      setTanggalTerpilih(
        [...tanggalTerpilih, tanggal].sort()
      )

      setTanggalAktif(tanggal)
    }
  }

  const pilihTanggalAktif = (tanggal) => {
    setTanggalAktif(tanggal)

    setTanggalTerpilih((sebelumnya) =>
      sebelumnya.includes(tanggal)
        ? sebelumnya
        : [...sebelumnya, tanggal].sort()
    )
  }

  const resetPilihanTanggal = () => {
    setTanggalTerpilih([])
    setTanggalAktif('')
  }

  // BUKA MODAL
  const bukaTambahSesi = () => {
    if (tanggalTerpilih.length === 0) {
      tampilkanPesan(
        'Pilih minimal satu tanggal pada kalender.',
        'error'
      )
      return
    }

    setSesiEdit(null)
    setModalSesiOpen(true)
  }

  const bukaEditSesi = (sesi) => {
    setSesiEdit(sesi)
    setModalSesiOpen(true)
  }

  const bukaHapusSesi = (sesi) => {
    setSesiHapus(sesi)
    setModalHapusOpen(true)
  }

  const tutupModalSesi = () => {
    if (loadingSimpan) return

    setModalSesiOpen(false)
    setSesiEdit(null)
  }

  const tutupModalHapus = () => {
    if (loadingHapus) return

    setModalHapusOpen(false)
    setSesiHapus(null)
  }

  // CEK BENTROK
  const cekBentrok = (
    tanggal,
    jamMulai,
    jamSelesai,
    idDikecualikan = null
  ) => {
    return jadwal.find((item) => {
      if (String(item.id) === String(idDikecualikan)) {
        return false
      }

      if (item.tanggal !== tanggal) return false
      if (item.status !== 'Aktif') return false

      return waktuBertabrakan(
        jamMulai,
        jamSelesai,
        item.jamMulai,
        item.jamSelesai
      )
    })
  }

  // SIMPAN / EDIT SESI
  const handleSimpanSesi = async (dataBaru) => {
    if (loadingSimpan) return

    try {
      setLoadingSimpan(true)

      // MODE EDIT
      if (sesiEdit) {
        const kuota = Number(dataBaru.kuota)
        const jumlahBooking = Number(sesiEdit.jumlahBooking || 0)

        if (
          !Number.isInteger(kuota) ||
          kuota < 1 ||
          kuota < jumlahBooking
        ) {
          tampilkanPesan(
            'Kuota tidak valid atau lebih kecil dari jumlah booking yang sudah ada.',
            'error'
          )
          return
        }

        if (
          waktuKeMenit(dataBaru.jamSelesai) <=
          waktuKeMenit(dataBaru.jamMulai)
        ) {
          tampilkanPesan(
            'Jam selesai harus lebih besar dari jam mulai.',
            'error'
          )
          return
        }

        if (dataBaru.status === 'Aktif') {
          const bentrok = cekBentrok(
            sesiEdit.tanggal,
            dataBaru.jamMulai,
            dataBaru.jamSelesai,
            sesiEdit.id
          )

          if (bentrok) {
            tampilkanPesan(
              'Jam sesi bertabrakan dengan sesi aktif lain pada tanggal ini.',
              'error'
            )
            return
          }
        }

        await api.put(
          `/admin/jadwal/${sesiEdit.id}`,
          {
            tanggal: sesiEdit.tanggal,
            jam_mulai: dataBaru.jamMulai,
            jam_selesai: dataBaru.jamSelesai,
            status_ketersediaan: dataBaru.status,
            kuota,
          }
        )

        const dataTerbaru = await ambilJadwalTerbaru()
        setJadwal(dataTerbaru)

        setTanggalAktif(sesiEdit.tanggal)
        setTanggalTerpilih((sebelumnya) =>
          sebelumnya.includes(sesiEdit.tanggal)
            ? sebelumnya
            : [...sebelumnya, sesiEdit.tanggal].sort()
        )

        setModalSesiOpen(false)
        setSesiEdit(null)

        tampilkanPesan('Sesi berhasil diperbarui.')
        return
      }

      // MODE TAMBAH
      const daftarSesiBaru = Array.isArray(dataBaru.sesiPerTanggal)
        ? dataBaru.sesiPerTanggal
        : []

      if (daftarSesiBaru.length === 0) {
        tampilkanPesan(
          'Tidak ada sesi yang dapat disimpan.',
          'error'
        )
        return
      }

      const tanggalBaru = daftarSesiBaru.map(
        (item) => item.tanggal
      )

      if (new Set(tanggalBaru).size !== tanggalBaru.length) {
        tampilkanPesan(
          'Terdapat tanggal yang dipilih lebih dari satu kali.',
          'error'
        )
        return
      }

      // VALIDASI SETIAP SESI
      for (const sesi of daftarSesiBaru) {
        const kuota = Number(sesi.kuota)

        if (
          !sesi.tanggal ||
          !sesi.jamMulai ||
          !sesi.jamSelesai ||
          waktuKeMenit(sesi.jamSelesai) <=
            waktuKeMenit(sesi.jamMulai)
        ) {
          tampilkanPesan(
            `Rentang jam tidak valid pada ${formatTanggal(sesi.tanggal)}.`,
            'error'
          )
          return
        }

        if (!Number.isInteger(kuota) || kuota < 1) {
          tampilkanPesan(
            `Kuota tidak valid pada ${formatTanggal(sesi.tanggal)}.`,
            'error'
          )
          return
        }

        if (sesi.status === 'Aktif') {
          const bentrok = cekBentrok(
            sesi.tanggal,
            sesi.jamMulai,
            sesi.jamSelesai
          )

          if (bentrok) {
            tampilkanPesan(
              `Jam ${sesi.jamMulai}–${sesi.jamSelesai} bertabrakan dengan sesi ${bentrok.jamMulai}–${bentrok.jamSelesai} pada ${formatTanggal(sesi.tanggal)}.`,
              'error'
            )
            return
          }
        }
      }

      // CEK BENTROK ANTAR SESI BARU
      for (let i = 0; i < daftarSesiBaru.length; i += 1) {
        const sesiA = daftarSesiBaru[i]

        if (sesiA.status !== 'Aktif') continue

        for (let j = i + 1; j < daftarSesiBaru.length; j += 1) {
          const sesiB = daftarSesiBaru[j]

          if (sesiB.status !== 'Aktif') continue
          if (sesiA.tanggal !== sesiB.tanggal) continue

          if (
            waktuBertabrakan(
              sesiA.jamMulai,
              sesiA.jamSelesai,
              sesiB.jamMulai,
              sesiB.jamSelesai
            )
          ) {
            tampilkanPesan(
              `Terdapat dua sesi aktif yang bertabrakan pada ${formatTanggal(sesiA.tanggal)}.`,
              'error'
            )
            return
          }
        }
      }

      // POST SATU PER SATU
      let jumlahBerhasil = 0

      for (const sesi of daftarSesiBaru) {
        await api.post('/admin/jadwal', {
          tanggal: sesi.tanggal,
          jam_mulai: sesi.jamMulai,
          jam_selesai: sesi.jamSelesai,
          status_ketersediaan: sesi.status || 'Aktif',
          kuota: Number(sesi.kuota),
        })

        jumlahBerhasil += 1
      }

      const dataTerbaru = await ambilJadwalTerbaru()
      setJadwal(dataTerbaru)

      const tanggalTersimpan = [
        ...new Set(
          daftarSesiBaru.map((item) => item.tanggal)
        ),
      ].sort()

      setTanggalTerpilih((sebelumnya) =>
        [
          ...new Set([
            ...sebelumnya,
            ...tanggalTersimpan,
          ]),
        ].sort()
      )

      setTanggalAktif(tanggalTersimpan[0] || '')

      setModalSesiOpen(false)
      setSesiEdit(null)

      tampilkanPesan(
        `Berhasil membuat ${jumlahBerhasil} sesi.`
      )
    } catch (error) {
      console.error(
        'Gagal menyimpan jadwal:',
        error.response?.data || error
      )

      try {
        const dataTerbaru = await ambilJadwalTerbaru()
        setJadwal(dataTerbaru)
      } catch (errorRefresh) {
        console.error(
          'Gagal memuat ulang jadwal:',
          errorRefresh
        )
      }

      tampilkanPesan(
        error.response?.data?.message ||
        'Gagal menyimpan jadwal. Periksa kembali data dan koneksi backend.',
        'error'
      )
    } finally {
      setLoadingSimpan(false)
    }
  }

  // HAPUS SESI
  const handleHapusSesi = async () => {
    if (!sesiHapus || loadingHapus) return

    if (Number(sesiHapus.jumlahBooking || 0) > 0) {
      tampilkanPesan(
        'Sesi tidak dapat dihapus karena sudah memiliki booking.',
        'error'
      )
      return
    }

    try {
      setLoadingHapus(true)

      await api.delete(
        `/admin/jadwal/${sesiHapus.id}`
      )

      const dataTerbaru = await ambilJadwalTerbaru()
      setJadwal(dataTerbaru)

      setModalHapusOpen(false)
      setSesiHapus(null)

      tampilkanPesan('Sesi berhasil dihapus.')
    } catch (error) {
      console.error(
        'Gagal menghapus jadwal:',
        error.response?.data || error
      )

      tampilkanPesan(
        error.response?.data?.message ||
        'Gagal menghapus sesi. Silakan coba lagi.',
        'error'
      )
    } finally {
      setLoadingHapus(false)
    }
  }

  const tanggalSekarang = new Date().toLocaleDateString(
    'id-ID',
    {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }
  )

  return (
    <div className="min-h-screen min-w-0 text-[#F5F5F5]">

      {/* NOTIFIKASI */}
      {pesan && (
        <>
          <style>
            {`
              @keyframes toastSlideIn {
                from {
                  opacity: 0;
                  transform: translateX(35px);
                }
                to {
                  opacity: 1;
                  transform: translateX(0);
                }
              }

              @keyframes toastProgress {
                from {
                  width: 100%;
                }
                to {
                  width: 0%;
                }
              }
            `}
          </style>

          <div
            role={jenisPesan === 'error' ? 'alert' : 'status'}
            className={`fixed bottom-5 right-4 z-[100] w-[calc(100%-32px)] max-w-sm overflow-hidden rounded-2xl border bg-[#1F1F1F] shadow-2xl shadow-black/40 sm:right-5 ${
              jenisPesan === 'error'
                ? 'border-red-500/30'
                : 'border-green-500/30'
            }`}
            style={{
              animation: 'toastSlideIn 0.3s ease-out',
            }}
          >
            <div className="flex items-start gap-3 p-4">
              <div
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${
                  jenisPesan === 'error'
                    ? 'bg-red-500/15 text-red-400'
                    : 'bg-green-500/15 text-green-400'
                }`}
              >
                <span className="text-xl">
                  {jenisPesan === 'error' ? '!' : '✓'}
                </span>
              </div>

              <div className="min-w-0 flex-1">
                <p className="font-semibold text-white">
                  {jenisPesan === 'error'
                    ? 'Terjadi Kesalahan'
                    : 'Berhasil!'}
                </p>

                <p className="mt-1 text-sm leading-relaxed text-[#B8B8B8]">
                  {pesan}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setPesan('')}
                className="text-xl leading-none text-gray-400 transition hover:text-white active:scale-90"
                aria-label="Tutup notifikasi"
              >
                ×
              </button>
            </div>

            <div className="h-1 w-full bg-white/5">
              <div
                className={`h-full ${
                  jenisPesan === 'error'
                    ? 'bg-red-500'
                    : 'bg-green-500'
                }`}
                style={{
                  animation: 'toastProgress 3.5s linear forwards',
                }}
              />
            </div>
          </div>
        </>
      )}

      {/* HEADER */}
      <div className="mb-7 flex animate-[fadeUp_0.5s_ease-out_both] flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0">
          <h1 className="page-title-enter text-2xl font-bold text-white transition-colors duration-300 hover:text-[#F01E2C] sm:text-3xl">
            Kelola Jadwal
          </h1>

          <p className="page-subtitle-enter mt-2 text-sm leading-relaxed text-[#888888]">
            Atur sesi latihan, waktu, dan kapasitas booking Go Work Out Kediri.
          </p>
        </div>

        <div className="page-date-enter flex w-fit max-w-full items-center gap-2 rounded-xl border border-[#303030] bg-[#1A1A1A] px-4 py-2.5 text-xs text-[#B8B8B8] transition-all duration-300 hover:border-[#F01E2C]/60 hover:bg-[#20191A] hover:text-white">
          <FiCalendar className="shrink-0 text-[#B8B8B8]" />

          <span className="font-medium">
            {tanggalSekarang}
          </span>
        </div>
      </div>

      {/* LOADING */}
      {loadingJadwal && (
        <div className="mb-5 rounded-xl border border-white/10 bg-[#1A1A1A] px-4 py-3 text-xs text-[#AAAAAA]">
          Memuat data jadwal dari server...
        </div>
      )}

      {/* STATISTIK */}
      <div className="animate-[fadeUp_0.5s_ease-out_both]">
        <StatistikJadwal jadwal={jadwal} />
      </div>

      {/* KONTEN UTAMA */}
      <div className="mt-6 grid min-w-0 grid-cols-1 items-start gap-5 sm:gap-6 xl:grid-cols-[1fr_1.15fr]">

        <div className="animate-[fadeUp_0.5s_ease-out_both]">
          <KalenderJadwal
            jadwal={jadwal}
            tanggalAktif={tanggalAktif}
            tanggalTerpilih={tanggalTerpilih}
            onToggleTanggal={toggleTanggal}
            onResetPilihan={resetPilihanTanggal}
            onPilihTanggal={pilihTanggalAktif}
          />
        </div>

        <div className="flex min-w-0 flex-col gap-5 sm:gap-6">
          <div className="animate-[fadeUp_0.5s_ease-out_both]">
            <DaftarSesi
              jadwal={jadwal}
              tanggalAktif={tanggalAktif}
              tanggalTerpilih={tanggalTerpilih}
              onPilihTanggal={pilihTanggalAktif}
              onTambah={bukaTambahSesi}
              onEdit={bukaEditSesi}
              onHapus={bukaHapusSesi}
            />
          </div>

          <div className="animate-[fadeUp_0.5s_ease-out_both]">
            <JadwalMendatang jadwal={jadwal} />
          </div>
        </div>
      </div>

      {/* MODAL SESI */}
      <ModalSesi
        isOpen={modalSesiOpen}
        onClose={tutupModalSesi}
        onSimpan={handleSimpanSesi}
        sesiEdit={sesiEdit}
        jadwal={jadwal}
        tanggalAktif={tanggalAktif}
        tanggalTerpilih={tanggalTerpilih}
      />

      {/* MODAL HAPUS */}
      <ModalHapusSesi
        isOpen={modalHapusOpen}
        sesi={sesiHapus}
        onClose={tutupModalHapus}
        onKonfirmasi={handleHapusSesi}
      />
    </div>
  )
}

export default KelolaJadwal

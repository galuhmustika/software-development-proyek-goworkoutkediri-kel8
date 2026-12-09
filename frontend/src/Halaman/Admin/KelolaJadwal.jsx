import { useEffect, useState } from 'react'
import { FiCalendar } from 'react-icons/fi'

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
  return new Date(`${tanggal}T00:00:00`).toLocaleDateString(
    'id-ID',
    {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }
  )
}

// Mengubah jam HH:mm menjadi angka menit.
function waktuKeMenit(waktu) {
  if (!waktu || !waktu.includes(':')) return 0

  const [jam, menit] = waktu.split(':').map(Number)

  return jam * 60 + menit
}

// Memeriksa apakah dua rentang waktu bertabrakan.
function waktuBertabrakan(
  jamMulaiA,
  jamSelesaiA,
  jamMulaiB,
  jamSelesaiB
) {
  const mulaiA = waktuKeMenit(jamMulaiA)
  const selesaiA = waktuKeMenit(jamSelesaiA)
  const mulaiB = waktuKeMenit(jamMulaiB)
  const selesaiB = waktuKeMenit(jamSelesaiB)

  return mulaiA < selesaiB && selesaiA > mulaiB
}

function KelolaJadwal() {
  const hariIni = tanggalHariIni()

  const [jadwal, setJadwal] = useState([])
  const [tanggalTerpilih, setTanggalTerpilih] = useState([hariIni])
  const [tanggalAktif, setTanggalAktif] = useState(hariIni)

  const [modalSesiOpen, setModalSesiOpen] = useState(false)
  const [modalHapusOpen, setModalHapusOpen] = useState(false)

  const [sesiEdit, setSesiEdit] = useState(null)
  const [sesiHapus, setSesiHapus] = useState(null)

  const [pesan, setPesan] = useState('')
  const [jenisPesan, setJenisPesan] = useState('success')

  // Notifikasi menghilang otomatis.
  useEffect(() => {
    if (!pesan) return

    const timer = setTimeout(() => {
      setPesan('')
    }, 3500)

    return () => clearTimeout(timer)
  }, [pesan])

  const tampilkanPesan = (teks, jenis = 'success') => {
    setPesan(teks)
    setJenisPesan(jenis)
  }

  // Memilih atau membatalkan tanggal pada kalender.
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

  // Memilih tanggal aktif sekaligus memasukkannya ke pilihan.
  const pilihTanggalAktif = (tanggal) => {
    setTanggalAktif(tanggal)

    setTanggalTerpilih((sebelumnya) =>
      sebelumnya.includes(tanggal)
        ? sebelumnya
        : [...sebelumnya, tanggal].sort()
    )
  }

  // Menghapus seluruh pilihan tanggal.
  const resetPilihanTanggal = () => {
    setTanggalTerpilih([])
    setTanggalAktif('')
  }

  // Membuka modal tambah sesi.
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

  // Membuka modal edit sesi.
  const bukaEditSesi = (sesi) => {
    setSesiEdit(sesi)
    setModalSesiOpen(true)
  }

  // Membuka modal hapus sesi.
  const bukaHapusSesi = (sesi) => {
    setSesiHapus(sesi)
    setModalHapusOpen(true)
  }

  const tutupModalSesi = () => {
    setModalSesiOpen(false)
    setSesiEdit(null)
  }

  const tutupModalHapus = () => {
    setModalHapusOpen(false)
    setSesiHapus(null)
  }

  // Menyimpan sesi baru atau memperbarui sesi lama.
  const handleSimpanSesi = (dataBaru) => {
    // =========================
    // MODE EDIT
    // =========================
    if (sesiEdit) {
      const kuota = Number(dataBaru.kuota)
      const jumlahBooking = Number(
        sesiEdit.jumlahBooking || 0
      )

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

      const bentrok = jadwal.some((item) => {
        if (item.id === sesiEdit.id) return false
        if (item.tanggal !== sesiEdit.tanggal) return false
        if (dataBaru.status !== 'Aktif') return false
        if (item.status !== 'Aktif') return false

        return waktuBertabrakan(
          dataBaru.jamMulai,
          dataBaru.jamSelesai,
          item.jamMulai,
          item.jamSelesai
        )
      })

      if (bentrok) {
        tampilkanPesan(
          'Gagal memperbarui sesi karena jam bertabrakan dengan sesi aktif lainnya.',
          'error'
        )
        return
      }

      setJadwal((sebelumnya) =>
        sebelumnya.map((item) =>
          item.id === sesiEdit.id
            ? {
                ...item,
                jamMulai: dataBaru.jamMulai,
                jamSelesai: dataBaru.jamSelesai,
                kuota,
                catatan: dataBaru.catatan || '',
                status: dataBaru.status,
                tanggal: sesiEdit.tanggal,
              }
            : item
        )
      )

      pilihTanggalAktif(sesiEdit.tanggal)
      tutupModalSesi()
      tampilkanPesan('Sesi berhasil diperbarui.')

      return
    }

    // =========================
    // MODE TAMBAH
    // =========================
    const daftarSesiBaru = Array.isArray(
      dataBaru.sesiPerTanggal
    )
      ? dataBaru.sesiPerTanggal
      : []

    if (daftarSesiBaru.length === 0) {
      tampilkanPesan(
        'Tidak ada sesi yang dapat disimpan.',
        'error'
      )
      return
    }

    // Pastikan tidak ada tanggal yang masuk dua kali.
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

    // Validasi jam dan kuota setiap sesi.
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
    }

    // Periksa bentrok dengan jadwal yang sudah ada.
    for (const sesi of daftarSesiBaru) {
      if (sesi.status !== 'Aktif') continue

      const sesiLama = jadwal.find((item) => {
        if (item.tanggal !== sesi.tanggal) return false
        if (item.status !== 'Aktif') return false

        return waktuBertabrakan(
          sesi.jamMulai,
          sesi.jamSelesai,
          item.jamMulai,
          item.jamSelesai
        )
      })

      if (sesiLama) {
        tampilkanPesan(
          `Jam ${sesi.jamMulai}–${sesi.jamSelesai} bertabrakan dengan sesi ${sesiLama.jamMulai}–${sesiLama.jamSelesai} pada ${formatTanggal(sesi.tanggal)}.`,
          'error'
        )
        return
      }
    }

    // Buat satu data sesi untuk setiap tanggal.
    const waktuDibuat = new Date().toISOString()

    const sesiDenganId = daftarSesiBaru.map(
      (sesi, index) => ({
        id: `${Date.now()}-${index}-${Math.random()
          .toString(36)
          .slice(2, 7)}`,
        tanggal: sesi.tanggal,
        jamMulai: sesi.jamMulai,
        jamSelesai: sesi.jamSelesai,
        kuota: Number(sesi.kuota),
        jumlahBooking: 0,
        catatan: sesi.catatan || '',
        status: sesi.status || 'Aktif',
        dibuatPada: waktuDibuat,
      })
    )

    setJadwal((sebelumnya) => [
      ...sebelumnya,
      ...sesiDenganId,
    ])

    const tanggalTersimpan = [
      ...new Set(
        sesiDenganId.map((item) => item.tanggal)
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

    tutupModalSesi()

    tampilkanPesan(
      `Berhasil membuat ${sesiDenganId.length} sesi dari ${tanggalTersimpan.length} tanggal.`
    )
  }

  // Menghapus satu sesi.
  const handleHapusSesi = () => {
    if (!sesiHapus) return

    if (Number(sesiHapus.jumlahBooking || 0) > 0) {
      tampilkanPesan(
        'Sesi tidak dapat dihapus karena sudah memiliki booking.',
        'error'
      )
      return
    }

    setJadwal((sebelumnya) =>
      sebelumnya.filter(
        (item) => item.id !== sesiHapus.id
      )
    )

    tutupModalHapus()
    tampilkanPesan('Sesi berhasil dihapus.')
  }

  // Tanggal saat ini untuk header.
  const tanggalSekarang = new Date().toLocaleDateString(
    'id-ID',
    {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }
  )

  // Animasi masuk bertahap pada wrapper.
  const animasiCard = (delay) => ({
    animationDelay: `${delay}ms`,
  })

  const cardAnimation =
    'animate-[fadeUp_0.5s_ease-out_both]'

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
                  animation:
                    'toastProgress 3.5s linear forwards',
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

      {/* STATISTIK JADWAL */}
      <div
        className={cardAnimation}
        style={animasiCard(100)}
      >
        <StatistikJadwal jadwal={jadwal} />
      </div>

      {/* KONTEN UTAMA */}
      <div className="mt-6 grid min-w-0 grid-cols-1 items-start gap-5 sm:gap-6 xl:grid-cols-[1fr_1.15fr]">

        {/* KOLOM KIRI: KALENDER */}
        <div
          className={cardAnimation}
          style={animasiCard(200)}
        >
          <KalenderJadwal
            jadwal={jadwal}
            tanggalAktif={tanggalAktif}
            tanggalTerpilih={tanggalTerpilih}
            onToggleTanggal={toggleTanggal}
            onResetPilihan={resetPilihanTanggal}
            onPilihTanggal={pilihTanggalAktif}
          />
        </div>

        {/* KOLOM KANAN */}
        <div className="flex min-w-0 flex-col gap-5 sm:gap-6">

          {/* DAFTAR SESI */}
          <div
            className={cardAnimation}
            style={animasiCard(300)}
          >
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

          {/* JADWAL MENDATANG */}
          <div
            className={cardAnimation}
            style={animasiCard(400)}
          >
            <JadwalMendatang jadwal={jadwal} />
          </div>

        </div>
      </div>

      {/* MODAL TAMBAH / EDIT SESI */}
      <ModalSesi
        isOpen={modalSesiOpen}
        onClose={tutupModalSesi}
        onSimpan={handleSimpanSesi}
        sesiEdit={sesiEdit}
        jadwal={jadwal}
        tanggalAktif={tanggalAktif}
        tanggalTerpilih={tanggalTerpilih}
      />

      {/* MODAL HAPUS SESI */}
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
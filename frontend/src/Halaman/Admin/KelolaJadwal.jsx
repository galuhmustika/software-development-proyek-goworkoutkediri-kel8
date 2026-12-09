
import { useState } from 'react'
import { FiCalendar } from 'react-icons/fi'

import StatistikJadwal from '../../components/KelolaJadwal/StatistikJadwal'
import KalenderJadwal from '../../components/KelolaJadwal/KalenderJadwal'
import DaftarSesi from '../../components/KelolaJadwal/DaftarSesi'
import ModalSesi from '../../components/KelolaJadwal/ModalSesi'
import ModalHapusSesi from '../../components/KelolaJadwal/ModalHapusSesi'

function tanggalHariIni() {
  const sekarang = new Date()

  const tahun = sekarang.getFullYear()
  const bulan = String(sekarang.getMonth() + 1).padStart(2, '0')
  const hari = String(sekarang.getDate()).padStart(2, '0')

  return `${tahun}-${bulan}-${hari}`
}

function KelolaJadwal() {
  // Data jadwal sementara menggunakan state
  const [jadwal, setJadwal] = useState([])
  const [tanggalAktif, setTanggalAktif] = useState(tanggalHariIni())

  const [modalSesiOpen, setModalSesiOpen] = useState(false)
  const [modalHapusOpen, setModalHapusOpen] = useState(false)

  const [sesiEdit, setSesiEdit] = useState(null)
  const [sesiHapus, setSesiHapus] = useState(null)

  const [pesan, setPesan] = useState('')
  const [jenisPesan, setJenisPesan] = useState('success')

  // Notifikasi
  const tampilkanPesan = (teks, jenis = 'success') => {
    setPesan(teks)
    setJenisPesan(jenis)
  }

  // Membuka modal tambah
  const bukaTambahSesi = () => {
    setSesiEdit(null)
    setModalSesiOpen(true)
  }

  // Membuka modal edit
  const bukaEditSesi = (sesi) => {
    setSesiEdit(sesi)
    setModalSesiOpen(true)
  }

  // Membuka modal hapus
  const bukaHapusSesi = (sesi) => {
    setSesiHapus(sesi)
    setModalHapusOpen(true)
  }

  // Menutup modal sesi
  const tutupModalSesi = () => {
    setModalSesiOpen(false)
    setSesiEdit(null)
  }

  // Menutup modal hapus
  const tutupModalHapus = () => {
    setModalHapusOpen(false)
    setSesiHapus(null)
  }

  // Memeriksa jadwal yang bertabrakan
  const cekBentrokSesi = (dataBaru, idDikecualikan = null) => {
    if (dataBaru.status !== 'Aktif') return false

    return jadwal.some((sesi) => {
      if (sesi.id === idDikecualikan) return false
      if (sesi.tanggal !== dataBaru.tanggal) return false
      if (sesi.status !== 'Aktif') return false

      return (
        dataBaru.jamMulai < sesi.jamSelesai &&
        dataBaru.jamSelesai > sesi.jamMulai
      )
    })
  }

  // Menyimpan sesi baru atau perubahan sesi
  const handleSimpanSesi = (dataBaru) => {
    if (!dataBaru.tanggal || !dataBaru.jamMulai || !dataBaru.jamSelesai) {
      tampilkanPesan('Lengkapi tanggal dan waktu sesi.', 'error')
      return
    }

    if (dataBaru.jamMulai >= dataBaru.jamSelesai) {
      tampilkanPesan('Jam selesai harus lebih besar dari jam mulai.', 'error')
      return
    }

    if (Number(dataBaru.kuota) < 1) {
      tampilkanPesan('Kuota sesi minimal 1 peserta.', 'error')
      return
    }

    if (cekBentrokSesi(dataBaru, sesiEdit?.id)) {
      tampilkanPesan(
        'Jadwal bertabrakan dengan sesi aktif lainnya.',
        'error'
      )
      return
    }

    if (sesiEdit) {
      setJadwal((prev) =>
        prev.map((sesi) =>
          sesi.id === sesiEdit.id
            ? {
                ...sesi,
                ...dataBaru,
                id: sesi.id,
                jumlahBooking: sesi.jumlahBooking || 0,
              }
            : sesi
        )
      )

      tampilkanPesan('Sesi berhasil diperbarui.')
    } else {
      const sesiBaru = {
        ...dataBaru,
        id: `JAD-${Date.now()}`,
        kuota: Number(dataBaru.kuota),
        jumlahBooking: 0,
        dibuatPada: new Date().toISOString(),
      }

      setJadwal((prev) => [...prev, sesiBaru])

      tampilkanPesan('Sesi berhasil ditambahkan.')
    }

    setTanggalAktif(dataBaru.tanggal)
    tutupModalSesi()
  }

  // Menghapus sesi
  const handleHapusSesi = () => {
    if (!sesiHapus) return

    if (Number(sesiHapus.jumlahBooking || 0) > 0) {
      tampilkanPesan(
        'Sesi tidak dapat dihapus karena sudah memiliki booking.',
        'error'
      )
      return
    }

    setJadwal((prev) =>
      prev.filter((sesi) => sesi.id !== sesiHapus.id)
    )

    tutupModalHapus()
    tampilkanPesan('Sesi berhasil dihapus.')
  }

  // Tanggal hari ini untuk header
  const tanggalSekarang = new Date().toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })

  return (
    <div className="min-h-screen min-w-0 text-[#F5F5F5]">

      {/* NOTIFIKASI */}
      {pesan && (
        <div
          role="status"
          className={`mb-6 flex items-center justify-between gap-3 rounded-xl border p-4 text-sm ${
            jenisPesan === 'error'
              ? 'border-red-500/20 bg-red-500/10 text-red-400'
              : 'border-green-500/20 bg-green-500/10 text-green-400'
          }`}
        >
          <p>{pesan}</p>

          <button
            type="button"
            onClick={() => setPesan('')}
            className="shrink-0 font-bold"
            aria-label="Tutup notifikasi"
          >
            ×
          </button>
        </div>
      )}

      {/* HEADER */}
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Kelola Jadwal
          </h1>

          <p className="mt-2 text-sm text-[#B8B8B8]">
            Atur sesi latihan, waktu, dan kapasitas booking Go Work Out Kediri.
          </p>
        </div>

        <div className="flex w-fit items-center gap-2 rounded-xl border border-white/10 bg-[#1F1F1F] px-4 py-3">
          <FiCalendar className="text-[#F01E2C]" />

          <span className="text-sm font-medium text-gray-300">
            {tanggalSekarang}
          </span>
        </div>
      </div>

      {/* STATISTIK */}
      <StatistikJadwal jadwal={jadwal} />

      {/* KALENDER DAN DAFTAR SESI */}
      <div className="grid min-w-0 grid-cols-1 items-start gap-6 xl:grid-cols-[1fr_1.15fr]">
        <KalenderJadwal
          jadwal={jadwal}
          tanggalAktif={tanggalAktif}
          onPilihTanggal={setTanggalAktif}
        />

        <DaftarSesi
          jadwal={jadwal}
          tanggalAktif={tanggalAktif}
          onTambah={bukaTambahSesi}
          onEdit={bukaEditSesi}
          onHapus={bukaHapusSesi}
        />
      </div>

      {/* MODAL TAMBAH DAN EDIT */}
      <ModalSesi
        isOpen={modalSesiOpen}
        onClose={tutupModalSesi}
        onSimpan={handleSimpanSesi}
        sesiEdit={sesiEdit}
        jadwal={jadwal}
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

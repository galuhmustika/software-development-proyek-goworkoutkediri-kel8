
import { useMemo, useState } from 'react'
import { FiCalendar, FiImage, FiPlus } from 'react-icons/fi'

import FilterGaleri from '../../components/KelolaGaleri/FilterGaleri'
import DaftarGaleri from '../../components/KelolaGaleri/DaftarGaleri'
import ModalGaleri from '../../components/KelolaGaleri/ModalGaleri'
import ModalHapusGaleri from '../../components/KelolaGaleri/ModalHapusGaleri'

function ambilTanggalHariIni() {
  const sekarang = new Date()
  const tahun = sekarang.getFullYear()
  const bulan = String(sekarang.getMonth() + 1).padStart(2, '0')
  const hari = String(sekarang.getDate()).padStart(2, '0')

  return `${tahun}-${bulan}-${hari}`
}

function KelolaGaleri() {
  // DATA SEMENTARA, BELUM MENGGUNAKAN PENYIMPANAN
  const [galeri, setGaleri] = useState([])

  const [pencarian, setPencarian] = useState('')
  const [tanggal, setTanggal] = useState('')
  const [urutan, setUrutan] = useState('terbaru')

  const [modalGaleri, setModalGaleri] = useState(false)
  const [modeModal, setModeModal] = useState('tambah')
  const [galeriAktif, setGaleriAktif] = useState(null)

  const [modalHapus, setModalHapus] = useState(null)
  const [notifikasi, setNotifikasi] = useState('')

  // ANIMASI KEMUNCULAN
  const animasiCard = (delay) => ({
    animationDelay: `${delay}ms`,
  })

  const cardAnimation =
    'animate-[fadeUp_0.5s_ease-out_both]'

  // FILTER DAN PENGURUTAN GALERI
  const galeriTampil = useMemo(() => {
    const kataKunci = pencarian.toLowerCase().trim()

    const hasilFilter = galeri.filter((item) => {
      const cocokPencarian =
        item.judul.toLowerCase().includes(kataKunci) ||
        item.caption.toLowerCase().includes(kataKunci)

      const cocokTanggal =
        !tanggal || item.tanggal === tanggal

      return cocokPencarian && cocokTanggal
    })

    return [...hasilFilter].sort((a, b) => {
      if (urutan === 'terbaru') {
        return new Date(b.dibuatPada) - new Date(a.dibuatPada)
      }

      if (urutan === 'terlama') {
        return new Date(a.dibuatPada) - new Date(b.dibuatPada)
      }

      if (urutan === 'judul-az') {
        return a.judul.localeCompare(b.judul, 'id')
      }

      if (urutan === 'judul-za') {
        return b.judul.localeCompare(a.judul, 'id')
      }

      return 0
    })
  }, [galeri, pencarian, tanggal, urutan])

  // NOTIFIKASI
  const tampilkanNotifikasi = (pesan) => {
    setNotifikasi(pesan)

    window.setTimeout(() => {
      setNotifikasi('')
    }, 3000)
  }

  // BUKA TAMBAH
  const bukaTambah = () => {
    setModeModal('tambah')
    setGaleriAktif(null)
    setModalGaleri(true)
  }

  // BUKA EDIT
  const bukaEdit = (item) => {
    setModeModal('edit')
    setGaleriAktif(item)
    setModalGaleri(true)
  }

  // SIMPAN FOTO SEMENTARA
  const simpanGaleri = (data) => {
    if (modeModal === 'tambah') {
      const fotoBaru = {
        id: `galeri-${Date.now()}`,
        judul: data.judul,
        caption: data.caption,
        foto: data.foto,
        tanggal: ambilTanggalHariIni(),
        dibuatPada: new Date().toISOString(),
        diperbaruiPada: new Date().toISOString(),
      }

      setGaleri((prev) => [fotoBaru, ...prev])
    } else {
      setGaleri((prev) =>
        prev.map((item) =>
          item.id === galeriAktif.id
            ? {
                ...item,
                judul: data.judul,
                caption: data.caption,
                foto: data.foto,
                diperbaruiPada: new Date().toISOString(),
              }
            : item
        )
      )
    }

    setModalGaleri(false)
    setGaleriAktif(null)

    tampilkanNotifikasi(
      modeModal === 'tambah'
        ? 'Foto berhasil ditambahkan ke galeri.'
        : 'Foto dan keterangannya berhasil diperbarui.'
    )
  }

  // BUKA HAPUS
  const bukaHapus = (item) => {
    setModalHapus(item)
  }

  // HAPUS FOTO
  const konfirmasiHapus = () => {
    if (!modalHapus) return

    setGaleri((prev) =>
      prev.filter((item) => item.id !== modalHapus.id)
    )

    setModalHapus(null)
    tampilkanNotifikasi('Foto berhasil dihapus dari galeri.')
  }

  return (
    <div className="min-h-screen min-w-0 w-full text-white">
      <div className="mx-auto w-full max-w-[1600px] space-y-6">

        {/* HEADER HALAMAN */}
        <div
          className={`${cardAnimation} mb-7 flex flex-wrap items-end justify-between gap-3`}
          style={animasiCard(0)}
        >
          <div>
            <h1 className="page-title-enter text-2xl font-bold text-white transition-colors duration-300 hover:text-[#F01E2C] sm:text-3xl">
              Kelola Galeri
            </h1>

            <p className="page-subtitle-enter mt-2 text-sm text-[#888888]">
              Kelola foto dan dokumentasi kegiatan Go Work Out Kediri.
            </p>
          </div>

          <div className="page-date-enter flex items-center gap-2 rounded-xl border border-[#303030] bg-[#1A1A1A] px-4 py-2.5 text-xs text-[#B8B8B8] transition-all duration-300 hover:border-[#F01E2C]/60 hover:bg-[#20191A] hover:text-white">
            <FiCalendar size={14} />

            {new Date().toLocaleDateString('id-ID', {
              day: 'numeric',
              month: 'long',
              year: 'numeric',
            })}
          </div>
        </div>

        {/* NOTIFIKASI */}
        {notifikasi && (
          <div className="animate-[fadeUp_0.3s_ease-out_both] rounded-xl border border-green-500/20 bg-green-500/10 px-4 py-3 text-xs text-green-400">
            {notifikasi}
          </div>
        )}

        {/* FILTER GALERI */}
        <div
          className={cardAnimation}
          style={animasiCard(100)}
        >
          <FilterGaleri
            pencarian={pencarian}
            setPencarian={setPencarian}
            tanggal={tanggal}
            setTanggal={setTanggal}
            urutan={urutan}
            setUrutan={setUrutan}
          />
        </div>

        {/* JUDUL KOLEKSI DAN TOMBOL TAMBAH */}
        <div
          className={`${cardAnimation} flex flex-wrap items-center justify-between gap-3 pt-1`}
          style={animasiCard(200)}
        >
          <div className="flex items-center gap-2">
            <FiImage size={17} className="text-[#F01E2C]" />

            <h2 className="text-sm font-semibold text-white">
              Koleksi Foto
            </h2>

            <span className="rounded-md bg-[#252525] px-2 py-1 text-[10px] font-semibold text-[#B8B8B8]">
              {galeriTampil.length}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <p className="hidden text-[10px] text-[#777777] sm:block sm:text-xs">
              Menampilkan {galeriTampil.length} dari {galeri.length} foto
            </p>

            <button
              type="button"
              onClick={bukaTambah}
              className="gwo-button inline-flex items-center gap-2 rounded-xl bg-[#F01E2C] px-4 py-2.5 text-xs font-semibold text-white transition-all duration-300 hover:bg-[#D91825] active:scale-95"
            >
              <FiPlus size={15} />
              Tambah Foto
            </button>
          </div>
        </div>

        {/* DAFTAR FOTO */}
        <div
          className={cardAnimation}
          style={animasiCard(300)}
        >
          <DaftarGaleri
            galeri={galeriTampil}
            onEdit={bukaEdit}
            onHapus={bukaHapus}
          />
        </div>

      </div>

      {/* MODAL TAMBAH DAN EDIT */}
      {modalGaleri && (
        <ModalGaleri
          mode={modeModal}
          data={galeriAktif}
          onClose={() => {
            setModalGaleri(false)
            setGaleriAktif(null)
          }}
          onSimpan={simpanGaleri}
        />
      )}

      {/* MODAL HAPUS */}
      {modalHapus && (
        <ModalHapusGaleri
          data={modalHapus}
          onClose={() => setModalHapus(null)}
          onKonfirmasi={konfirmasiHapus}
        />
      )}
    </div>
  )
}

export default KelolaGaleri


import { useState } from 'react'
import { FiCalendar } from 'react-icons/fi'

import StatistikBooking from '../../components/KelolaBooking/StatistikBooking'
import TabelBooking from '../../components/KelolaBooking/TabelBooking'
import ModalEditBooking from '../../components/KelolaBooking/ModalEditBooking'
import ModalKonfirmasiBooking from '../../components/KelolaBooking/ModalKonfirmasiBooking'

function KelolaBooking() {
  const [booking, setBooking] = useState([
    {
      id: 'GWO-001',
      inisial: 'AP',
      nama: 'Andi Pratama',
      whatsapp: '081234567890',
      gender: 'Laki-laki',
      kondisiKesehatan: 'Tidak ada keluhan',
      tujuan: 'Meningkatkan kekuatan otot',
      alamat: 'Kediri, Jawa Timur',
      catatan: '',
      program: 'Personal Home',
      pelatih: 'Coach Elle',
      jadwal: '08 Des 2026 · 07.00',
      totalBiaya: 'Rp30.000',
      metodePembayaran: 'Cash',
      status: 'Menunggu Konfirmasi',
    },
    {
      id: 'GWO-002',
      inisial: 'SR',
      nama: 'Siti Rahma',
      whatsapp: '081234567891',
      gender: 'Perempuan',
      kondisiKesehatan: 'Tidak ada keluhan',
      tujuan: 'Menjaga kebugaran tubuh',
      alamat: 'Mojoroto, Kediri',
      catatan: '',
      program: 'Personal Home',
      pelatih: 'Coach Erika',
      jadwal: '08 Des 2026 · 08.00',
      totalBiaya: 'Rp35.000',
      metodePembayaran: 'QRIS',
      status: 'Dikonfirmasi',
    },
    {
      id: 'GWO-003',
      inisial: 'BS',
      nama: 'Budi Santoso',
      whatsapp: '081234567892',
      gender: 'Laki-laki',
      kondisiKesehatan: 'Tidak ada keluhan',
      tujuan: 'Membangun massa otot',
      alamat: 'Pare, Kediri',
      catatan: '',
      program: 'Group Home',
      jumlahPeserta: 2,
      pelatih: 'Coach Ardian',
      jadwal: '09 Des 2026 · 09.00',
      totalBiaya: 'Rp75.000',
      metodePembayaran: 'BRI',
      status: 'Selesai',
    },
    {
      id: 'GWO-004',
      inisial: 'DA',
      nama: 'Dewi Anggraini',
      whatsapp: '081234567893',
      gender: 'Perempuan',
      kondisiKesehatan: 'Riwayat cedera lutut',
      tujuan: 'Menurunkan berat badan',
      alamat: 'Pesantren, Kediri',
      catatan: 'Latihan dengan intensitas ringan',
      program: 'Personal Home',
      pelatih: 'Coach Galuh',
      jadwal: '09 Des 2026 · 19.30',
      totalBiaya: 'Rp30.000',
      metodePembayaran: 'Cash',
      status: 'Menunggu Konfirmasi',
    },
    {
      id: 'GWO-005',
      inisial: 'RM',
      nama: 'Rizky Maulana',
      whatsapp: '081234567894',
      gender: 'Laki-laki',
      kondisiKesehatan: 'Tidak ada keluhan',
      tujuan: 'Meningkatkan stamina',
      alamat: 'Ngasem, Kediri',
      catatan: '',
      program: 'Personal Home',
      pelatih: 'Coach Vena',
      jadwal: '10 Des 2026 · 10.00',
      totalBiaya: 'Rp30.000',
      metodePembayaran: 'QRIS',
      status: 'Dikonfirmasi',
    },
    {
      id: 'GWO-006',
      inisial: 'NF',
      nama: 'Nadia Fitri',
      whatsapp: '081234567895',
      gender: 'Perempuan',
      kondisiKesehatan: 'Tidak ada keluhan',
      tujuan: 'Meningkatkan fleksibilitas',
      alamat: 'Gurah, Kediri',
      catatan: '',
      program: 'Group Home',
      jumlahPeserta: 2,
      pelatih: 'Coach Elle',
      jadwal: '11 Des 2026 · 07.00',
      totalBiaya: 'Rp55.000',
      metodePembayaran: 'BRI',
      status: 'Dibatalkan',
    },
  ])

  const [pencarian, setPencarian] = useState('')
  const [filterAktif, setFilterAktif] = useState('Semua')

  const [modalBooking, setModalBooking] = useState(null)
  const [modeModal, setModeModal] = useState('edit')

  const [bookingTerpilih, setBookingTerpilih] = useState(null)
  const [tipeKonfirmasi, setTipeKonfirmasi] = useState(null)

  // MELIHAT DETAIL BOOKING
  const handleDetail = (item) => {
    setModalBooking(item)
    setModeModal('detail')
  }

  // MEMBUKA FORM EDIT BOOKING
  const handleEdit = (item) => {
    setModalBooking(item)
    setModeModal('edit')
  }

  // SIMPAN PERUBAHAN DATA PELANGGAN
  const handleSimpanEdit = (id, dataBaru) => {
    setBooking((dataSebelumnya) =>
      dataSebelumnya.map((item) =>
        item.id === id
          ? {
              ...item,
              ...dataBaru,
              inisial: (dataBaru.nama ?? item.nama)
                .trim()
                .split(/\s+/)
                .slice(0, 2)
                .map((kata) => kata.charAt(0).toUpperCase())
                .join(''),
            }
          : item
      )
    )

    // Modal tetap terbuka agar popup berhasil bisa ditampilkan.
  }

  // BUKA MODAL KONFIRMASI
  const bukaKonfirmasi = (item) => {
    setBookingTerpilih(item)
    setTipeKonfirmasi('konfirmasi')
  }

  // BUKA MODAL PEMBATALAN
  const bukaPembatalan = (item) => {
    setBookingTerpilih(item)
    setTipeKonfirmasi('batalkan')
  }

  // PROSES PERUBAHAN STATUS
  const handleProsesStatus = () => {
    if (!bookingTerpilih) return

    const statusBaru =
      tipeKonfirmasi === 'konfirmasi'
        ? 'Dikonfirmasi'
        : 'Dibatalkan'

    setBooking((dataSebelumnya) =>
      dataSebelumnya.map((item) =>
        item.id === bookingTerpilih.id
          ? { ...item, status: statusBaru }
          : item
      )
    )

    setBookingTerpilih(null)
    setTipeKonfirmasi(null)
  }

  return (
    <div className="min-w-0">

      {/* PAGE TITLE */}
      <div className="mb-7 flex flex-wrap items-end justify-between gap-3">

        {/* JUDUL DAN DESKRIPSI */}
        <div>
          <h1 className="page-title-enter text-2xl font-bold text-white transition-colors duration-300 hover:text-[#F01E2C] sm:text-3xl">
            Kelola Booking
          </h1>

          <p className="page-subtitle-enter mt-2 text-sm text-[#888888]">
            Kelola pesanan, konfirmasi, dan data pelanggan Go Work Out Kediri.
          </p>
        </div>

        {/* TANGGAL */}
        <div className="page-date-enter flex items-center gap-2 rounded-xl border border-[#303030] bg-[#1A1A1A] px-4 py-2.5 text-xs text-[#B8B8B8] transition-all duration-300 hover:border-[#F01E2C]/60 hover:bg-[#20191A] hover:text-white">
          <FiCalendar size={14} />

          {new Date().toLocaleDateString('id-ID', {
            day: 'numeric',
            month: 'long',
            year: 'numeric',
          })}
        </div>
      </div>

      {/* STATISTIK BOOKING */}
      <StatistikBooking booking={booking} />

      {/* TABEL BOOKING */}
      <TabelBooking
        booking={booking}
        pencarian={pencarian}
        setPencarian={setPencarian}
        filterAktif={filterAktif}
        setFilterAktif={setFilterAktif}
        onDetail={handleDetail}
        onEdit={handleEdit}
        onKonfirmasi={bukaKonfirmasi}
        onBatalkan={bukaPembatalan}
      />

      {/* MODAL DETAIL / EDIT */}
      {modalBooking && (
        <ModalEditBooking
          key={`${modalBooking.id}-${modeModal}`}
          booking={
            booking.find(
              (item) => item.id === modalBooking.id
            ) || modalBooking
          }
          mode={modeModal}
          onTutup={() => {
            setModalBooking(null)
          }}
          onSimpan={handleSimpanEdit}
        />
      )}

      {/* MODAL KONFIRMASI / PEMBATALAN */}
      {bookingTerpilih && (
        <ModalKonfirmasiBooking
          booking={
            booking.find(
              (item) => item.id === bookingTerpilih.id
            ) || bookingTerpilih
          }
          tipe={tipeKonfirmasi}
          onTutup={() => {
            setBookingTerpilih(null)
            setTipeKonfirmasi(null)
          }}
          onProses={handleProsesStatus}
        />
      )}

    </div>
  )
}

export default KelolaBooking

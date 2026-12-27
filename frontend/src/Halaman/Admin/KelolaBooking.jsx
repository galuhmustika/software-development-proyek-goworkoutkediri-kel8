
import { useState } from 'react'
import { FiCalendar } from 'react-icons/fi'

import api from '../../services/api'

import StatistikBooking from '../../components/KelolaBooking/StatistikBooking'
import TabelBooking from '../../components/KelolaBooking/TabelBooking'
import ModalEditBooking from '../../components/KelolaBooking/ModalEditBooking'
import ModalKonfirmasiBooking from '../../components/KelolaBooking/ModalKonfirmasiBooking'

function KelolaBooking({ booking = [], setBooking }) {
  const [pencarian, setPencarian] = useState('')
  const [filterAktif, setFilterAktif] = useState('Semua')

  const [modalBooking, setModalBooking] = useState(null)
  const [modeModal, setModeModal] = useState('edit')

  const [bookingTerpilih, setBookingTerpilih] = useState(null)
  const [tipeKonfirmasi, setTipeKonfirmasi] = useState(null)

  const [loadingStatus, setLoadingStatus] = useState(false)
  const [loadingEdit, setLoadingEdit] = useState(false)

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

  // SIMPAN PERUBAHAN DATA PELANGGAN KE BACKEND
  const handleSimpanEdit = async (id, dataBaru) => {
    if (loadingEdit) {
      throw new Error('Penyimpanan sedang berlangsung.')
    }

    const bookingLama = booking.find(
      (item) => String(item.id) === String(id)
    )

    if (!bookingLama) {
      alert('Data booking tidak ditemukan.')
      throw new Error('Data booking tidak ditemukan.')
    }

    // FIELD FRONTEND DISESUAIKAN DENGAN FIELD BACKEND
    const payload = {
      nama: dataBaru.nama ?? bookingLama.nama,

      no_whatsapp:
        dataBaru.whatsapp ??
        bookingLama.whatsapp ??
        bookingLama.no_whatsapp ??
        '',

      email:
        dataBaru.email ??
        bookingLama.email ??
        null,

      jenis_kelamin:
        dataBaru.gender ??
        dataBaru.jenisKelamin ??
        dataBaru.jenis_kelamin ??
        bookingLama.gender ??
        bookingLama.jenis_kelamin ??
        null,

      alamat:
        dataBaru.alamat ??
        bookingLama.alamat ??
        '',

      link_maps:
        dataBaru.maps ??
        dataBaru.link_maps ??
        bookingLama.maps ??
        bookingLama.link_maps ??
        null,

      kondisi:
        dataBaru.kondisiKesehatan ??
        dataBaru.kondisi ??
        bookingLama.kondisiKesehatan ??
        bookingLama.kondisi ??
        null,

      tujuan:
        dataBaru.tujuan ??
        bookingLama.tujuan ??
        null,
    }

    try {
      setLoadingEdit(true)

      await api.put(`/admin/booking/${id}`, payload)

      // PERBARUI DATA FRONTEND SETELAH API BERHASIL
      setBooking((dataSebelumnya) =>
        dataSebelumnya.map((item) => {
          if (String(item.id) !== String(id)) {
            return item
          }

          const namaBaru = payload.nama

          return {
            ...item,
            ...dataBaru,

            nama: namaBaru,
            whatsapp: payload.no_whatsapp,
            no_whatsapp: payload.no_whatsapp,

            gender: payload.jenis_kelamin,
            jenis_kelamin: payload.jenis_kelamin,

            alamat: payload.alamat,
            maps: payload.link_maps,
            link_maps: payload.link_maps,

            kondisiKesehatan: payload.kondisi,
            kondisi: payload.kondisi,

            tujuan: payload.tujuan,

            inisial: namaBaru
              .trim()
              .split(/\s+/)
              .slice(0, 2)
              .map((kata) => kata.charAt(0).toUpperCase())
              .join(''),
          }
        })
      )

      setModalBooking(null)

      return true
    } catch (error) {
      console.error(
        'Gagal memperbarui booking:',
        error.response?.data || error
      )

      alert(
        error.response?.data?.message ||
        'Gagal memperbarui data booking. Silakan coba lagi.'
      )

      throw error
    } finally {
      setLoadingEdit(false)
    }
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

  // PROSES PERUBAHAN STATUS MELALUI API
  const handleProsesStatus = async () => {
    if (!bookingTerpilih || loadingStatus) return

    const statusBaru =
      tipeKonfirmasi === 'konfirmasi'
        ? 'Dikonfirmasi'
        : 'Dibatalkan'

    try {
      setLoadingStatus(true)

      await api.patch(
        `/admin/booking/${bookingTerpilih.id}/status`,
        {
          status_booking: statusBaru,
        }
      )

      // PERBARUI DATA SETELAH API BERHASIL
      setBooking((dataSebelumnya) =>
        dataSebelumnya.map((item) =>
          String(item.id) === String(bookingTerpilih.id)
            ? {
                ...item,
                status: statusBaru,
                status_booking: statusBaru,
              }
            : item
        )
      )

      setBookingTerpilih(null)
      setTipeKonfirmasi(null)
    } catch (error) {
      console.error(
        'Gagal mengubah status booking:',
        error.response?.data || error
      )

      alert(
        error.response?.data?.message ||
        'Gagal mengubah status booking. Silakan coba lagi.'
      )
    } finally {
      setLoadingStatus(false)
    }
  }

  return (
    <div className="min-w-0">

      {/* PAGE TITLE */}
      <div className="mb-7 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="page-title-enter text-2xl font-bold text-white transition-colors duration-300 hover:text-[#F01E2C] sm:text-3xl">
            Kelola Booking
          </h1>

          <p className="page-subtitle-enter mt-2 text-sm text-[#888888]">
            Kelola pesanan, konfirmasi, dan data pelanggan Go WorkOut Kediri.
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
              (item) => String(item.id) === String(modalBooking.id)
            ) || modalBooking
          }
          mode={modeModal}
          onTutup={() => {
            if (loadingEdit) return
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
              (item) => String(item.id) === String(bookingTerpilih.id)
            ) || bookingTerpilih
          }
          tipe={tipeKonfirmasi}
          onTutup={() => {
            if (loadingStatus) return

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

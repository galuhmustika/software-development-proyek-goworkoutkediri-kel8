
import { useEffect, useMemo, useState } from 'react'
import { FiCalendar } from 'react-icons/fi'

import StatistikCash from '../../components/KelolaCash/StatistikCash'
import FilterCash from '../../components/KelolaCash/FilterCash'
import TabelCash from '../../components/KelolaCash/TabelCash'
import DetailCash from '../../components/KelolaCash/DetailCash'
import ModalInputCash from '../../components/KelolaCash/ModalInputCash'

// FORMAT RUPIAH
function formatRupiah(nilai) {
  return Number(nilai || 0).toLocaleString('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  })
}

// MENGAMBIL NOMINAL
function ambilNominal(nilai) {
  if (typeof nilai === 'number') return nilai

  if (typeof nilai === 'string') {
    return Number(nilai.replace(/[^\d]/g, '')) || 0
  }

  return 0
}

// MENGAMBIL ID BOOKING
function ambilIdBooking(item, index = 0) {
  return String(
    item.idBooking ||
    item.nomorBooking ||
    item.id ||
    `booking-${index}`
  )
}

function KelolaCash({
  booking = [],
  daftarPembayaran = {},
  setDaftarPembayaran,
}) {
  const [pencarian, setPencarian] = useState('')
  const [status, setStatus] = useState('Semua')
  const [transaksiAktif, setTransaksiAktif] = useState(null)
  const [modalInput, setModalInput] = useState(false)
  const [notifikasi, setNotifikasi] = useState('')

  const dataBooking = Array.isArray(booking) ? booking : []

  // ANIMASI KEMUNCULAN
  const animasiCard = (delay) => ({
    animationDelay: `${delay}ms`,
  })

  const cardAnimation =
    'animate-[fadeUp_0.5s_ease-out_both]'

  // FILTER BOOKING CASH
  const bookingCash = useMemo(() => {
    return dataBooking
      .filter((item) => {
        const metode = String(
          item.metodePembayaran ||
          item.metodeBayar ||
          item.pembayaran ||
          ''
        ).toLowerCase()

        return metode.includes('cash')
      })
      .map((item, index) => {
        const idBooking = ambilIdBooking(item, index)

        return {
          ...item,
          id: idBooking,
          idBooking,
        }
      })
  }, [dataBooking])

  // INISIALISASI RIWAYAT PEMBAYARAN
  useEffect(() => {
    if (!setDaftarPembayaran) return

    setDaftarPembayaran((sebelumnya) => {
      const berikutnya = { ...sebelumnya }
      let berubah = false

      bookingCash.forEach((item) => {
        if (!Array.isArray(berikutnya[item.id])) {
          berikutnya[item.id] = []
          berubah = true
        }
      })

      return berubah ? berikutnya : sebelumnya
    })
  }, [bookingCash, setDaftarPembayaran])

  // DATA TRANSAKSI TERBARU
  const transaksi = useMemo(() => {
    return bookingCash.map((item) => {
      const totalTagihan = ambilNominal(
        item.totalTagihan ??
        item.totalHarga ??
        item.totalBiaya ??
        item.totalPembayaran ??
        item.harga
      )

      const pembayaran = daftarPembayaran[item.id] || []

      const totalTerbayar = pembayaran.reduce(
        (total, bayar) => total + Number(bayar.nominal || 0),
        0
      )

      const sisaTagihan = Math.max(
        0,
        totalTagihan - totalTerbayar
      )

      let statusPembayaran = 'Belum Dibayar'

      if (totalTagihan > 0 && totalTerbayar >= totalTagihan) {
        statusPembayaran = 'Lunas'
      } else if (totalTerbayar > 0) {
        statusPembayaran = 'Cicilan'
      }

      return {
        ...item,
        id: item.id,
        idBooking: item.idBooking,

        nama:
          item.nama ||
          item.namaPelanggan ||
          item.namaCustomer ||
          'Nama belum tersedia',

        program:
          item.program ||
          item.namaProgram ||
          item.jenisProgram ||
          'Program workout',

        totalTagihan,
        totalTerbayar,
        sisaTagihan,
        statusPembayaran,

        pembayaran: pembayaran.map((bayar) => ({
          ...bayar,
          keterangan: bayar.keterangan || '',
        })),
      }
    })
  }, [bookingCash, daftarPembayaran])

  // FILTER DAN PENCARIAN
  const transaksiTampil = useMemo(() => {
    const kataKunci = pencarian.toLowerCase().trim()

    return transaksi.filter((item) => {
      const cocokPencarian =
        item.nama.toLowerCase().includes(kataKunci) ||
        String(item.idBooking).toLowerCase().includes(kataKunci)

      const cocokStatus =
        status === 'Semua' ||
        item.statusPembayaran === status

      return cocokPencarian && cocokStatus
    })
  }, [transaksi, pencarian, status])

  // BUKA DETAIL
  const bukaDetail = (item) => {
    setTransaksiAktif(item.id)
    setModalInput(false)
  }

  // DETAIL SELALU MENGGUNAKAN DATA TERBARU
  const detailTerbaru = transaksiAktif
    ? transaksi.find((item) => item.id === transaksiAktif)
    : null

  // BUKA MODAL INPUT
  const bukaInput = () => {
    if (!detailTerbaru) return
    if (detailTerbaru.statusPembayaran === 'Lunas') return

    setModalInput(true)
  }

  // SIMPAN PEMBAYARAN
  const simpanPembayaran = ({ nominal, keterangan }) => {
    if (!detailTerbaru || !setDaftarPembayaran) return

    const id = detailTerbaru.id
    const nominalValid = Number(nominal)

    if (
      !Number.isFinite(nominalValid) ||
      nominalValid <= 0 ||
      nominalValid > detailTerbaru.sisaTagihan
    ) {
      return
    }

    const pembayaranBaru = {
      id: `cash-${Date.now()}`,
      idBooking: detailTerbaru.idBooking,
      nominal: nominalValid,
      keterangan: String(keterangan || '').trim(),

      tanggal: new Date().toLocaleString('id-ID', {
        day: '2-digit',
        month: 'long',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }),

      admin: 'Admin',
    }

    setDaftarPembayaran((sebelumnya) => ({
      ...sebelumnya,
      [id]: [
        ...(sebelumnya[id] || []),
        pembayaranBaru,
      ],
    }))

    setModalInput(false)

    setNotifikasi(
      'Pembayaran dan keterangannya berhasil dicatat.'
    )

    setTimeout(() => {
      setNotifikasi('')
    }, 3000)
  }

  // TOTAL SISA TAGIHAN
  const totalSisaTagihan = transaksi.reduce(
    (total, item) => total + item.sisaTagihan,
    0
  )

  return (
    <div className="min-h-screen min-w-0 bg-[#0D0D0D] text-white">
      <div className="mx-auto w-full max-w-[1600px] space-y-6">

        {/* HEADER HALAMAN */}
        <div
          className={`${cardAnimation} mb-7 flex flex-wrap items-end justify-between gap-3`}
          style={animasiCard(0)}
        >
          <div>
            <h1 className="page-title-enter text-2xl font-bold text-white transition-colors duration-300 hover:text-[#F01E2C] sm:text-3xl">
              Kelola Cash
            </h1>

            <p className="page-subtitle-enter mt-2 text-sm text-[#888888]">
              Kelola pembayaran tunai dan riwayat cicilan pelanggan.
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

        {/* STATISTIK */}
        <div
          className={cardAnimation}
          style={animasiCard(100)}
        >
          <StatistikCash transaksi={transaksi} />
        </div>

        {/* FILTER */}
        <div
          className={cardAnimation}
          style={animasiCard(200)}
        >
          <FilterCash
            pencarian={pencarian}
            setPencarian={setPencarian}
            status={status}
            setStatus={setStatus}
          />
        </div>

        {/* TABEL */}
        <div
          className={cardAnimation}
          style={animasiCard(300)}
        >
          <TabelCash
            transaksi={transaksiTampil}
            onDetail={bukaDetail}
          />
        </div>

        {/* TOTAL SISA TAGIHAN */}
        <div
          className={cardAnimation}
          style={animasiCard(400)}
        >
          <div className="gwo-card rounded-2xl border border-[#292929] bg-[#171717] p-4 sm:p-5">
            <p className="text-xs text-[#888888]">
              Total sisa tagihan seluruh transaksi Cash
            </p>

            <h3 className="mt-2 text-xl font-bold text-amber-400 sm:text-2xl">
              {formatRupiah(totalSisaTagihan)}
            </h3>
          </div>
        </div>

      </div>

      {/* DETAIL TRANSAKSI */}
      {detailTerbaru && (
        <DetailCash
          transaksi={detailTerbaru}
          pembayaran={detailTerbaru.pembayaran}
          onClose={() => {
            setTransaksiAktif(null)
            setModalInput(false)
          }}
          onTambah={bukaInput}
        />
      )}

      {/* MODAL INPUT PEMBAYARAN */}
      {modalInput && detailTerbaru && (
        <ModalInputCash
          transaksi={detailTerbaru}
          onClose={() => setModalInput(false)}
          onSimpan={simpanPembayaran}
        />
      )}
    </div>
  )
}

export default KelolaCash

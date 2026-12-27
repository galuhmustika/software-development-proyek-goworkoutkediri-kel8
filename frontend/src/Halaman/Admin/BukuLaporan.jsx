
import { useCallback, useEffect, useState } from 'react'
import { FiCalendar, FiRefreshCw } from 'react-icons/fi'

import api from '../../services/api'

import FilterPeriode from '../../components/BukuLaporan/FilterPeriode'
import LaporanPendapatan from '../../components/BukuLaporan/LaporanPendapatan'
import LaporanPelanggan from '../../components/BukuLaporan/LaporanPelanggan'
import LaporanBooking from '../../components/BukuLaporan/LaporanBooking'
import LaporanWilayah from '../../components/BukuLaporan/LaporanWilayah'

function BukuLaporan() {
  const [tanggalMulai, setTanggalMulai] = useState('2026-12-01')
  const [tanggalAkhir, setTanggalAkhir] = useState('2026-12-31')

  const [pendapatan, setPendapatan] = useState([])
  const [pelanggan, setPelanggan] = useState([])
  const [booking, setBooking] = useState([])

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  // ANIMASI KEMUNCULAN
  const animasiCard = (delay) => ({
    animationDelay: `${delay}ms`,
  })

  const cardAnimation = 'animate-[fadeUp_0.5s_ease-out_both]'

  // AMBIL DATA LAPORAN DARI BACKEND
  const ambilLaporan = useCallback(async () => {
    if (!tanggalMulai || !tanggalAkhir) return

    if (tanggalMulai > tanggalAkhir) {
      setError('Tanggal mulai tidak boleh melebihi tanggal akhir.')
      return
    }

    try {
      setLoading(true)
      setError('')

      const response = await api.get('/admin/laporan', {
        params: {
          tanggal_mulai: tanggalMulai,
          tanggal_selesai: tanggalAkhir,
        },
      })

      const hasil = response.data?.data ?? response.data

      // Ambil masing-masing bagian laporan
      setPendapatan(
        Array.isArray(hasil?.pendapatan)
          ? hasil.pendapatan
          : [],
      )

      setPelanggan(
        Array.isArray(hasil?.pelanggan)
          ? hasil.pelanggan
          : [],
      )

      setBooking(
        Array.isArray(hasil?.booking)
          ? hasil.booking
          : [],
      )
    } catch (err) {
      console.error('Gagal mengambil laporan:', err)

      setError(
        err.response?.data?.message ||
          'Gagal mengambil data laporan. Silakan coba lagi.',
      )

      setPendapatan([])
      setPelanggan([])
      setBooking([])
    } finally {
      setLoading(false)
    }
  }, [tanggalMulai, tanggalAkhir])

  // LOAD DATA PERTAMA KALI DAN SAAT PERIODE BERUBAH
  useEffect(() => {
    ambilLaporan()
  }, [ambilLaporan])

  return (
    <div className="min-h-screen min-w-0 space-y-6 text-white">

      {/* HEADER */}
      <div
        className={`${cardAnimation} mb-7 flex flex-wrap items-end justify-between gap-3`}
        style={animasiCard(0)}
      >
        <div>
          <h1 className="page-title-enter text-2xl font-bold text-white transition-colors duration-300 hover:text-[#F01E2C] sm:text-3xl">
            Buku Laporan
          </h1>

          <p className="page-subtitle-enter mt-2 text-sm text-[#888888]">
            Lihat rincian pendapatan, pelanggan, booking, dan wilayah layanan.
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

      {/* FILTER PERIODE */}
      <div
        className={cardAnimation}
        style={animasiCard(100)}
      >
        <FilterPeriode
          tanggalMulai={tanggalMulai}
          tanggalAkhir={tanggalAkhir}
          onTanggalMulaiChange={setTanggalMulai}
          onTanggalAkhirChange={setTanggalAkhir}
        />
      </div>

      {/* LOADING */}
      {loading && (
        <div className="flex items-center justify-center gap-3 rounded-xl border border-[#303030] bg-[#1A1A1A] p-6 text-sm text-[#B8B8B8]">
          <FiRefreshCw className="animate-spin text-[#F01E2C]" size={18} />
          Memuat data laporan...
        </div>
      )}

      {/* ERROR */}
      {!loading && error && (
        <div className="rounded-xl border border-red-500/30 bg-red-500/10 p-5">
          <p className="text-sm text-red-400">{error}</p>

          <button
            type="button"
            onClick={ambilLaporan}
            className="mt-3 flex items-center gap-2 rounded-lg bg-[#F01E2C] px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-700"
          >
            <FiRefreshCw size={14} />
            Coba Lagi
          </button>
        </div>
      )}

      {/* DATA LAPORAN */}
      {!loading && !error && (
        <>
          {/* LAPORAN PENDAPATAN */}
          <div
            className={cardAnimation}
            style={animasiCard(200)}
          >
            <LaporanPendapatan
              data={pendapatan}
              pelanggan={pelanggan}
              booking={booking}
            />
          </div>

          {/* LAPORAN PELANGGAN */}
          <div
            className={cardAnimation}
            style={animasiCard(300)}
          >
            <LaporanPelanggan data={pelanggan} />
          </div>

          {/* LAPORAN BOOKING */}
          <div
            className={cardAnimation}
            style={animasiCard(400)}
          >
            <LaporanBooking data={booking} />
          </div>

          {/* LAPORAN WILAYAH */}
          <div
            className={cardAnimation}
            style={animasiCard(500)}
          >
            <LaporanWilayah data={pelanggan} />
          </div>
        </>
      )}

    </div>
  )
}

export default BukuLaporan

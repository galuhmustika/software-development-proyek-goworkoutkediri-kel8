
import { useCallback, useEffect, useState } from 'react'
import {
  FiCalendar,
  FiSave,
  FiRefreshCw,
} from 'react-icons/fi'

import api from '../../services/api'

import FormAreaLayanan from '../../components/KelolaInformasi/FormAreaLayanan'
import FormJamOperasional from '../../components/KelolaInformasi/FormJamOperasional'
import FormLokasiKantor from '../../components/KelolaInformasi/FormLokasiKantor'
import FormBiayaLayanan from '../../components/KelolaInformasi/FormBiayaLayanan'
import FormPembayaran from '../../components/KelolaInformasi/FormPembayaran'
import FormKetentuanKontak from '../../components/KelolaInformasi/FormKetentuanKontak'

// DATA AWAL
const informasiAwal = {
  areaLayanan:
    'Go Workout Kediri menyediakan layanan home visit atau latihan di rumah pelanggan. Trainer akan datang langsung ke lokasi pelanggan sesuai jadwal booking.',

  jamLayanan: `07.00
08.00
09.00
10.00
11.00
19.30`,

  alamatKantor: '',
  linkLokasi: '',

  hargaPersonal: '25000',
  hargaGroup: '25000',
  biayaTransportasi: '5000',

  namaBank: 'BRI',
  nomorRekening: '',
  namaPemilikRekening: '',

  metodePembayaran: 'Cash, QRIS, Transfer Bank BRI.',

  whatsappAdmin: '6281234567890',

  langkahBooking: `1. Pilih program latihan dan pelatih.
2. Pilih tanggal serta jadwal latihan.
3. Lengkapi data pelanggan.
4. Periksa kembali detail booking.
5. Konfirmasi booking kepada admin melalui WhatsApp.`,

  ketentuan: `1. Pelanggan wajib mengisi data booking dengan benar.
2. Pelanggan diharapkan hadir sesuai jadwal yang telah disepakati.
3. Biaya transportasi dihitung berdasarkan jarak lokasi pelanggan.
4. Pembayaran dilakukan sesuai metode yang dipilih.
5. Perubahan jadwal dapat dikonfirmasikan kepada admin.`,
}

// MENGUBAH ARRAY BACKEND MENJADI TEKS FORM
function arrayKeTeks(data, tipe) {
  if (!Array.isArray(data)) return ''

  return data
    .map((item) => {
      if (tipe === 'jam') {
        return item.hari
          ? `${item.hari}: ${item.jam || ''}`
          : item.jam || ''
      }

      return item.detail
        ? `${item.nama}: ${item.detail}`
        : item.nama || ''
    })
    .join('\n')
}

// MENGUBAH TEKS FORM MENJADI ARRAY BACKEND
function teksKeArray(teks, tipe) {
  const baris = String(teks || '')
    .split('\n')
    .map((item) => item.trim())
    .filter(Boolean)

  if (tipe === 'jam') {
    const memilikiHari = baris.some((item) =>
      item.includes(':')
    )

    if (!memilikiHari) {
      return baris.length
        ? [
            {
              hari: 'Setiap hari',
              jam: baris.join(', '),
            },
          ]
        : []
    }

    return baris.map((item) => {
      const index = item.indexOf(':')

      return {
        hari: item.slice(0, index).trim(),
        jam: item.slice(index + 1).trim(),
      }
    })
  }

  return baris.map((item) => {
    const index = item.indexOf(':')

    if (index === -1) {
      return {
        nama: item,
        detail: '',
      }
    }

    return {
      nama: item.slice(0, index).trim(),
      detail: item.slice(index + 1).trim(),
    }
  })
}

// MENGAMBIL NOMOR KONTAK
function ambilKontak(data) {
  if (typeof data === 'string') return data

  if (typeof data === 'object' && data !== null) {
    return (
      data.whatsapp ||
      data.no_whatsapp ||
      data.nomor_whatsapp ||
      data.nomor ||
      data.telepon ||
      ''
    )
  }

  return ''
}

// NORMALISASI DATA BACKEND
function normalisasiInformasi(data) {
  return {
    areaLayanan:
      data.wilayah_jangkauan ??
      informasiAwal.areaLayanan,

    jamLayanan:
      arrayKeTeks(data.jam_operasional, 'jam') ||
      informasiAwal.jamLayanan,

    metodePembayaran:
      arrayKeTeks(data.metode_pembayaran, 'pembayaran') ||
      informasiAwal.metodePembayaran,

    whatsappAdmin:
      ambilKontak(data.kontak_admin) ||
      informasiAwal.whatsappAdmin,

    alamatKantor:
      data.alamat_kantor ?? '',

    linkLokasi:
      data.link_lokasi ?? '',
  }
}

function KelolaInformasi() {
  const [informasi, setInformasi] = useState(informasiAwal)

  const [loading, setLoading] = useState(false)
  const [menyimpan, setMenyimpan] = useState(false)

  const [error, setError] = useState('')
  const [notifikasi, setNotifikasi] = useState('')

  // ANIMASI KEMUNCULAN
  const animasiCard = (delay) => ({
    animationDelay: `${delay}ms`,
  })

  const cardAnimation =
    'animate-[fadeUp_0.5s_ease-out_both]'

  // NOTIFIKASI
  const tampilkanPesan = (pesan) => {
    setNotifikasi(pesan)

    window.setTimeout(() => {
      setNotifikasi('')
    }, 3000)
  }

  // MENGUBAH DATA FORM
  const handleChange = (namaField, nilai) => {
    setInformasi((prev) => ({
      ...prev,
      [namaField]: nilai,
    }))
  }

  // MENGAMBIL INFORMASI DARI BACKEND
  const muatInformasi = useCallback(async () => {
    try {
      setLoading(true)
      setError('')

      const response = await api.get('/informasi-layanan')

      const dataInformasi =
        response.data?.data || response.data

      if (!dataInformasi || typeof dataInformasi !== 'object') {
        throw new Error('Format data informasi layanan tidak valid.')
      }

      setInformasi((prev) => ({
        ...prev,
        ...normalisasiInformasi(dataInformasi),
      }))

    } catch (err) {
      console.error(
        'Gagal mengambil informasi layanan:',
        err
      )

      setError(
        err.response?.data?.message ||
        err.message ||
        'Gagal mengambil informasi layanan dari server.'
      )

    } finally {
      setLoading(false)
    }
  }, [])

  // AMBIL DATA SAAT HALAMAN DIBUKA
  useEffect(() => {
    muatInformasi()
  }, [muatInformasi])

  // SIMPAN INFORMASI KE BACKEND
  const simpanInformasi = async () => {
    if (loading || menyimpan) return

    try {
      setMenyimpan(true)
      setError('')
      setNotifikasi('')

      const dataKirim = {
        jam_operasional: teksKeArray(
          informasi.jamLayanan,
          'jam'
        ),

        metode_pembayaran: teksKeArray(
          informasi.metodePembayaran,
          'pembayaran'
        ),

        wilayah_jangkauan:
          informasi.areaLayanan,

        kontak_admin:
          informasi.whatsappAdmin,

        alamat_kantor:
          informasi.alamatKantor,

        link_lokasi:
          informasi.linkLokasi,
      }

      const response = await api.put(
        '/admin/informasi-layanan',
        dataKirim
      )

      tampilkanPesan(
        response.data?.message ||
        'Informasi layanan berhasil diperbarui.'
      )

      // AMBIL ULANG DATA TERBARU DARI SERVER
      await muatInformasi()

    } catch (err) {
      console.error(
        'Gagal menyimpan informasi layanan:',
        err
      )

      console.error(
        'Detail validasi:',
        err.response?.data
      )

      setError(
        err.response?.data?.message ||
        'Gagal menyimpan informasi layanan. Periksa kembali data yang dimasukkan.'
      )

    } finally {
      setMenyimpan(false)
    }
  }

  return (
    <div className="min-h-screen min-w-0 space-y-6 text-white">

      {/* HEADER HALAMAN */}
      <div
        className={`${cardAnimation} mb-7 flex flex-wrap items-end justify-between gap-3`}
        style={animasiCard(0)}
      >
        <div>
          <h1 className="page-title-enter text-2xl font-bold text-white transition-colors duration-300 hover:text-[#F01E2C] sm:text-3xl">
            Kelola Informasi
          </h1>

          <p className="page-subtitle-enter mt-2 text-sm text-[#888888]">
            Atur informasi layanan yang ditampilkan pada halaman pelanggan.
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

      {/* KETERANGAN INTEGRASI */}
      <div className="rounded-xl border border-amber-500/20 bg-amber-500/5 px-4 py-3 text-xs leading-relaxed text-amber-300">
        Informasi area layanan, jam operasional, lokasi kantor,
        metode pembayaran, dan kontak admin terhubung dengan backend.
        Data biaya, rekening, langkah booking, dan ketentuan belum
        termasuk dalam field API informasi layanan.
      </div>

      {/* NOTIFIKASI BERHASIL */}
      {notifikasi && (
        <div className="animate-[fadeUp_0.3s_ease-out_both] rounded-xl border border-green-500/20 bg-green-500/10 px-4 py-3 text-xs text-green-400">
          {notifikasi}
        </div>
      )}

      {/* NOTIFIKASI ERROR */}
      {error && (
        <div className="rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-xs text-red-400">
          {error}
        </div>
      )}

      {/* LOADING */}
      {loading && (
        <div className="flex items-center gap-2 text-xs text-[#B8B8B8]">
          <FiRefreshCw
            className="animate-spin"
            size={14}
          />
          Memuat informasi layanan dari server...
        </div>
      )}

      {/* FORM INFORMASI LAYANAN */}
      <div className="space-y-6">

        {/* AREA LAYANAN */}
        <div
          className={cardAnimation}
          style={animasiCard(100)}
        >
          <FormAreaLayanan
            data={informasi}
            onChange={handleChange}
            onSave={simpanInformasi}
            saving={menyimpan}
          />
        </div>

        {/* JAM OPERASIONAL */}
        <div
          className={cardAnimation}
          style={animasiCard(200)}
        >
          <FormJamOperasional
            data={informasi}
            onChange={handleChange}
            onSave={simpanInformasi}
            menyimpan={menyimpan}
          />
        </div>

        {/* LOKASI KANTOR */}
        <div
          className={cardAnimation}
          style={animasiCard(300)}
        >
          <FormLokasiKantor
            data={informasi}
            onChange={handleChange}
            onSave={simpanInformasi}
            menyimpan={menyimpan}
          />
        </div>

        {/* BIAYA LAYANAN */}
        <div
          className={cardAnimation}
          style={animasiCard(400)}
        >
          <FormBiayaLayanan
            data={informasi}
            onChange={handleChange}
          />
        </div>

        {/* PEMBAYARAN */}
        <div
          className={cardAnimation}
          style={animasiCard(500)}
        >
          <FormPembayaran
            data={informasi}
            onChange={handleChange}
            onSave={simpanInformasi}
            menyimpan={menyimpan}
          />
        </div>

        {/* KETENTUAN DAN KONTAK */}
        <div
          className={cardAnimation}
          style={animasiCard(600)}
        >
          <FormKetentuanKontak
            data={informasi}
            onChange={handleChange}
            onSave={simpanInformasi}
            menyimpan={menyimpan}
          />
        </div>

      </div>

      {/* TOMBOL SIMPAN GLOBAL */}
      <div
        className={`${cardAnimation} flex flex-wrap justify-end gap-3 pb-6`}
        style={animasiCard(700)}
      >
        <button
          type="button"
          onClick={muatInformasi}
          disabled={loading || menyimpan}
          className="flex items-center gap-2 rounded-xl border border-[#303030] bg-[#1A1A1A] px-5 py-3 text-sm text-[#B8B8B8] transition hover:border-[#F01E2C] hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
        >
          <FiRefreshCw
            className={loading ? 'animate-spin' : ''}
            size={16}
          />
          Muat Ulang
        </button>

        <button
          type="button"
          onClick={simpanInformasi}
          disabled={loading || menyimpan}
          className="flex items-center gap-2 rounded-xl bg-[#F01E2C] px-6 py-3 text-sm font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {menyimpan ? (
            <>
              <FiRefreshCw
                className="animate-spin"
                size={16}
              />
              Menyimpan...
            </>
          ) : (
            <>
              <FiSave size={16} />
              Simpan Informasi
            </>
          )}
        </button>
      </div>

    </div>
  )
}

export default KelolaInformasi

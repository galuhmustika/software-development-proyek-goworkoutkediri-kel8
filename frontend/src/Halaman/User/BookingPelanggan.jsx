
import { useState } from 'react'
import { FiArrowLeft, FiArrowRight } from 'react-icons/fi'

import api from '../../services/api'

import ProgressBooking from '../../components/Booking/ProgressBooking'
import PilihProgram from '../../components/Booking/PilihProgram'
import PilihJadwal from '../../components/Booking/PilihJadwal'
import DataPelanggan from '../../components/Booking/DataPelanggan'
import KonfirmasiBooking from '../../components/Booking/KonfirmasiBooking'

// MODE SIMULASI JADWAL
// Harus sama dengan MODE_SIMULASI di PilihJadwal.jsx
const MODE_SIMULASI_JADWAL = true

function BookingPelanggan() {
  const [tahapAktif, setTahapAktif] = useState(0)

  // MENYIMPAN SELURUH DATA BOOKING
  const [dataBooking, setDataBooking] = useState({
    program: '',
    pelatih: '',
    tanggal: '',
    jam: '',
    id_jadwal: '',
    nama: '',
    whatsapp: '',
    jenisKelamin: '',
    jumlahPeserta: '1',
    kondisi: '',
    tujuan: '',
    alamat: '',
    maps: '',
    latitude: null,
    longitude: null,
    metodePembayaran: '',
    jarakKm: null,
  })

  const [pesanError, setPesanError] = useState('')
  const [loadingKonfirmasi, setLoadingKonfirmasi] = useState(false)

  // UPDATE DATA BOOKING
  const updateData = (field, value) => {
    setDataBooking((prev) => ({
      ...prev,
      [field]: value,
    }))

    setPesanError('')
  }

  // VALIDASI DATA PELANGGAN
  const validasiDataPelanggan = () => {
    if (!dataBooking.nama.trim()) {
      setPesanError('Nama lengkap wajib diisi.')
      return false
    }

    if (!dataBooking.whatsapp.trim()) {
      setPesanError('Nomor WhatsApp wajib diisi.')
      return false
    }

    if (!/^[0-9+\-\s()]{8,20}$/.test(dataBooking.whatsapp.trim())) {
      setPesanError('Format nomor WhatsApp belum valid.')
      return false
    }

    if (!dataBooking.jenisKelamin) {
      setPesanError('Silakan pilih jenis kelamin.')
      return false
    }

    const jumlahPeserta = Number(dataBooking.jumlahPeserta)

    if (!Number.isInteger(jumlahPeserta) || jumlahPeserta < 1) {
      setPesanError('Jumlah peserta minimal 1 orang.')
      return false
    }

    if (
      dataBooking.program === 'group' &&
      jumlahPeserta < 2
    ) {
      setPesanError('Group Home minimal terdiri dari 2 peserta.')
      return false
    }

    if (!dataBooking.alamat.trim()) {
      setPesanError('Alamat lengkap wajib diisi.')
      return false
    }

    if (!dataBooking.metodePembayaran) {
      setPesanError('Silakan pilih metode pembayaran.')
      return false
    }

    // LATITUDE DAN LONGITUDE HARUS BERPASANGAN
    const latitudeAda =
      dataBooking.latitude !== null &&
      dataBooking.latitude !== ''

    const longitudeAda =
      dataBooking.longitude !== null &&
      dataBooking.longitude !== ''

    if (latitudeAda !== longitudeAda) {
      setPesanError(
        'Koordinat lokasi belum lengkap. Silakan pilih lokasi kembali.'
      )
      return false
    }

    setPesanError('')
    return true
  }

  // VALIDASI SETIAP TAHAP
  const validasiTahap = () => {
    if (tahapAktif === 0) {
      if (!dataBooking.program) {
        setPesanError('Silakan pilih program workout terlebih dahulu.')
        return false
      }

      if (!dataBooking.pelatih) {
        setPesanError('Silakan pilih satu pelatih.')
        return false
      }
    }

    if (tahapAktif === 1) {
      if (
        !dataBooking.tanggal ||
        !dataBooking.jam ||
        !dataBooking.id_jadwal
      ) {
        setPesanError('Silakan pilih tanggal dan jam yang tersedia.')
        return false
      }
    }

    if (tahapAktif === 2) {
      return validasiDataPelanggan()
    }

    setPesanError('')
    return true
  }

  // PINDAH KE TAHAP SELANJUTNYA
  const handleSelanjutnya = () => {
    if (!validasiTahap()) return

    setTahapAktif((prev) => Math.min(prev + 1, 3))
  }

  // KEMBALI KE TAHAP SEBELUMNYA
  const handleKembali = () => {
    setPesanError('')
    setTahapAktif((prev) => Math.max(prev - 1, 0))
  }

  // KONFIRMASI BOOKING
  const handleKonfirmasi = async () => {
    if (loadingKonfirmasi) return

    // VALIDASI PROGRAM DAN PELATIH
    if (!dataBooking.program || !dataBooking.pelatih) {
      setPesanError('Silakan lengkapi pilihan program dan pelatih.')
      setTahapAktif(0)
      return
    }

    // VALIDASI JADWAL
    if (
      !dataBooking.tanggal ||
      !dataBooking.jam ||
      !dataBooking.id_jadwal
    ) {
      setPesanError('Jadwal workout belum lengkap. Silakan pilih kembali.')
      setTahapAktif(1)
      return
    }

    // VALIDASI DATA PELANGGAN
    if (!validasiDataPelanggan()) {
      setTahapAktif(2)
      return
    }

    // CEGAH PENGIRIMAN ID SIMULASI
    if (
      MODE_SIMULASI_JADWAL &&
      String(dataBooking.id_jadwal).startsWith('simulasi-')
    ) {
      setPesanError(
        'Mode simulasi aktif. Data booking belum dikirim ke backend karena jadwal asli belum tersedia.'
      )
      return
    }

    setLoadingKonfirmasi(true)
    setPesanError('')

    try {
      // PAYLOAD SESUAI DOKUMENTASI API BACKEND
      const payload = {
        program: dataBooking.program,
        pelatih: Number(dataBooking.pelatih),

        tanggal: dataBooking.tanggal,
        jam: dataBooking.jam,

        nama: dataBooking.nama.trim(),
        whatsapp: dataBooking.whatsapp.trim(),
        jenisKelamin: dataBooking.jenisKelamin,

        jumlahPeserta:
          dataBooking.program === 'personal'
            ? 1
            : Number(dataBooking.jumlahPeserta),

        kondisi: dataBooking.kondisi || '',
        tujuan: dataBooking.tujuan || '',
        alamat: dataBooking.alamat.trim(),
        maps: dataBooking.maps || '',

        latitude: dataBooking.latitude,
        longitude: dataBooking.longitude,

        metodePembayaran: dataBooking.metodePembayaran,
      }

      const response = await api.post('/booking', payload)
      const result = response.data

      if (result.success === false) {
        throw new Error(
          result.message || 'Booking gagal dikirim.'
        )
      }

      const kodeBooking =
        result.data?.kode_booking ||
        result.kode_booking ||
        result.data?.booking?.kode_booking

      alert(
        kodeBooking
          ? `Booking berhasil dikirim!\nKode Booking: ${kodeBooking}\nSilakan tunggu konfirmasi admin.`
          : 'Booking berhasil dikirim! Silakan tunggu konfirmasi admin.'
      )

    } catch (error) {
      console.error('Gagal mengirim booking:', error)

      const pesanValidasi = error.response?.data?.errors

      if (pesanValidasi) {
        const errorPertama = Object.values(pesanValidasi)[0]

        setPesanError(
          Array.isArray(errorPertama)
            ? errorPertama[0]
            : 'Data booking belum sesuai.'
        )
      } else {
        setPesanError(
          error.response?.data?.message ||
          error.message ||
          'Tidak dapat mengirim booking. Periksa koneksi backend.'
        )
      }

    } finally {
      setLoadingKonfirmasi(false)
    }
  }

  // MENAMPILKAN KOMPONEN SESUAI TAHAP
  const tampilkanTahap = () => {
    switch (tahapAktif) {
      case 0:
        return (
          <PilihProgram
            dataBooking={dataBooking}
            updateData={updateData}
          />
        )

      case 1:
        return (
          <PilihJadwal
            dataBooking={dataBooking}
            updateData={updateData}
          />
        )

      case 2:
        return (
          <DataPelanggan
            dataBooking={dataBooking}
            updateData={updateData}
          />
        )

      case 3:
        return (
          <KonfirmasiBooking
            dataBooking={dataBooking}
          />
        )

      default:
        return null
    }
  }

  return (
    <main className="min-h-screen bg-black px-4 py-12 text-white sm:px-6 lg:px-8">

      <div className="mx-auto max-w-4xl">

        {/* HEADER HALAMAN */}
        <div className="mb-10 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-fit-red">
            Go Work Out Kediri
          </p>

          <h1 className="text-3xl font-bold sm:text-4xl">
            Booking <span className="text-fit-red">Workout</span>
          </h1>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-gray-400">
            Mulai perjalanan hidup sehatmu bersama pelatih
            profesional. Lengkapi tahapan booking berikut.
          </p>
        </div>

        {/* CARD BOOKING */}
        <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#111111] shadow-2xl">

          {/* PROGRESS BOOKING */}
          <div className="border-b border-white/10 px-5 py-8 sm:px-8">
            <ProgressBooking tahapAktif={tahapAktif} />
          </div>

          {/* ISI TAHAP */}
          <div className="px-5 py-8 sm:px-8 sm:py-10">

            {tampilkanTahap()}

            {/* PESAN ERROR */}
            {pesanError && (
              <div className="mt-6 rounded-xl border border-fit-red/30 bg-fit-red/10 px-4 py-3">
                <p className="text-sm text-fit-red">
                  {pesanError}
                </p>
              </div>
            )}

            {/* NAVIGASI TAHAP */}
            <div className="mt-10 flex items-center justify-between gap-4 border-t border-white/10 pt-6">

              {/* TOMBOL KEMBALI */}
              {tahapAktif > 0 ? (
                <button
                  type="button"
                  onClick={handleKembali}
                  disabled={loadingKonfirmasi}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-5 py-3 text-sm font-semibold text-white transition hover:border-white/50 hover:bg-white/5 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <FiArrowLeft />
                  Kembali
                </button>
              ) : (
                <a
                  href="/"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-5 py-3 text-sm font-semibold text-white transition hover:border-white/50 hover:bg-white/5"
                >
                  <FiArrowLeft />
                  Beranda
                </a>
              )}

              {/* TOMBOL SELANJUTNYA / KONFIRMASI */}
              {tahapAktif < 3 ? (
                <button
                  type="button"
                  onClick={handleSelanjutnya}
                  className="inline-flex items-center gap-2 rounded-xl bg-fit-red px-6 py-3 text-sm font-semibold text-white transition hover:bg-red-700"
                >
                  Selanjutnya
                  <FiArrowRight />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleKonfirmasi}
                  disabled={loadingKonfirmasi}
                  className="inline-flex items-center gap-2 rounded-xl bg-fit-red px-6 py-3 text-sm font-semibold text-white transition hover:bg-red-700 disabled:cursor-wait disabled:opacity-70"
                >
                  {loadingKonfirmasi
                    ? 'Mengirim Booking...'
                    : 'Konfirmasi Booking'}
                </button>
              )}

            </div>
          </div>
        </div>

        {/* FOOTER */}
        <p className="mt-6 text-center text-xs text-gray-500">
          Go Work Out Kediri — Your Fitness, Your Journey.
        </p>

      </div>
    </main>
  )
}

export default BookingPelanggan

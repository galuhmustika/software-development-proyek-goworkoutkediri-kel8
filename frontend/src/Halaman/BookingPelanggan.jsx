
import { useState } from 'react'
import { FiArrowLeft, FiArrowRight, FiCheck } from 'react-icons/fi'

// IMPORT KOMPONEN BOOKING
import ProgressBooking from '../components/Booking/ProgressBooking'
import PilihProgram from '../components/Booking/PilihProgram'
import PilihJadwal from '../components/Booking/PilihJadwal'
import DataPelanggan from '../components/Booking/DataPelanggan'
import KonfirmasiBooking from '../components/Booking/KonfirmasiBooking'

function BookingPelanggan() {
  const [tahapAktif, setTahapAktif] = useState(0)

  // MENYIMPAN SELURUH DATA BOOKING
  const [dataBooking, setDataBooking] = useState({
  program: '',
  pelatih: '',
  tanggal: '',
  jam: '',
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

  // UPDATE DATA BOOKING
  const updateData = (field, value) => {
    setDataBooking((prev) => ({
      ...prev,
      [field]: value,
    }))

    setPesanError('')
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
      if (!dataBooking.tanggal || !dataBooking.jam) {
        setPesanError('Silakan lengkapi tanggal dan jam workout.')
        return false
      }
    }

    if (tahapAktif === 2) {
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

      const jumlahPeserta = Number(dataBooking.jumlahPeserta)

      if (
        !Number.isInteger(jumlahPeserta) ||
        jumlahPeserta < 1
      ) {
        setPesanError('Jumlah peserta minimal 1 orang.')
        return false
      }

      if (!dataBooking.alamat.trim()) {
        setPesanError('Alamat lengkap wajib diisi.')
        return false
      }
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
  const handleKonfirmasi = () => {
    alert(
      'Data booking sudah siap. Fitur pengiriman booking akan diaktifkan setelah backend terhubung.'
    )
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
                  className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-5 py-3 text-sm font-semibold text-white transition hover:border-white/50 hover:bg-white/5"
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
                  className="inline-flex items-center gap-2 rounded-xl bg-fit-red px-6 py-3 text-sm font-semibold text-white transition hover:bg-red-700"
                >
                  Konfirmasi Booking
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

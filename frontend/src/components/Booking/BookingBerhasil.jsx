import { useEffect, useRef } from 'react'
import confetti from 'canvas-confetti'

import {
  FiCheckCircle,
  FiClock,
  FiMessageCircle,
  FiCalendar,
  FiUser,
  FiUsers,
  FiMapPin,
  FiCreditCard,
  FiArrowRight,
  FiExternalLink,
  FiTarget,
  FiHeart,
} from 'react-icons/fi'

function BookingBerhasil({ dataBooking }) {
  const canvasRef = useRef(null)

  const nomorAdmin = '6281234567890'

  // NAMA PROGRAM
  const namaProgram =
    dataBooking.program === 'personal'
      ? 'Personal Home'
      : 'Group Home'

  // JUMLAH PESERTA
  const jumlahPeserta =
    dataBooking.program === 'personal'
      ? 1
      : Math.max(2, Number(dataBooking.jumlahPeserta) || 2)

  // DAFTAR PELATIH
  const daftarPelatih = {
    '1': 'Coach Elle',
    '2': 'Coach Ardian',
    '3': 'Coach Erika',
    '4': 'Coach Galuh',
    '5': 'Coach Vena',
  }

  // METODE PEMBAYARAN
  const namaPembayaran = {
    cash: 'Cash',
    qris: 'QRIS',
    transfer_bri: 'Transfer BRI',
  }

  // FORMAT RUPIAH
  const formatRupiah = (angka) =>
    new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0,
    }).format(angka)

  // FORMAT TANGGAL
  const formatTanggal = (tanggal) => {
    if (!tanggal) return '-'

    return new Date(`${tanggal}T00:00:00`).toLocaleDateString(
      'id-ID',
      {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      }
    )
  }

  // NAMA PELATIH
  const namaPelatih =
    daftarPelatih[String(dataBooking.pelatih)] ||
    dataBooking.pelatih ||
    '-'

  // BIAYA PROGRAM
  const biayaProgram = 25000 * jumlahPeserta

  // CEK JARAK
  const jarakTersedia =
    dataBooking.jarakKm !== null &&
    dataBooking.jarakKm !== undefined &&
    dataBooking.jarakKm !== '' &&
    Number.isFinite(Number(dataBooking.jarakKm))

  // BIAYA TRANSPORTASI
  const biayaTransportasi = jarakTersedia
    ? 5000 * Number(dataBooking.jarakKm)
    : null

  // TOTAL ESTIMASI
  const totalEstimasi = jarakTersedia
    ? biayaProgram + biayaTransportasi
    : null

  // LINK GOOGLE MAPS DARI GPS
  const linkLokasiGPS =
    dataBooking.latitude != null &&
    dataBooking.longitude != null
      ? `https://www.google.com/maps?q=${dataBooking.latitude},${dataBooking.longitude}`
      : ''

  const linkLokasi =
    dataBooking.maps || linkLokasiGPS

  // PESAN WHATSAPP OTOMATIS
  const pesanWhatsApp = `
Halo Admin Go Work Out Kediri,

Saya ingin mengonfirmasi booking workout saya.

*DATA BOOKING*
Nama: ${dataBooking.nama || '-'}
WhatsApp: ${dataBooking.whatsapp || '-'}
Jenis Kelamin: ${dataBooking.jenisKelamin || '-'}
Program: ${namaProgram}
Pelatih: ${namaPelatih}
Jumlah peserta: ${jumlahPeserta} orang
Tanggal: ${formatTanggal(dataBooking.tanggal)}
Jam: ${dataBooking.jam || '-'}

*LOKASI WORKOUT*
Alamat: ${dataBooking.alamat || '-'}
Google Maps: ${linkLokasi || 'Belum tersedia'}

*INFORMASI LATIHAN*
Tujuan: ${dataBooking.tujuan || 'Tidak diisi'}
Kondisi kesehatan: ${dataBooking.kondisi || 'Tidak diisi'}

*PEMBAYARAN*
Metode: ${namaPembayaran[dataBooking.metodePembayaran] || '-'}

Biaya program: ${formatRupiah(biayaProgram)}
Biaya transportasi: ${
    biayaTransportasi !== null
      ? formatRupiah(biayaTransportasi)
      : 'Menunggu perhitungan jarak'
  }
Total estimasi: ${
    totalEstimasi !== null
      ? formatRupiah(totalEstimasi)
      : 'Menunggu perhitungan jarak'
  }

${
    dataBooking.metodePembayaran === 'cash'
      ? 'Saya akan melakukan pembayaran secara tunai sesuai instruksi admin.'
      : 'Saya akan melampirkan screenshot bukti pembayaran pada chat WhatsApp ini.'
  }

Mohon konfirmasi booking dan jadwal saya.

Terima kasih.
  `.trim()

  const linkWhatsApp =
    `https://wa.me/${6282338088576}?text=${encodeURIComponent(pesanWhatsApp)}`

  // ANIMASI CONFETTI
  useEffect(() => {
    const canvas = canvasRef.current

    if (!canvas) return

    const confettiBackground = confetti.create(canvas, {
      resize: true,
      useWorker: false,
    })

    const warnaConfetti = [
      '#F01E2C',
      '#F5F5F5',
      '#B8B8B8',
      '#FFFFFF',
    ]

    const animasi = () => {
      confettiBackground({
        particleCount: 3,
        angle: 90,
        spread: 100,
        startVelocity: 3,
        gravity: 0.7,
        ticks: 350,
        origin: {
          x: Math.random(),
          y: -0.05,
        },
        colors: warnaConfetti,
        scalar: 0.8,
        drift: Math.random() * 0.8 - 0.4,
        disableForReducedMotion: true,
      })
    }

    const interval = setInterval(animasi, 180)

    return () => {
      clearInterval(interval)
      confettiBackground.reset()
    }
  }, [])

  return (
    <div className="relative isolate min-h-screen overflow-hidden bg-black px-4 py-10 text-white sm:px-6 lg:px-8">

      {/* CANVAS CONFETTI */}
      <canvas
        ref={canvasRef}
        className="pointer-events-none fixed inset-0 z-0 h-full w-full"
      />

      {/* KONTEN HALAMAN */}
      <div className="relative z-10 mx-auto max-w-3xl space-y-8">

        {/* HEADER SUCCESS */}
        <div className="pt-6 text-center">
          <div className="mx-auto flex h-24 w-24 animate-bounce items-center justify-center rounded-full border border-fit-red/30 bg-fit-red/10 shadow-lg shadow-fit-red/10">
            <FiCheckCircle
              size={55}
              className="text-fit-red"
            />
          </div>

          <p className="mt-7 text-xs font-bold uppercase tracking-[0.25em] text-fit-red">
            Go Work Out Kediri
          </p>

          <h1 className="mt-3 text-2xl font-extrabold text-white sm:text-4xl">
            Booking Berhasil Dikirim!
          </h1>

          <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-gray-soft">
            Terima kasih telah memilih Go Work Out Kediri.
            Data booking kamu berhasil disiapkan dan sedang
            menunggu pemeriksaan admin.
          </p>
        </div>

        {/* STATUS BOOKING */}
        <div className="rounded-2xl border border-yellow-500/20 bg-[#1F1F1F]/95 p-5 shadow-xl backdrop-blur-md">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-yellow-500/10">
              <FiClock
                size={23}
                className="text-yellow-400"
              />
            </div>

            <div>
              <p className="text-sm font-bold text-white">
                Menunggu Konfirmasi Admin
              </p>

              <p className="mt-1 text-xs leading-relaxed text-gray-soft">
                Admin akan memeriksa detail booking, pembayaran,
                dan ketersediaan jadwal kamu.
              </p>
            </div>
          </div>
        </div>

        {/* RINGKASAN BOOKING */}
        <div className="rounded-2xl border border-white/10 bg-[#1F1F1F]/95 p-5 shadow-xl backdrop-blur-md sm:p-7">

          <div className="mb-6">
            <h2 className="text-lg font-bold text-white">
              Ringkasan Booking
            </h2>

            <p className="mt-1 text-xs text-gray-soft">
              Berikut informasi booking yang telah kamu isi.
            </p>
          </div>

          <div className="space-y-6">

            {/* DATA PELANGGAN */}
            <section>
              <h3 className="mb-4 text-sm font-bold text-fit-red">
                Data Pelanggan
              </h3>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                <div className="flex gap-3">
                  <FiUser className="mt-1 shrink-0 text-fit-red" />
                  <div>
                    <p className="text-xs text-gray-soft">
                      Nama Lengkap
                    </p>
                    <p className="mt-1 text-sm font-semibold">
                      {dataBooking.nama || '-'}
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <FiMessageCircle className="mt-1 shrink-0 text-fit-red" />
                  <div>
                    <p className="text-xs text-gray-soft">
                      Nomor WhatsApp
                    </p>
                    <p className="mt-1 text-sm font-semibold">
                      {dataBooking.whatsapp || '-'}
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <FiUser className="mt-1 shrink-0 text-fit-red" />
                  <div>
                    <p className="text-xs text-gray-soft">
                      Jenis Kelamin
                    </p>
                    <p className="mt-1 text-sm font-semibold">
                      {dataBooking.jenisKelamin || '-'}
                    </p>
                  </div>
                </div>

              </div>
            </section>

            <div className="border-t border-white/10" />

            {/* PROGRAM DAN PELATIH */}
            <section>
              <h3 className="mb-4 text-sm font-bold text-fit-red">
                Program & Pelatih
              </h3>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                <div className="flex gap-3">
                  <FiUsers className="mt-1 shrink-0 text-fit-red" />
                  <div>
                    <p className="text-xs text-gray-soft">
                      Program Workout
                    </p>
                    <p className="mt-1 text-sm font-semibold">
                      {namaProgram}
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <FiUser className="mt-1 shrink-0 text-fit-red" />
                  <div>
                    <p className="text-xs text-gray-soft">
                      Pelatih
                    </p>
                    <p className="mt-1 text-sm font-semibold">
                      {namaPelatih}
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <FiUsers className="mt-1 shrink-0 text-fit-red" />
                  <div>
                    <p className="text-xs text-gray-soft">
                      Jumlah Peserta
                    </p>
                    <p className="mt-1 text-sm font-semibold">
                      {jumlahPeserta} orang
                    </p>
                  </div>
                </div>

              </div>
            </section>

            <div className="border-t border-white/10" />

            {/* JADWAL */}
            <section>
              <h3 className="mb-4 text-sm font-bold text-fit-red">
                Jadwal Workout
              </h3>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                <div className="flex gap-3">
                  <FiCalendar className="mt-1 shrink-0 text-fit-red" />
                  <div>
                    <p className="text-xs text-gray-soft">
                      Tanggal Workout
                    </p>
                    <p className="mt-1 text-sm font-semibold">
                      {formatTanggal(dataBooking.tanggal)}
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <FiClock className="mt-1 shrink-0 text-fit-red" />
                  <div>
                    <p className="text-xs text-gray-soft">
                      Jam Workout
                    </p>
                    <p className="mt-1 text-sm font-semibold">
                      {dataBooking.jam || '-'}
                    </p>
                  </div>
                </div>

              </div>
            </section>

            <div className="border-t border-white/10" />

            {/* LOKASI */}
            <section>
              <h3 className="mb-4 text-sm font-bold text-fit-red">
                Lokasi Workout
              </h3>

              <div className="flex items-start gap-3">
                <FiMapPin className="mt-1 shrink-0 text-fit-red" />

                <div>
                  <p className="text-xs text-gray-soft">
                    Alamat Lengkap
                  </p>

                  <p className="mt-1 text-sm font-semibold leading-relaxed">
                    {dataBooking.alamat || '-'}
                  </p>

                  {linkLokasi && (
                    <a
                      href={linkLokasi}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-2 text-xs font-semibold text-fit-red transition hover:text-white"
                    >
                      Lihat Lokasi Google Maps
                      <FiExternalLink size={13} />
                    </a>
                  )}
                </div>
              </div>
            </section>

            <div className="border-t border-white/10" />

            {/* INFORMASI LATIHAN */}
            <section>
              <h3 className="mb-4 text-sm font-bold text-fit-red">
                Informasi Latihan
              </h3>

              <div className="space-y-4">

                <div className="flex gap-3">
                  <FiTarget className="mt-1 shrink-0 text-fit-red" />
                  <div>
                    <p className="text-xs text-gray-soft">
                      Tujuan Latihan
                    </p>
                    <p className="mt-1 text-sm leading-relaxed">
                      {dataBooking.tujuan || 'Tidak diisi'}
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <FiHeart className="mt-1 shrink-0 text-fit-red" />
                  <div>
                    <p className="text-xs text-gray-soft">
                      Kondisi Kesehatan
                    </p>
                    <p className="mt-1 text-sm leading-relaxed">
                      {dataBooking.kondisi || 'Tidak diisi'}
                    </p>
                  </div>
                </div>

              </div>
            </section>

            <div className="border-t border-white/10" />

            {/* PEMBAYARAN */}
            <section>
              <h3 className="mb-4 text-sm font-bold text-fit-red">
                Metode Pembayaran
              </h3>

              <div className="flex gap-3">
                <FiCreditCard className="mt-1 shrink-0 text-fit-red" />

                <div>
                  <p className="text-xs text-gray-soft">
                    Metode Pembayaran
                  </p>
                  <p className="mt-1 text-sm font-semibold">
                    {namaPembayaran[dataBooking.metodePembayaran] || '-'}
                  </p>
                </div>
              </div>
            </section>

            {/* ESTIMASI BIAYA */}
            <section className="rounded-xl border border-fit-red/30 bg-black/50 p-5">

              <h3 className="mb-5 font-bold text-white">
                Estimasi Biaya
              </h3>

              <div className="space-y-4">

                <div className="flex items-start justify-between gap-3 text-sm">
                  <div>
                    <p className="text-gray-soft">
                      Biaya Program
                    </p>
                    <p className="mt-1 text-xs text-gray-soft">
                      Rp25.000 × {jumlahPeserta} peserta
                    </p>
                  </div>

                  <p className="font-semibold">
                    {formatRupiah(biayaProgram)}
                  </p>
                </div>

                <div className="flex items-start justify-between gap-3 text-sm">
                  <div>
                    <p className="text-gray-soft">
                      Biaya Transportasi
                    </p>
                    <p className="mt-1 text-xs text-gray-soft">
                      {jarakTersedia
                        ? `${Number(dataBooking.jarakKm).toLocaleString('id-ID')} km × Rp5.000`
                        : 'Menunggu perhitungan jarak'}
                    </p>
                  </div>

                  <p className="font-semibold">
                    {biayaTransportasi !== null
                      ? formatRupiah(biayaTransportasi)
                      : 'Belum tersedia'}
                  </p>
                </div>

                <div className="border-t border-white/10" />

                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="font-bold text-white">
                      Total Estimasi
                    </p>
                    <p className="mt-1 text-xs text-gray-soft">
                      Biaya program + transportasi
                    </p>
                  </div>

                  <p className="text-lg font-extrabold text-fit-red">
                    {totalEstimasi !== null
                      ? formatRupiah(totalEstimasi)
                      : 'Belum tersedia'}
                  </p>
                </div>

              </div>

              <p className="mt-5 text-xs leading-relaxed text-gray-soft">
                Biaya transportasi sebesar Rp5.000 per kilometer.
                Untuk Group Home, biaya transportasi dihitung
                satu kali untuk seluruh kelompok. Biaya akhir
                menunggu verifikasi admin.
              </p>
            </section>
          </div>
        </div>

        {/* LANGKAH SELANJUTNYA */}
        <div className="rounded-2xl border border-white/10 bg-[#1F1F1F]/95 p-5 shadow-xl backdrop-blur-md sm:p-7">

          <h2 className="text-lg font-bold text-white">
            Langkah Selanjutnya
          </h2>

          <p className="mt-2 text-xs leading-relaxed text-gray-soft">
            Cukup hubungi admin satu kali melalui WhatsApp
            untuk mengirimkan detail booking dan menyelesaikan
            konfirmasi pesanan.
          </p>

          <div className="mt-6 space-y-5">

            <div className="flex gap-3">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-fit-red text-sm font-bold text-white">
                1
              </span>

              <div>
                <p className="text-sm font-semibold">
                  Hubungi Admin
                </p>
                <p className="mt-1 text-xs leading-relaxed text-gray-soft">
                  Tekan tombol WhatsApp untuk mengirimkan
                  ringkasan booking secara otomatis.
                </p>
              </div>
            </div>

            {dataBooking.metodePembayaran !== 'cash' && (
              <div className="flex gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-fit-red text-sm font-bold text-white">
                  2
                </span>

                <div>
                  <p className="text-sm font-semibold">
                    Lampirkan Bukti Pembayaran
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-gray-soft">
                    Setelah WhatsApp terbuka, lampirkan screenshot
                    bukti pembayaran QRIS atau Transfer BRI
                    pada percakapan yang sama.
                  </p>
                </div>
              </div>
            )}

            <div className="flex gap-3">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-fit-red text-sm font-bold text-white">
                {dataBooking.metodePembayaran === 'cash' ? '2' : '3'}
              </span>

              <div>
                <p className="text-sm font-semibold">
                  Tunggu Konfirmasi Admin
                </p>
                <p className="mt-1 text-xs leading-relaxed text-gray-soft">
                  Admin akan memeriksa detail booking, pembayaran,
                  dan ketersediaan jadwal workout.
                </p>
              </div>
            </div>

          </div>

          {/* SATU-SATUNYA TOMBOL WHATSAPP */}
          <a
            href={linkWhatsApp}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 flex w-full items-center justify-center gap-3 rounded-xl bg-fit-red px-5 py-4 text-sm font-bold text-white shadow-lg shadow-fit-red/20 transition duration-300 hover:-translate-y-1 hover:bg-red-700"
          >
            <FiMessageCircle size={20} />
            Hubungi Admin via WhatsApp
            <FiArrowRight size={17} />
          </a>

          <p className="mt-4 text-center text-xs leading-relaxed text-gray-soft">
            {dataBooking.metodePembayaran === 'cash'
              ? 'Setelah WhatsApp terbuka, periksa kembali detail booking yang telah disiapkan.'
              : 'Jangan lupa lampirkan screenshot bukti pembayaran pada chat WhatsApp yang sama.'}
          </p>

        </div>

        {/* FOOTER */}
        <div className="pb-8 text-center">
          <p className="text-xs leading-relaxed text-gray-soft">
            Terima kasih telah mempercayakan perjalanan
            kebugaranmu kepada Go Work Out Kediri.
          </p>

          <p className="mt-2 text-xs font-semibold text-fit-red">
            Go Work Out Kediri
          </p>
        </div>

      </div>
    </div>
  )
}

export default BookingBerhasil

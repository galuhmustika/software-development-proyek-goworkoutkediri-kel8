import {
  FiMapPin,
  FiUser,
  FiUsers,
  FiTruck,
  FiCalendar,
  FiCreditCard,
  FiMessageCircle,
  FiCheckCircle,
  FiInfo,
  FiClock,
  FiNavigation,
} from 'react-icons/fi'

import NavigasiBar from '../components/NavigasiBar'
import Footer from '../components/Footer'

function InformasiLayanan() {
  const program = [
    {
      icon: FiUser,
      nama: 'Personal Home',
      deskripsi:
        'Sesi latihan privat bersama satu pelatih yang berfokus pada kebutuhan dan target latihan pribadi.',
      harga: 'Rp25.000',
      satuan: '/ orang / sesi',
    },
    {
      icon: FiUsers,
      nama: 'Group Home',
      deskripsi:
        'Latihan bersama teman atau kelompok dengan pendampingan pelatih dalam satu sesi latihan.',
      harga: 'Rp25.000',
      satuan: '/ orang / sesi',
    },
  ]

  const jamLayanan = [
    '07.00',
    '08.00',
    '09.00',
    '10.00',
    '11.00',
    '19.30',
  ]

  const langkahBooking = [
    'Pilih program dan pelatih yang tersedia.',
    'Tentukan tanggal serta jam latihan.',
    'Lengkapi data diri, alamat, dan informasi latihan.',
    'Periksa kembali detail pesanan sebelum melakukan konfirmasi.',
    'Kirim konfirmasi melalui WhatsApp admin dan ikuti arahan pembayaran.',
  ]

  const metodePembayaran = [
    {
      nama: 'Cash',
      deskripsi:
        'Pembayaran secara tunai sesuai kesepakatan dengan admin atau pelatih.',
    },
    {
      nama: 'QRIS',
      deskripsi:
        'Pembayaran melalui pemindaian kode QRIS yang disediakan.',
    },
    {
      nama: 'Transfer BRI',
      deskripsi:
        'Pembayaran melalui transfer ke rekening BRI yang diinformasikan admin.',
    },
  ]

  const ketentuan = [
    'Pelanggan wajib mengisi data booking dengan benar dan lengkap.',
    'Pastikan tanggal, jam, program, dan pelatih sudah sesuai sebelum konfirmasi.',
    'Jadwal latihan perlu dikonfirmasi terlebih dahulu oleh admin.',
    'Untuk pembayaran QRIS dan transfer BRI, pelanggan perlu mengirimkan bukti pembayaran kepada admin melalui WhatsApp.',
    'Biaya transportasi dihitung berdasarkan jarak perjalanan pelatih menuju lokasi pelanggan.',
    'Perubahan atau pembatalan jadwal perlu dikomunikasikan kepada admin.',
  ]

  return (
    <>
      <NavigasiBar />

      <main className="min-h-screen bg-[#0D0D0D] text-white">

        {/* HERO */}
        <section className="px-6 pb-14 pt-32 md:pb-16 md:pt-40">
          <div className="mx-auto max-w-7xl">
            <p className="mb-3 text-xs font-semibold tracking-[0.3em] text-fit-red">
              SERVICE INFORMATION
            </p>

            <h1 className="max-w-3xl text-3xl font-bold leading-tight md:text-5xl lg:text-6xl">
              Informasi Layanan
              <span className="text-fit-red">
                {' '}Go Work Out Kediri.
              </span>
            </h1>

            <p className="mt-5 max-w-2xl text-sm leading-relaxed text-[#B8B8B8] md:text-base">
              Temukan informasi mengenai program latihan, biaya layanan,
              area jangkauan, jadwal latihan, hingga ketentuan booking
              sebelum memulai perjalanan latihan bersama kami.
            </p>

            <a
              href="/booking"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-fit-red px-7 py-3.5 text-sm font-semibold text-white transition duration-300 hover:bg-red-700"
            >
              Booking Sekarang
              <FiCalendar size={17} />
            </a>
          </div>
        </section>

        {/* AREA LAYANAN */}
        <section className="px-6 py-14 md:py-16">
          <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-2 md:items-center">

            <div>
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-fit-red/10 text-fit-red">
                <FiMapPin size={24} />
              </div>

              <p className="mb-2 text-xs font-semibold tracking-[0.25em] text-fit-red">
                SERVICE AREA
              </p>

              <h2 className="text-2xl font-bold md:text-3xl">
                Area Jangkauan Layanan
              </h2>

              <p className="mt-4 text-sm leading-relaxed text-[#B8B8B8] md:text-base">
                Go Work Out Kediri menyediakan layanan latihan dengan
                sistem home visit di wilayah Kediri. Pelatih akan datang
                ke lokasi latihan pelanggan sesuai alamat yang diberikan
                saat melakukan booking.
              </p>

              <div className="mt-6 flex items-start gap-3 rounded-xl border border-[#333333] bg-[#1F1F1F] p-4">
                <FiInfo
                  className="mt-0.5 shrink-0 text-fit-red"
                  size={20}
                />
                <p className="text-xs leading-relaxed text-[#B8B8B8] md:text-sm">
                  Jangkauan dan ketersediaan pelatih dapat dikonfirmasi
                  lebih lanjut kepada admin berdasarkan alamat pelanggan.
                </p>
              </div>
            </div>

            <div className="flex min-h-[260px] items-center justify-center rounded-2xl border border-[#292929] bg-[#1F1F1F] p-8 md:min-h-[320px]">
              <div className="text-center">
                <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-fit-red/10 text-fit-red">
                  <FiMapPin size={38} />
                </div>

                <h3 className="text-xl font-bold">
                  Kediri
                </h3>

                <p className="mt-2 text-sm text-[#B8B8B8]">
                  Home Visit Workout Service
                </p>
              </div>
            </div>

          </div>
        </section>

        {/* JAM LAYANAN */}
        <section className="bg-[#151515] px-6 py-16 md:py-20">
          <div className="mx-auto max-w-7xl">

            <div className="mb-10 text-center">
              <p className="mb-2 text-xs font-semibold tracking-[0.25em] text-fit-red">
                SERVICE HOURS
              </p>

              <h2 className="text-2xl font-bold md:text-3xl">
                Jam Layanan
              </h2>

              <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#B8B8B8]">
                Jadwal sesi latihan tersedia pada pilihan waktu
                berikut. Pelanggan dapat memilih jadwal sesuai
                ketersediaan slot booking.
              </p>
            </div>

            <div className="mx-auto max-w-3xl rounded-2xl border border-[#333333] bg-[#1F1F1F] p-6 md:p-8">

              <div className="mb-6 flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-fit-red/10 text-fit-red">
                  <FiClock size={24} />
                </div>

                <div>
                  <h3 className="font-bold">
                    Jadwal Sesi Latihan
                  </h3>
                  <p className="text-xs text-[#B8B8B8]">
                    Waktu latihan yang tersedia
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {jamLayanan.map((jam) => (
                  <div
                    key={jam}
                    className="flex items-center justify-center gap-2 rounded-xl border border-[#383838] bg-[#151515] px-4 py-4 transition duration-300 hover:border-fit-red"
                  >
                    <FiClock
                      size={16}
                      className="text-fit-red"
                    />
                    <span className="text-sm font-semibold">
                      {jam} WIB
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex items-start gap-3 rounded-xl bg-[#292929] p-4">
                <FiInfo
                  className="mt-0.5 shrink-0 text-fit-red"
                  size={18}
                />
                <p className="text-xs leading-relaxed text-[#B8B8B8] md:text-sm">
                  Ketersediaan jadwal dapat berubah. Pemesanan sesi
                  latihan akan dikonfirmasi terlebih dahulu oleh admin.
                </p>
              </div>

            </div>
          </div>
        </section>

        {/* LOKASI KANTOR PELATIHAN */}
        <section className="px-6 py-16 md:py-20">
          <div className="mx-auto max-w-7xl">

            <div className="mb-10">
              <p className="mb-2 text-xs font-semibold tracking-[0.25em] text-fit-red">
                TRAINING LOCATION
              </p>

              <h2 className="text-2xl font-bold md:text-3xl">
                Lokasi Kantor Pelatihan
              </h2>

              <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#B8B8B8]">
                Informasi lokasi kantor Go Work Out Kediri sebagai
                pusat informasi dan koordinasi layanan pelatihan.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2">

              <div className="flex min-h-[280px] items-center justify-center rounded-2xl border border-[#333333] bg-[#1F1F1F] p-8">
                <div className="text-center">
                  <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-fit-red/10 text-fit-red">
                    <FiMapPin size={32} />
                  </div>

                  <h3 className="text-lg font-bold">
                    Kantor Go Work Out Kediri
                  </h3>

                  <p className="mt-3 text-sm text-[#B8B8B8]">
                    Alamat kantor pelatihan akan diinformasikan di sini.
                  </p>
                </div>
              </div>

              <div className="flex flex-col justify-center rounded-2xl border border-[#333333] bg-[#1F1F1F] p-6 md:p-8">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-fit-red/10 text-fit-red">
                  <FiNavigation size={24} />
                </div>

                <h3 className="text-xl font-bold">
                  Go Work Out Kediri
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-[#B8B8B8]">
                  Lokasi kantor pelatihan menjadi pusat koordinasi
                  layanan. Untuk program Home Visit, pelatih akan
                  datang langsung ke alamat pelanggan sesuai jadwal
                  booking yang telah dikonfirmasi.
                </p>

                <div className="mt-6 rounded-xl bg-[#292929] p-4">
                  <p className="text-xs text-[#B8B8B8]">
                    Alamat Kantor
                  </p>

                  <p className="mt-1 text-sm font-medium">
                    Menunggu informasi alamat kantor
                  </p>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* PROGRAM DAN HARGA */}
        <section className="bg-[#151515] px-6 py-16 md:py-20">
          <div className="mx-auto max-w-7xl">

            <div className="mb-10 text-center">
              <p className="mb-2 text-xs font-semibold tracking-[0.25em] text-fit-red">
                OUR PROGRAM
              </p>

              <h2 className="text-2xl font-bold md:text-3xl">
                Pilihan Program & Harga
              </h2>

              <p className="mx-auto mt-3 max-w-xl text-sm text-[#B8B8B8]">
                Pilih program latihan yang sesuai dengan kebutuhan
                dan kenyamananmu.
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              {program.map((item) => {
                const Icon = item.icon

                return (
                  <div
                    key={item.nama}
                    className="rounded-2xl border border-[#333333] bg-[#1F1F1F] p-6 transition duration-300 hover:-translate-y-1 hover:border-fit-red/60 md:p-8"
                  >
                    <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-fit-red/10 text-fit-red">
                      <Icon size={25} />
                    </div>

                    <h3 className="text-xl font-bold">
                      {item.nama}
                    </h3>

                    <p className="mt-3 min-h-[60px] text-sm leading-relaxed text-[#B8B8B8]">
                      {item.deskripsi}
                    </p>

                    <div className="mt-6 border-t border-[#383838] pt-5">
                      <p className="text-xs text-[#B8B8B8]">
                        Harga latihan
                      </p>

                      <div className="mt-1 flex flex-wrap items-baseline gap-2">
                        <span className="text-2xl font-bold text-fit-red">
                          {item.harga}
                        </span>

                        <span className="text-xs text-[#B8B8B8]">
                          {item.satuan}
                        </span>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>

            {/* BIAYA TRANSPORTASI */}
            <div className="mt-6 rounded-2xl border border-fit-red/30 bg-[#1F1F1F] p-5 md:p-6">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-fit-red/10 text-fit-red">
                  <FiTruck size={23} />
                </div>

                <div>
                  <h3 className="font-semibold">
                    Biaya Transportasi
                  </h3>

                  <p className="mt-1 text-xl font-bold text-fit-red">
                    Rp5.000 / km
                  </p>

                  <p className="mt-2 text-xs leading-relaxed text-[#B8B8B8] md:text-sm">
                    Biaya transportasi dihitung berdasarkan jarak
                    perjalanan dari lokasi awal pelatih menuju alamat
                    latihan pelanggan. Pada Group Home, biaya transportasi
                    dikenakan satu kali untuk kelompok, bukan per peserta.
                  </p>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* CARA BOOKING */}
        <section className="px-6 py-16 md:py-20">
          <div className="mx-auto max-w-7xl">

            <div className="mb-10">
              <p className="mb-2 text-xs font-semibold tracking-[0.25em] text-fit-red">
                BOOKING PROCESS
              </p>

              <h2 className="text-2xl font-bold md:text-3xl">
                Cara Melakukan Booking
              </h2>

              <p className="mt-3 max-w-xl text-sm text-[#B8B8B8]">
                Ikuti langkah berikut untuk memesan sesi latihan.
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              {langkahBooking.map((langkah, index) => (
                <div
                  key={index}
                  className="flex items-start gap-4 rounded-xl border border-[#292929] bg-[#1F1F1F] p-5"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-fit-red text-sm font-bold">
                    {String(index + 1).padStart(2, '0')}
                  </span>

                  <p className="pt-1 text-sm leading-relaxed text-[#D5D5D5]">
                    {langkah}
                  </p>
                </div>
              ))}
            </div>

          </div>
        </section>

        {/* METODE PEMBAYARAN */}
        <section className="bg-[#151515] px-6 py-16 md:py-20">
          <div className="mx-auto max-w-7xl">

            <div className="mb-10">
              <p className="mb-2 text-xs font-semibold tracking-[0.25em] text-fit-red">
                PAYMENT METHOD
              </p>

              <h2 className="text-2xl font-bold md:text-3xl">
                Metode Pembayaran
              </h2>

              <p className="mt-3 text-sm text-[#B8B8B8]">
                Tersedia beberapa metode pembayaran untuk memudahkan
                pelanggan.
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              {metodePembayaran.map((metode) => (
                <div
                  key={metode.nama}
                  className="rounded-xl border border-[#333333] bg-[#1F1F1F] p-6"
                >
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-fit-red/10 text-fit-red">
                    <FiCreditCard size={22} />
                  </div>

                  <h3 className="font-bold">
                    {metode.nama}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-[#B8B8B8]">
                    {metode.deskripsi}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 flex items-start gap-3 rounded-xl border border-[#333333] bg-[#1F1F1F] p-5">
              <FiInfo
                className="mt-0.5 shrink-0 text-fit-red"
                size={20}
              />

              <p className="text-xs leading-relaxed text-[#B8B8B8] md:text-sm">
                Untuk pembayaran QRIS dan transfer BRI, bukti pembayaran
                dikirimkan secara manual melalui WhatsApp admin setelah
                mendapatkan informasi pembayaran.
              </p>
            </div>

          </div>
        </section>

        {/* KETENTUAN LAYANAN */}
        <section className="px-6 py-16 md:py-20">
          <div className="mx-auto max-w-7xl">

            <div className="mb-8">
              <p className="mb-2 text-xs font-semibold tracking-[0.25em] text-fit-red">
                TERMS & CONDITIONS
              </p>

              <h2 className="text-2xl font-bold md:text-3xl">
                Ketentuan Layanan
              </h2>
            </div>

            <div className="rounded-2xl border border-[#292929] bg-[#1F1F1F] p-6 md:p-8">
              <div className="space-y-5">
                {ketentuan.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-3"
                  >
                    <FiCheckCircle
                      className="mt-0.5 shrink-0 text-fit-red"
                      size={19}
                    />

                    <p className="text-sm leading-relaxed text-[#D0D0D0]">
                      {item}
                    </p>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </section>

        {/* CTA */}
        <section className="px-6 pb-20">
          <div className="mx-auto max-w-7xl rounded-2xl border border-fit-red/30 bg-[#1F1F1F] px-6 py-10 text-center md:px-12 md:py-14">

            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-fit-red/10 text-fit-red">
              <FiMessageCircle size={28} />
            </div>

            <p className="mb-2 text-xs font-semibold tracking-[0.25em] text-fit-red">
              NEED MORE INFORMATION?
            </p>

            <h2 className="text-2xl font-bold md:text-3xl">
              Siap Memulai Latihanmu?
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#B8B8B8]">
              Lakukan booking melalui website dan konfirmasikan
              pesanan melalui WhatsApp admin untuk mendapatkan
              informasi lebih lanjut.
            </p>

            <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
              <a
                href="/booking"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-fit-red px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-red-700"
              >
                Booking Sekarang
                <FiCalendar />
              </a>

              <a
                href="https://wa.me/6281234567890"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#555555] px-7 py-3.5 text-sm font-semibold text-white transition hover:border-fit-red hover:text-fit-red"
              >
                Hubungi Admin
                <FiMessageCircle />
              </a>
            </div>

          </div>
        </section>

      </main>

      <Footer />
    </>
  )
}

export default InformasiLayanan

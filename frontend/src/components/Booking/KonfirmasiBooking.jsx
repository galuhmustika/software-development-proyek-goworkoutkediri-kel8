
import {
  FiUser,
  FiPhone,
  FiUsers,
  FiCalendar,
  FiClock,
  FiMapPin,
  FiTarget,
  FiHeart,
  FiCreditCard,
  FiExternalLink,
  FiInfo,
} from 'react-icons/fi'

const HARGA_PROGRAM = {
  personal: 30000,
  group: 25000,
}

const HARGA_TRANSPORTASI_PER_KM = 5000

const daftarPelatih = {
  '1': 'Coach Elle',
  '2': 'Coach Ardian',
  '3': 'Coach Erika',
  '4': 'Coach Galuh',
  '5': 'Coach Vena',
}

const daftarPembayaran = {
  cash: 'Cash',
  qris: 'QRIS',
  transfer_bri: 'Transfer BRI',
}

function KonfirmasiBooking({ dataBooking = {} }) {
  const {
    program,
    pelatih,
    tanggal,
    jam,
    nama,
    whatsapp,
    jenisKelamin,
    jumlahPeserta,
    kondisi,
    tujuan,
    alamat,
    maps,
    latitude,
    longitude,
    metodePembayaran,
    jarakKm,
  } = dataBooking

  // JUMLAH PESERTA
  const jumlah =
    program === 'personal'
      ? 1
      : Math.max(1, Number(jumlahPeserta) || 1)

  // NAMA PROGRAM
  const namaProgram =
    program === 'personal'
      ? 'Personal Home'
      : program === 'group'
        ? 'Group Home'
        : '-'

  // HARGA PROGRAM PER PESERTA
  const hargaPerPeserta = HARGA_PROGRAM[program] || 0

  // TOTAL BIAYA PROGRAM
  const biayaProgram = hargaPerPeserta * jumlah

  // VALIDASI JARAK
  const jarakTersedia =
    jarakKm !== null &&
    jarakKm !== undefined &&
    jarakKm !== '' &&
    Number.isFinite(Number(jarakKm)) &&
    Number(jarakKm) >= 0

  // BIAYA TRANSPORTASI
  // Dihitung satu kali untuk seluruh kelompok
  const biayaTransportasi = jarakTersedia
    ? HARGA_TRANSPORTASI_PER_KM * Number(jarakKm)
    : null

  // TOTAL ESTIMASI
  const totalEstimasi =
    biayaTransportasi !== null
      ? biayaProgram + biayaTransportasi
      : null

  // FORMAT RUPIAH
  const formatRupiah = (angka) =>
    new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0,
    }).format(angka)

  // FORMAT TANGGAL
  const formatTanggal = (value) => {
    if (!value) return '-'

    const date = new Date(`${value}T00:00:00`)

    if (Number.isNaN(date.getTime())) return value

    return date.toLocaleDateString('id-ID', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    })
  }

  // KOMPONEN BARIS INFORMASI
  const BarisInformasi = ({ icon: Icon, label, value }) => (
    <div className="flex items-start gap-3">
      <Icon
        className="mt-0.5 shrink-0 text-fit-red"
        size={18}
      />

      <div className="min-w-0">
        <p className="text-xs text-gray-soft">
          {label}
        </p>

        <p className="mt-1 break-words text-sm font-medium text-white">
          {value || '-'}
        </p>
      </div>
    </div>
  )

  // KOMPONEN KARTU BAGIAN
  const BagianKonfirmasi = ({ judul, children }) => (
    <section className="rounded-xl border border-white/10 bg-black/20 p-5">
      <h3 className="mb-5 font-bold text-white">
        {judul}
      </h3>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {children}
      </div>
    </section>
  )

  return (
    <div className="space-y-6">

      {/* HEADER */}
      <div>
        <h2 className="text-xl font-bold text-white sm:text-2xl">
          Konfirmasi Booking
        </h2>

        <p className="mt-2 text-sm text-gray-soft">
          Periksa kembali seluruh informasi booking sebelum
          dikirim kepada admin Go WorkOut Kediri.
        </p>
      </div>

      {/* PROGRAM DAN PELATIH */}
      <BagianKonfirmasi judul="Program & Pelatih">
        <BarisInformasi
          icon={FiUsers}
          label="Program Workout"
          value={namaProgram}
        />

        <BarisInformasi
          icon={FiUser}
          label="Pelatih"
          value={daftarPelatih[String(pelatih)] || '-'}
        />

        <BarisInformasi
          icon={FiUsers}
          label="Jumlah Peserta"
          value={`${jumlah} orang`}
        />

        <BarisInformasi
          icon={FiCreditCard}
          label="Harga Program"
          value={
            program === 'personal'
              ? 'Rp30.000 / sesi'
              : program === 'group'
                ? 'Rp25.000 / orang'
                : '-'
          }
        />
      </BagianKonfirmasi>

      {/* JADWAL */}
      <BagianKonfirmasi judul="Jadwal Workout">
        <BarisInformasi
          icon={FiCalendar}
          label="Tanggal Workout"
          value={formatTanggal(tanggal)}
        />

        <BarisInformasi
          icon={FiClock}
          label="Jam Workout"
          value={jam}
        />
      </BagianKonfirmasi>

      {/* DATA PELANGGAN */}
      <BagianKonfirmasi judul="Data Pelanggan">
        <BarisInformasi
          icon={FiUser}
          label="Nama Lengkap"
          value={nama}
        />

        <BarisInformasi
          icon={FiPhone}
          label="Nomor WhatsApp"
          value={whatsapp}
        />

        <BarisInformasi
          icon={FiUser}
          label="Jenis Kelamin"
          value={jenisKelamin}
        />

        <BarisInformasi
          icon={FiCreditCard}
          label="Metode Pembayaran"
          value={daftarPembayaran[metodePembayaran] || '-'}
        />
      </BagianKonfirmasi>

      {/* LOKASI */}
      <section className="rounded-xl border border-white/10 bg-black/20 p-5">
        <h3 className="mb-5 font-bold text-white">
          Lokasi Workout
        </h3>

        <div className="space-y-5">
          <BarisInformasi
            icon={FiMapPin}
            label="Alamat Lengkap"
            value={alamat}
          />

          {maps ? (
            <a
              href={maps}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-fit-red transition hover:text-white"
            >
              <FiMapPin size={17} />
              Lihat Lokasi di Google Maps
              <FiExternalLink size={14} />
            </a>
          ) : (
            <p className="text-xs text-gray-soft">
              Tautan Google Maps belum ditambahkan.
            </p>
          )}

          {latitude != null && longitude != null && (
            <BarisInformasi
              icon={FiMapPin}
              label="Koordinat GPS"
              value={`${latitude}, ${longitude}`}
            />
          )}
        </div>
      </section>

      {/* INFORMASI LATIHAN */}
      <section className="rounded-xl border border-white/10 bg-black/20 p-5">
        <h3 className="mb-5 font-bold text-white">
          Informasi Latihan
        </h3>

        <div className="space-y-5">
          <BarisInformasi
            icon={FiTarget}
            label="Tujuan Latihan"
            value={tujuan || 'Tidak diisi'}
          />

          <BarisInformasi
            icon={FiHeart}
            label="Kondisi Kesehatan"
            value={kondisi || 'Tidak diisi'}
          />
        </div>
      </section>

      {/* ESTIMASI BIAYA */}
      <section className="overflow-hidden rounded-xl border border-fit-red/30 bg-[#1F1F1F]">
        <div className="border-b border-white/10 p-5">
          <h3 className="font-bold text-white">
            Estimasi Biaya Booking
          </h3>

          <p className="mt-1 text-xs text-gray-soft">
            Perkiraan biaya berdasarkan program dan jarak lokasi latihan.
          </p>
        </div>

        <div className="space-y-4 p-5">

          {/* BIAYA PROGRAM */}
          <div className="flex items-start justify-between gap-4 text-sm">
            <div>
              <p className="font-medium text-white">
                Biaya Program
              </p>

              <p className="mt-1 text-xs text-gray-soft">
                {formatRupiah(hargaPerPeserta)} × {jumlah} peserta
              </p>
            </div>

            <p className="font-semibold text-white">
              {formatRupiah(biayaProgram)}
            </p>
          </div>

          {/* BIAYA TRANSPORTASI */}
          <div className="flex items-start justify-between gap-4 text-sm">
            <div>
              <p className="font-medium text-white">
                Biaya Transportasi
              </p>

              <p className="mt-1 text-xs text-gray-soft">
                {jarakTersedia
                  ? `${Number(jarakKm).toLocaleString('id-ID')} km × Rp5.000`
                  : 'Menunggu perhitungan jarak'}
              </p>
            </div>

            <p className="font-semibold text-white">
              {biayaTransportasi !== null
                ? formatRupiah(biayaTransportasi)
                : 'Belum tersedia'}
            </p>
          </div>

          <div className="border-t border-white/10" />

          {/* TOTAL ESTIMASI */}
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="font-bold text-white">
                Total Estimasi
              </p>

              <p className="mt-1 text-xs text-gray-soft">
                {jarakTersedia
                  ? 'Biaya program + transportasi'
                  : 'Total menunggu perhitungan jarak'}
              </p>
            </div>

            <p className="text-xl font-bold text-fit-red">
              {totalEstimasi !== null
                ? formatRupiah(totalEstimasi)
                : 'Belum tersedia'}
            </p>
          </div>
        </div>

        {/* CATATAN BIAYA */}
        <div className="flex items-start gap-3 border-t border-white/10 bg-fit-red/5 p-4">
          <FiInfo
            className="mt-0.5 shrink-0 text-fit-red"
            size={18}
          />

          <p className="text-xs leading-relaxed text-gray-soft">
            Biaya transportasi sebesar Rp5.000 per kilometer.
            Untuk Group Home, biaya transportasi hanya dihitung
            satu kali untuk seluruh kelompok, bukan per orang.
            Estimasi akhir menunggu verifikasi jarak dan konfirmasi admin.
          </p>
        </div>
      </section>

      {/* STATUS BOOKING */}
      <div className="flex items-start gap-3 rounded-xl border border-yellow-500/20 bg-yellow-500/5 p-4">
        <FiInfo
          className="mt-0.5 shrink-0 text-yellow-400"
          size={18}
        />

        <div>
          <p className="text-sm font-semibold text-white">
            Menunggu Konfirmasi Admin
          </p>

          <p className="mt-1 text-xs leading-relaxed text-gray-soft">
            Jadwal dan biaya akhir akan diperiksa oleh admin
            sebelum booking dinyatakan berhasil.
          </p>
        </div>
      </div>

    </div>
  )
}

export default KonfirmasiBooking

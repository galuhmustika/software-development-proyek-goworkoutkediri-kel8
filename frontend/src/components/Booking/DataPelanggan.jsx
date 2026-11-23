
import { useState } from 'react'
import {
  FiUser,
  FiPhone,
  FiUsers,
  FiMapPin,
  FiNavigation,
  FiTarget,
  FiHeart,
  FiCreditCard,
  FiMap,
  FiInfo,
} from 'react-icons/fi'

function DataPelanggan({ dataBooking, updateData }) {
  const [statusLokasi, setStatusLokasi] = useState('')
  const [memuatLokasi, setMemuatLokasi] = useState(false)

  const inputStyle =
    'w-full rounded-xl border border-white/10 bg-[#1F1F1F] px-4 py-3 text-sm text-white outline-none transition placeholder:text-gray-500 focus:border-fit-red'

  const labelStyle =
    'mb-2 block text-sm font-semibold text-white'

  const metodePembayaran = [
    {
      id: 'cash',
      nama: 'Cash',
      deskripsi: 'Bayar secara tunai',
      icon: FiCreditCard,
    },
    {
      id: 'qris',
      nama: 'QRIS',
      deskripsi: 'Bayar melalui QRIS',
      icon: FiCreditCard,
    },
    {
      id: 'transfer_bri',
      nama: 'Transfer BRI',
      deskripsi: 'Transfer melalui bank',
      icon: FiCreditCard,
    },
  ]

  const gunakanLokasiSaatIni = () => {
    if (!navigator.geolocation) {
      setStatusLokasi('Browser tidak mendukung fitur lokasi.')
      return
    }

    setMemuatLokasi(true)
    setStatusLokasi('Meminta izin akses lokasi...')

    navigator.geolocation.getCurrentPosition(
      (posisi) => {
        const latitude = posisi.coords.latitude
        const longitude = posisi.coords.longitude

        updateData('latitude', latitude)
        updateData('longitude', longitude)
        updateData(
          'maps',
          `https://www.google.com/maps?q=${latitude},${longitude}`
        )

        setStatusLokasi(
          'Lokasi berhasil didapatkan. Silakan lengkapi alamat rumah.'
        )
        setMemuatLokasi(false)
      },
      (error) => {
        let pesan = 'Tidak dapat mengambil lokasi.'

        if (error.code === error.PERMISSION_DENIED) {
          pesan = 'Izin lokasi ditolak. Silakan aktifkan izin lokasi browser.'
        } else if (error.code === error.POSITION_UNAVAILABLE) {
          pesan = 'Informasi lokasi tidak tersedia.'
        } else if (error.code === error.TIMEOUT) {
          pesan = 'Waktu permintaan lokasi habis. Silakan coba lagi.'
        }

        setStatusLokasi(pesan)
        setMemuatLokasi(false)
      },
      {
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 0,
      }
    )
  }

  const pilihPembayaran = (metode) => {
    updateData('metodePembayaran', metode)
  }

  const programGrup = dataBooking.program === 'group'

  return (
    <div className="space-y-8">
      {/* HEADER */}
      <div>
        <h2 className="text-xl font-bold text-white sm:text-2xl">
          Data Pelanggan
        </h2>
        <p className="mt-2 text-sm text-gray-soft">
          Lengkapi informasi diri dan lokasi latihan kamu.
        </p>
      </div>

      {/* INFORMASI PRIBADI */}
      <section className="space-y-5">
        <div>
          <h3 className="font-bold text-white">Informasi Pribadi</h3>
          <p className="mt-1 text-xs text-gray-soft">
            Masukkan informasi pelanggan dengan benar.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {/* NAMA */}
          <div>
            <label className={labelStyle}>
              Nama Lengkap <span className="text-fit-red">*</span>
            </label>
            <div className="relative">
              <FiUser className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
              <input
                type="text"
                value={dataBooking.nama || ''}
                onChange={(e) => updateData('nama', e.target.value)}
                placeholder="Masukkan nama lengkap"
                className={`${inputStyle} pl-11`}
              />
            </div>
          </div>

          {/* WHATSAPP */}
          <div>
            <label className={labelStyle}>
              Nomor WhatsApp <span className="text-fit-red">*</span>
            </label>
            <div className="relative">
              <FiPhone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
              <input
                type="tel"
                value={dataBooking.whatsapp || ''}
                onChange={(e) => updateData('whatsapp', e.target.value)}
                placeholder="Contoh: 081234567890"
                className={`${inputStyle} pl-11`}
              />
            </div>
          </div>

          {/* JENIS KELAMIN */}
          <div>
            <label className={labelStyle}>
              Jenis Kelamin <span className="text-fit-red">*</span>
            </label>
            <select
              value={dataBooking.jenisKelamin || ''}
              onChange={(e) =>
                updateData('jenisKelamin', e.target.value)
              }
              className={inputStyle}
            >
              <option value="" disabled>
                Pilih jenis kelamin
              </option>
              <option value="Laki-laki">Laki-laki</option>
              <option value="Perempuan">Perempuan</option>
            </select>
          </div>

          {/* JUMLAH PESERTA KHUSUS GROUP */}
          {programGrup && (
            <div>
              <label className={labelStyle}>
                Jumlah Peserta <span className="text-fit-red">*</span>
              </label>
              <div className="relative">
                <FiUsers className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
                <input
                  type="number"
                  min="2"
                  value={dataBooking.jumlahPeserta || '2'}
                  onChange={(e) =>
                    updateData('jumlahPeserta', e.target.value)
                  }
                  placeholder="Masukkan jumlah peserta"
                  className={`${inputStyle} pl-11`}
                />
              </div>
              <p className="mt-2 text-xs text-gray-soft">
                Program Group Home diikuti minimal 2 orang.
              </p>
            </div>
          )}

          {/* JUMLAH PESERTA PERSONAL */}
          {!programGrup && (
            <div className="rounded-xl border border-white/10 bg-black/20 px-4 py-3">
              <p className="text-xs text-gray-soft">Jumlah Peserta</p>
              <p className="mt-1 text-sm font-semibold text-white">
                1 Orang
              </p>
              <p className="mt-1 text-xs text-gray-soft">
                Program Personal Home otomatis untuk 1 orang.
              </p>
            </div>
          )}
        </div>
      </section>

      <div className="border-t border-white/10" />

      {/* INFORMASI LATIHAN */}
      <section className="space-y-5">
        <div>
          <h3 className="font-bold text-white">Informasi Latihan</h3>
          <p className="mt-1 text-xs text-gray-soft">
            Informasi ini membantu pelatih menyesuaikan latihan.
          </p>
        </div>

        {/* KONDISI KESEHATAN */}
        <div>
          <label className={labelStyle}>
            <FiHeart className="mr-2 inline text-fit-red" />
            Deskripsi Kondisi Kesehatan
          </label>
          <textarea
            rows="3"
            value={dataBooking.kondisi || ''}
            onChange={(e) => updateData('kondisi', e.target.value)}
            placeholder="Contoh: Memiliki riwayat cedera lutut, asma, atau kondisi khusus lainnya. Jika tidak ada, tuliskan Tidak ada."
            className={`${inputStyle} resize-none`}
          />
        </div>

        {/* TUJUAN LATIHAN */}
        <div>
          <label className={labelStyle}>
            <FiTarget className="mr-2 inline text-fit-red" />
            Tujuan Latihan
          </label>
          <textarea
            rows="3"
            value={dataBooking.tujuan || ''}
            onChange={(e) => updateData('tujuan', e.target.value)}
            placeholder="Contoh: Membentuk otot, menurunkan berat badan, meningkatkan stamina, atau menjaga kebugaran."
            className={`${inputStyle} resize-none`}
          />
        </div>
      </section>

      <div className="border-t border-white/10" />

      {/* LOKASI LATIHAN */}
      <section className="space-y-5">
        <div>
          <h3 className="font-bold text-white">Lokasi Latihan</h3>
          <p className="mt-1 text-xs text-gray-soft">
            Masukkan alamat tempat workout akan dilaksanakan.
          </p>
        </div>

        {/* ALAMAT MANUAL */}
        <div>
          <label className={labelStyle}>
            Alamat Lengkap <span className="text-fit-red">*</span>
          </label>
          <div className="relative">
            <FiMapPin className="absolute left-4 top-4 text-gray-500" />
            <textarea
              rows="3"
              value={dataBooking.alamat || ''}
              onChange={(e) => updateData('alamat', e.target.value)}
              placeholder="Masukkan nama jalan, nomor rumah, kelurahan, kecamatan, dan patokan lokasi."
              className={`${inputStyle} resize-none pl-11`}
            />
          </div>
        </div>

        {/* LOKASI GPS */}
        <div className="space-y-4 rounded-2xl border border-white/10 bg-[#1F1F1F] p-4">
          <div className="flex items-start gap-3">
            <div className="rounded-xl bg-fit-red/10 p-3">
              <FiMap className="text-fit-red" size={20} />
            </div>
            <div className="flex-1">
              <h4 className="text-sm font-semibold text-white">
                Tentukan Titik Lokasi
              </h4>
              <p className="mt-1 text-xs leading-relaxed text-gray-soft">
                Kamu bisa menggunakan lokasi saat ini atau memasukkan alamat secara manual.
              </p>
            </div>
          </div>

          {/* PLACEHOLDER PETA */}
          <div className="flex min-h-[190px] flex-col items-center justify-center rounded-xl border border-dashed border-white/20 bg-black/40 p-5 text-center">
            <FiMapPin size={32} className="mb-3 text-fit-red" />
            <p className="text-sm font-semibold text-white">
              Peta Google Maps
            </p>
            <p className="mt-2 max-w-xs text-xs leading-relaxed text-gray-soft">
              Peta interaktif dan pencarian alamat otomatis akan diaktifkan setelah API Google Maps tersedia.
            </p>

            {dataBooking.latitude != null &&
              dataBooking.longitude != null && (
                <div className="mt-3 rounded-lg bg-white/5 px-3 py-2 text-xs text-gray-soft">
                  Koordinat: {dataBooking.latitude.toFixed(6)},{' '}
                  {dataBooking.longitude.toFixed(6)}
                </div>
              )}
          </div>

          {/* TOMBOL GPS */}
          <button
            type="button"
            onClick={gunakanLokasiSaatIni}
            disabled={memuatLokasi}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-fit-red px-4 py-3 text-sm font-semibold text-fit-red transition hover:bg-fit-red hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
          >
            <FiNavigation size={17} />
            {memuatLokasi
              ? 'Mengambil lokasi...'
              : 'Gunakan Lokasi Saat Ini'}
          </button>

          {statusLokasi && (
            <p className="text-xs leading-relaxed text-gray-soft">
              {statusLokasi}
            </p>
          )}

          <div className="flex items-start gap-2 text-xs leading-relaxed text-gray-soft">
            <FiInfo className="mt-0.5 shrink-0 text-fit-red" />
            <p>
              Browser akan meminta izin akses lokasi. Jika tidak ingin
              menggunakan GPS, kamu tetap bisa mengisi alamat secara manual.
            </p>
          </div>
        </div>

        {/* LINK MAPS */}
        <div>
          <label className={labelStyle}>
            Tautan Google Maps
            <span className="ml-2 text-xs font-normal text-gray-soft">
              (Opsional)
            </span>
          </label>
          <input
            type="url"
            value={dataBooking.maps || ''}
            onChange={(e) => updateData('maps', e.target.value)}
            placeholder="Tempel tautan Google Maps jika tersedia"
            className={inputStyle}
          />
        </div>
      </section>

      <div className="border-t border-white/10" />

      {/* METODE PEMBAYARAN */}
      <section className="space-y-5">
        <div>
          <h3 className="font-bold text-white">Metode Pembayaran</h3>
          <p className="mt-1 text-xs text-gray-soft">
            Pilih metode pembayaran yang ingin kamu gunakan.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {metodePembayaran.map((metode) => {
            const Icon = metode.icon
            const terpilih =
              dataBooking.metodePembayaran === metode.id

            return (
              <button
                key={metode.id}
                type="button"
                onClick={() => pilihPembayaran(metode.id)}
                className={`rounded-xl border p-4 text-left transition ${
                  terpilih
                    ? 'border-fit-red bg-fit-red/10'
                    : 'border-white/10 bg-[#1F1F1F] hover:border-white/30'
                }`}
              >
                <Icon
                  size={22}
                  className={terpilih ? 'text-fit-red' : 'text-gray-soft'}
                />

                <p className="mt-3 text-sm font-bold text-white">
                  {metode.nama}
                </p>
                <p className="mt-1 text-xs text-gray-soft">
                  {metode.deskripsi}
                </p>
              </button>
            )
          })}
        </div>

        {/* DETAIL CASH */}
        {dataBooking.metodePembayaran === 'cash' && (
          <div className="rounded-xl border border-fit-red/30 bg-fit-red/5 p-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-white">
              <FiInfo className="text-fit-red" />
              Pembayaran Cash
            </div>
            <p className="mt-2 text-xs leading-relaxed text-gray-soft">
              Pembayaran dilakukan secara tunai sesuai instruksi admin Go Work Out Kediri.
            </p>
          </div>
        )}

        {/* DETAIL QRIS */}
        {dataBooking.metodePembayaran === 'qris' && (
          <div className="rounded-xl border border-white/10 bg-[#1F1F1F] p-5 text-center">
            <FiCreditCard className="mx-auto mb-2 text-fit-red" size={22} />
            <h4 className="font-semibold text-white">
              Pembayaran melalui QRIS
            </h4>
            <div className="mx-auto mt-4 flex h-44 w-44 flex-col items-center justify-center rounded-xl border border-dashed border-white/20 bg-black/40 p-4">
              <FiCreditCard size={32} className="text-gray-soft" />
              <p className="mt-3 text-xs text-gray-soft">
                Barcode QRIS akan ditampilkan di sini.
              </p>
            </div>
            <p className="mt-3 text-xs text-gray-soft">
              Menunggu barcode QRIS resmi dari pengelola.
            </p>
          </div>
        )}

        {/* DETAIL TRANSFER BRI */}
        {dataBooking.metodePembayaran === 'transfer_bri' && (
          <div className="rounded-xl border border-white/10 bg-[#1F1F1F] p-5">
            <div className="flex items-center gap-2">
              <FiCreditCard className="text-fit-red" size={22} />
              <h4 className="font-semibold text-white">
                Transfer Bank BRI
              </h4>
            </div>

            <p className="mt-3 text-xs text-gray-soft">
              Informasi rekening BRI akan ditampilkan setelah nomor rekening resmi diberikan oleh pengelola.
            </p>

            <div className="mt-4 rounded-xl bg-black/40 p-4">
              <p className="text-xs text-gray-soft">Nomor Rekening</p>
              <p className="mt-1 text-sm font-semibold text-white">
                Menunggu informasi rekening
              </p>
            </div>
          </div>
        )}
      </section>
    </div>
  )
}

export default DataPelanggan

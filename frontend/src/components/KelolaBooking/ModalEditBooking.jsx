
import { useState, useEffect } from 'react'

import {
  FiX,
  FiUser,
  FiPhone,
  FiMapPin,
  FiHeart,
  FiTarget,
  FiFileText,
  FiUsers,
  FiCheckCircle,
} from 'react-icons/fi'

// FIELD DIPINDAHKAN KE LUAR MODAL
// Agar input tidak dibuat ulang setiap kali mengetik.
function Field({
  label,
  icon: Icon,
  name,
  value,
  onChange,
  type = 'text',
  placeholder,
  multiline = false,
  disabled = false,
  inputClass,
  labelClass,
}) {
  return (
    <div>
      <label className={labelClass}>
        {label}
      </label>

      <div className="relative">
        {Icon && (
          <Icon
            size={15}
            className={`absolute left-3.5 text-[#777777] ${
              multiline
                ? 'top-3.5'
                : 'top-1/2 -translate-y-1/2'
            }`}
          />
        )}

        {multiline ? (
          <textarea
            name={name}
            value={value ?? ''}
            onChange={(e) => onChange(name, e.target.value)}
            placeholder={placeholder}
            disabled={disabled}
            rows={3}
            className={`${inputClass} resize-none pl-10`}
          />
        ) : (
          <input
            name={name}
            type={type}
            value={value ?? ''}
            onChange={(e) => onChange(name, e.target.value)}
            placeholder={placeholder}
            disabled={disabled}
            className={`${inputClass} pl-10`}
          />
        )}
      </div>
    </div>
  )
}

function ModalEditBooking({
  booking,
  mode = 'edit',
  onTutup,
  onSimpan,
}) {
  const hanyaLihat = mode === 'detail'

  const [form, setForm] = useState({
    nama: '',
    whatsapp: '',
    gender: 'Perempuan',
    kondisiKesehatan: '',
    tujuan: '',
    alamat: '',
    catatan: '',
  })

  const [error, setError] = useState('')
  const [berhasilDisimpan, setBerhasilDisimpan] = useState(false)

  // SINKRONKAN FORM HANYA SAAT BOOKING BERUBAH
  useEffect(() => {
    if (!booking) return

    setForm({
      nama: booking.nama || '',
      whatsapp: booking.whatsapp || '',
      gender: booking.gender || 'Perempuan',
      kondisiKesehatan: booking.kondisiKesehatan || '',
      tujuan: booking.tujuan || '',
      alamat: booking.alamat || '',
      catatan: booking.catatan || '',
    })

    setError('')
    setBerhasilDisimpan(false)
  }, [booking?.id])

  if (!booking) return null

  const jumlahPeserta = Number(
    booking.jumlahPeserta ?? booking.jumlahOrang ?? 1
  )

  const isGroup = booking.program === 'Group Home'

  const formatRupiah = (angka) =>
    new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0,
    }).format(Number(angka) || 0)

  const inputClass =
    'w-full rounded-xl border border-[#333333] bg-[#101010] px-4 py-3 text-xs text-white outline-none transition-colors duration-200 placeholder:text-[#666666] focus:border-fit-red focus:ring-2 focus:ring-fit-red/10 disabled:cursor-not-allowed disabled:opacity-60'

  const labelClass =
    'mb-2 block text-xs font-medium text-[#AAAAAA]'

  const handleChange = (field, value) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }))

    setError('')
  }

  // SIMPAN PERUBAHAN
  const handleSubmit = (e) => {
    e.preventDefault()

    if (!form.nama.trim()) {
      setError('Nama pelanggan wajib diisi.')
      return
    }

    if (!form.whatsapp.trim()) {
      setError('Nomor WhatsApp wajib diisi.')
      return
    }

    const nomorBersih = form.whatsapp.replace(/\D/g, '')

    if (nomorBersih.length < 9 || nomorBersih.length > 15) {
      setError('Nomor WhatsApp tidak valid.')
      return
    }

    const dataPerubahan = {
      ...booking,
      ...form,
      inisial: form.nama.trim().slice(0, 2).toUpperCase(),
      jumlahPeserta,
    }

    // PERBARUI DATA DI KOMPONEN INDUK
    onSimpan?.(booking.id, dataPerubahan)

    // TAMPILKAN NOTIFIKASI BERHASIL
    setError('')
    setBerhasilDisimpan(true)
  }

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 p-3 backdrop-blur-sm sm:p-5"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget && !berhasilDisimpan) {
          onTutup?.()
        }
      }}
    >
      {/* MODAL FORM */}
      <div className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#333333] bg-[#171717] shadow-2xl">

        {/* HEADER */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#303030] bg-[#171717]/95 px-5 py-4 backdrop-blur sm:px-6">
          <div>
            <h2 className="text-base font-bold text-white">
              {hanyaLihat
                ? 'Detail Booking'
                : 'Edit Data Pelanggan'}
            </h2>

            <p className="mt-1 text-[10px] text-[#888888]">
              {booking.id} · {booking.nama}
            </p>
          </div>

          <button
            type="button"
            onClick={onTutup}
            className="flex h-9 w-9 items-center justify-center rounded-lg text-[#AAAAAA] transition-colors duration-200 hover:bg-[#F01E2C]/15 hover:text-fit-red"
            aria-label="Tutup modal"
          >
            <FiX size={19} />
          </button>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-6 p-5 sm:p-6"
        >
          {/* INFORMASI BOOKING */}
          <div>
            <h3 className="mb-3 text-xs font-semibold uppercase tracking-wider text-fit-red">
              Informasi Booking
            </h3>

            <div className="grid grid-cols-1 gap-3 rounded-xl border border-[#303030] bg-[#101010] p-4 sm:grid-cols-2">

              <div>
                <p className="text-[10px] text-[#777777]">
                  Program
                </p>
                <p className="mt-1 text-xs font-medium text-white">
                  {booking.program || '-'}
                </p>
              </div>

              {isGroup && (
                <div>
                  <p className="text-[10px] text-[#777777]">
                    Jumlah Peserta
                  </p>

                  <p className="mt-1 flex items-center gap-2 text-xs font-semibold text-white">
                    <FiUsers size={14} className="text-fit-red" />
                    {jumlahPeserta} orang
                  </p>

                  <p className="mt-1 text-[10px] text-[#888888]">
                    Rp25.000 × {jumlahPeserta} orang
                  </p>
                </div>
              )}

              <div>
                <p className="text-[10px] text-[#777777]">
                  Pelatih
                </p>
                <p className="mt-1 text-xs text-white">
                  {booking.pelatih || '-'}
                </p>
              </div>

              <div>
                <p className="text-[10px] text-[#777777]">
                  Jadwal
                </p>
                <p className="mt-1 text-xs text-white">
                  {booking.jadwal || '-'}
                </p>
              </div>

              <div>
                <p className="text-[10px] text-[#777777]">
                  Status
                </p>
                <p className="mt-1 text-xs text-white">
                  {booking.status || '-'}
                </p>
              </div>

              <div>
                <p className="text-[10px] text-[#777777]">
                  Total Biaya
                </p>
                <p className="mt-1 text-xs font-bold text-fit-red">
                  {typeof booking.totalBiaya === 'number'
                    ? formatRupiah(booking.totalBiaya)
                    : booking.totalBiaya || '-'}
                </p>
              </div>

              <div>
                <p className="text-[10px] text-[#777777]">
                  Metode Pembayaran
                </p>
                <p className="mt-1 text-xs text-white">
                  {booking.metodePembayaran || '-'}
                </p>
              </div>
            </div>
          </div>

          {/* DATA PELANGGAN */}
          <div>
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-wider text-fit-red">
              Data Pelanggan
            </h3>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

              <Field
                label="Nama Pelanggan"
                icon={FiUser}
                name="nama"
                value={form.nama}
                onChange={handleChange}
                placeholder="Masukkan nama pelanggan"
                inputClass={inputClass}
                labelClass={labelClass}
                disabled={hanyaLihat}
              />

              <Field
                label="Nomor WhatsApp"
                icon={FiPhone}
                name="whatsapp"
                value={form.whatsapp}
                onChange={handleChange}
                placeholder="08xxxxxxxxxx"
                inputClass={inputClass}
                labelClass={labelClass}
                disabled={hanyaLihat}
              />

              <div>
                <label className={labelClass}>
                  Jenis Kelamin
                </label>

                <select
                  value={form.gender}
                  onChange={(e) =>
                    handleChange('gender', e.target.value)
                  }
                  disabled={hanyaLihat}
                  className={inputClass}
                >
                  <option value="Perempuan">Perempuan</option>
                  <option value="Laki-laki">Laki-laki</option>
                </select>
              </div>

              <Field
                label="Kondisi Kesehatan"
                icon={FiHeart}
                name="kondisiKesehatan"
                value={form.kondisiKesehatan}
                onChange={handleChange}
                placeholder="Contoh: Tidak ada keluhan"
                inputClass={inputClass}
                labelClass={labelClass}
                disabled={hanyaLihat}
              />

              <div className="sm:col-span-2">
                <Field
                  label="Tujuan Latihan"
                  icon={FiTarget}
                  name="tujuan"
                  value={form.tujuan}
                  onChange={handleChange}
                  placeholder="Contoh: Menurunkan berat badan"
                  inputClass={inputClass}
                  labelClass={labelClass}
                  disabled={hanyaLihat}
                />
              </div>

              <div className="sm:col-span-2">
                <Field
                  label="Alamat / Lokasi Latihan"
                  icon={FiMapPin}
                  name="alamat"
                  value={form.alamat}
                  onChange={handleChange}
                  placeholder="Masukkan alamat pelanggan"
                  multiline
                  inputClass={inputClass}
                  labelClass={labelClass}
                  disabled={hanyaLihat}
                />
              </div>

              <div className="sm:col-span-2">
                <Field
                  label="Catatan Tambahan"
                  icon={FiFileText}
                  name="catatan"
                  value={form.catatan}
                  onChange={handleChange}
                  placeholder="Catatan tambahan (opsional)"
                  multiline
                  inputClass={inputClass}
                  labelClass={labelClass}
                  disabled={hanyaLihat}
                />
              </div>
            </div>
          </div>

          {/* PESAN ERROR */}
          {error && (
            <div className="rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3">
              <p className="text-xs text-red-400">
                {error}
              </p>
            </div>
          )}

          {/* FOOTER */}
          <div className="flex flex-col-reverse gap-2 border-t border-[#303030] pt-5 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={onTutup}
              className="rounded-xl border border-[#393939] px-5 py-3 text-xs font-medium text-[#BBBBBB] transition-colors duration-200 hover:border-fit-red hover:bg-fit-red/10 hover:text-white"
            >
              {hanyaLihat ? 'Tutup' : 'Batal'}
            </button>

            {!hanyaLihat && (
              <button
                type="submit"
                className="rounded-xl bg-fit-red px-5 py-3 text-xs font-semibold text-white transition-colors duration-200 hover:bg-red-700"
              >
                Simpan Perubahan
              </button>
            )}
          </div>
        </form>
      </div>

      {/* POP-UP BERHASIL DISIMPAN */}
      {berhasilDisimpan && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
          <div className="w-full max-w-sm rounded-2xl border border-emerald-500/20 bg-[#1B1B1B] p-6 text-center shadow-2xl">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-emerald-500/20 bg-emerald-500/10">
              <FiCheckCircle
                size={34}
                className="text-emerald-400"
              />
            </div>

            <h3 className="mt-5 text-lg font-bold text-white">
              Berhasil Disimpan!
            </h3>

            <p className="mt-2 text-xs leading-relaxed text-[#AAAAAA]">
              Perubahan data pelanggan berhasil diperbarui.
            </p>

            <button
              type="button"
              onClick={onTutup}
              className="mt-6 w-full rounded-xl bg-fit-red px-5 py-3 text-xs font-semibold text-white transition-colors duration-200 hover:bg-red-700"
            >
              Selesai
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default ModalEditBooking

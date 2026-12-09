import { useEffect, useState } from 'react'
import {
  FiX,
  FiClock,
  FiCalendar,
  FiPlus,
  FiTrash2,
  FiUsers,
  FiLayers,
} from 'react-icons/fi'

const formAwal = {
  tanggal: '',
  jamMulai: '07:00',
  jamSelesai: '08:00',
  kuota: 5,
  catatan: '',
  status: 'Aktif',
}

const pengaturanNormal = {
  jamMulai: '07:00',
  jamSelesai: '08:00',
  kuota: 5,
  catatan: '',
  status: 'Aktif',
}

function formatTanggal(tanggal) {
  if (!tanggal) return '-'

  return new Date(`${tanggal}T00:00:00`).toLocaleDateString(
    'id-ID',
    {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }
  )
}

function waktuKeMenit(waktu) {
  if (!waktu || !waktu.includes(':')) return 0

  const [jam, menit] = waktu.split(':').map(Number)
  return jam * 60 + menit
}

function waktuBertabrakan(jamMulaiA, jamSelesaiA, jamMulaiB, jamSelesaiB) {
  return (
    waktuKeMenit(jamMulaiA) < waktuKeMenit(jamSelesaiB) &&
    waktuKeMenit(jamSelesaiA) > waktuKeMenit(jamMulaiB)
  )
}

function buatKelompok() {
  return {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    tanggal: [],
    jamMulai: '07:00',
    jamSelesai: '08:00',
    kuota: 5,
    catatan: '',
    status: 'Aktif',
  }
}

function ModalSesi({
  isOpen,
  onClose,
  onSimpan,
  sesiEdit,
  jadwal = [],
  tanggalAktif,
  tanggalTerpilih = [],
}) {
  const [form, setForm] = useState(formAwal)
  const [kelompok, setKelompok] = useState([])
  const [error, setError] = useState('')

  const dataJadwal = Array.isArray(jadwal) ? jadwal : []
  const daftarTanggal = Array.isArray(tanggalTerpilih)
    ? [...new Set(tanggalTerpilih)].sort()
    : []

  const tanggalKey = daftarTanggal.join('|')

  useEffect(() => {
    if (!isOpen) return

    if (sesiEdit) {
      setForm({
        tanggal: sesiEdit.tanggal || '',
        jamMulai: sesiEdit.jamMulai || '07:00',
        jamSelesai: sesiEdit.jamSelesai || '08:00',
        kuota: sesiEdit.kuota ?? 5,
        catatan: sesiEdit.catatan || '',
        status: sesiEdit.status || 'Aktif',
      })

      setKelompok([])
    } else {
      setForm({
        ...formAwal,
        tanggal: tanggalAktif || daftarTanggal[0] || '',
      })

      setKelompok([])
    }

    setError('')
    // tanggalKey digunakan agar perubahan daftar tanggal terpilih terdeteksi.
  }, [isOpen, sesiEdit, tanggalAktif, tanggalKey])

  if (!isOpen) return null

  const fieldClass =
    'mt-2 w-full rounded-xl border border-white/10 bg-[#171717] px-4 py-3 text-sm text-white outline-none transition focus:border-[#F01E2C]'

  const handleFormChange = (e) => {
    const { name, value } = e.target

    setForm((sebelumnya) => ({
      ...sebelumnya,
      [name]: value,
    }))

    setError('')
  }

  const tambahKelompok = () => {
    setKelompok((sebelumnya) => [
      ...sebelumnya,
      buatKelompok(),
    ])

    setError('')
  }

  const hapusKelompok = (id) => {
    setKelompok((sebelumnya) =>
      sebelumnya.filter((item) => item.id !== id)
    )

    setError('')
  }

  const ubahKelompok = (id, properti, nilai) => {
    setKelompok((sebelumnya) =>
      sebelumnya.map((item) =>
        item.id === id
          ? { ...item, [properti]: nilai }
          : item
      )
    )

    setError('')
  }

  // Mengecek apakah tanggal sudah dipakai kelompok lain.
  const tanggalSudahMasukKelompok = (tanggal, idKelompok) => {
    return kelompok.some(
      (item) =>
        item.id !== idKelompok &&
        item.tanggal.includes(tanggal)
    )
  }

  // Memasukkan atau mengeluarkan tanggal dari kelompok.
  const toggleTanggalKelompok = (idKelompok, tanggal) => {
    if (tanggalSudahMasukKelompok(tanggal, idKelompok)) {
      return
    }

    setKelompok((sebelumnya) =>
      sebelumnya.map((item) => {
        if (item.id !== idKelompok) return item

        const sudahDipilih = item.tanggal.includes(tanggal)

        return {
          ...item,
          tanggal: sudahDipilih
            ? item.tanggal.filter((tgl) => tgl !== tanggal)
            : [...item.tanggal, tanggal].sort(),
        }
      })
    )

    setError('')
  }

  // Semua tanggal yang sudah dimasukkan ke kelompok.
  const tanggalDalamKelompok = [
    ...new Set(kelompok.flatMap((item) => item.tanggal)),
  ]

  // Tanggal yang tidak masuk kelompok memakai jam normal.
  const tanggalNormal = daftarTanggal.filter(
    (tanggal) => !tanggalDalamKelompok.includes(tanggal)
  )

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')

    // ==========================================
    // MODE EDIT: memperbarui satu sesi.
    // ==========================================
    if (sesiEdit) {
      if (!form.jamMulai || !form.jamSelesai) {
        setError('Jam mulai dan jam selesai wajib diisi.')
        return
      }

      if (
        waktuKeMenit(form.jamSelesai) <=
        waktuKeMenit(form.jamMulai)
      ) {
        setError('Jam selesai harus lebih besar dari jam mulai.')
        return
      }

      const kuota = Number(form.kuota)
      const jumlahBooking = Number(sesiEdit.jumlahBooking || 0)

      if (!Number.isInteger(kuota) || kuota < 1) {
        setError('Kuota minimal 1 orang.')
        return
      }

      if (kuota < jumlahBooking) {
        setError(
          `Kuota tidak boleh kurang dari ${jumlahBooking} booking yang sudah ada.`
        )
        return
      }

      if (form.status === 'Aktif') {
        const bentrok = dataJadwal.some((item) => {
          if (item.id === sesiEdit.id) return false
          if (item.tanggal !== sesiEdit.tanggal) return false
          if (item.status !== 'Aktif') return false

          return waktuBertabrakan(
            form.jamMulai,
            form.jamSelesai,
            item.jamMulai,
            item.jamSelesai
          )
        })

        if (bentrok) {
          setError(
            'Jam sesi bertabrakan dengan sesi aktif lain pada tanggal ini.'
          )
          return
        }
      }

      onSimpan?.({
        ...form,
        kuota,
      })

      return
    }

    // ==========================================
    // MODE TAMBAH: beberapa tanggal dan kelompok.
    // ==========================================
    if (daftarTanggal.length === 0) {
      setError('Pilih minimal satu tanggal pada kalender.')
      return
    }

    // Periksa setiap kelompok.
    for (let index = 0; index < kelompok.length; index += 1) {
      const item = kelompok[index]

      if (item.tanggal.length === 0) {
        setError(
          `Kelompok ${index + 1} belum memiliki tanggal. Pilih tanggal atau hapus kelompok tersebut.`
        )
        return
      }

      if (!item.jamMulai || !item.jamSelesai) {
        setError(`Jam kelompok ${index + 1} wajib diisi.`)
        return
      }

      if (
        waktuKeMenit(item.jamSelesai) <=
        waktuKeMenit(item.jamMulai)
      ) {
        setError(
          `Jam selesai kelompok ${index + 1} harus lebih besar dari jam mulai.`
        )
        return
      }

      const kuota = Number(item.kuota)

      if (!Number.isInteger(kuota) || kuota < 1) {
        setError(`Kuota kelompok ${index + 1} minimal 1 orang.`)
        return
      }
    }

    // Bentuk data sesi dari kelompok.
    const sesiPerTanggal = []

    kelompok.forEach((item) => {
      item.tanggal.forEach((tanggal) => {
        sesiPerTanggal.push({
          tanggal,
          jamMulai: item.jamMulai,
          jamSelesai: item.jamSelesai,
          kuota: Number(item.kuota),
          catatan: item.catatan || '',
          status: item.status || 'Aktif',
        })
      })
    })

    // Tanggal yang tidak masuk kelompok memakai jam normal.
    tanggalNormal.forEach((tanggal) => {
      sesiPerTanggal.push({
        tanggal,
        ...pengaturanNormal,
      })
    })

    // Pastikan tidak ada tanggal ganda.
    const tanggalSesi = sesiPerTanggal.map(
      (item) => item.tanggal
    )

    if (new Set(tanggalSesi).size !== tanggalSesi.length) {
      setError(
        'Ada tanggal yang dimasukkan ke lebih dari satu kelompok.'
      )
      return
    }

    // Pastikan seluruh tanggal pilihan sudah memiliki pengaturan.
    const tanggalBelumDiatur = daftarTanggal.filter(
      (tanggal) => !tanggalSesi.includes(tanggal)
    )

    if (tanggalBelumDiatur.length > 0) {
      setError('Masih ada tanggal yang belum memiliki pengaturan sesi.')
      return
    }

    // Periksa bentrok dengan jadwal yang sudah tersimpan.
    for (const sesi of sesiPerTanggal) {
      if (sesi.status !== 'Aktif') continue

      const sesiLama = dataJadwal.find((item) => {
        if (item.tanggal !== sesi.tanggal) return false
        if (item.status !== 'Aktif') return false

        return waktuBertabrakan(
          sesi.jamMulai,
          sesi.jamSelesai,
          item.jamMulai,
          item.jamSelesai
        )
      })

      if (sesiLama) {
        setError(
          `Jam ${sesi.jamMulai}–${sesi.jamSelesai} bertabrakan dengan sesi ${sesiLama.jamMulai}–${sesiLama.jamSelesai} pada ${formatTanggal(sesi.tanggal)}. Periksa kelompok tanggal atau jam normal.`
        )
        return
      }
    }

    sesiPerTanggal.sort((a, b) =>
      a.tanggal.localeCompare(b.tanggal)
    )

    onSimpan?.({
      sesiPerTanggal,
    })
  }

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/75 p-4 backdrop-blur-sm"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="my-auto max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/10 bg-[#1F1F1F] shadow-2xl">
        {/* HEADER */}
        <div className="sticky top-0 z-20 flex items-center justify-between border-b border-white/5 bg-[#1F1F1F] p-5 sm:p-6">
          <div>
            <div className="flex items-center gap-2">
              <FiClock className="text-[#F01E2C]" />

              <h2 className="text-lg font-bold text-white">
                {sesiEdit ? 'Edit Sesi Jadwal' : 'Tambah Sesi Jadwal'}
              </h2>
            </div>

            <p className="mt-1 text-xs text-[#888888]">
              {sesiEdit
                ? 'Perbarui pengaturan sesi latihan.'
                : 'Kelompokkan tanggal berdasarkan jam sesi yang diinginkan.'}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup modal"
            className="rounded-lg p-2 text-gray-400 transition hover:bg-white/10 hover:text-white"
          >
            <FiX />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 p-5 sm:p-6">
          {/* DAFTAR TANGGAL */}
          {!sesiEdit && (
            <div>
              <div className="mb-3 flex items-center justify-between gap-2">
                <label className="text-sm font-semibold text-white">
                  Tanggal Terpilih
                </label>

                <span className="rounded-lg bg-red-500/10 px-2.5 py-1 text-xs font-semibold text-red-400">
                  {daftarTanggal.length} tanggal
                </span>
              </div>

              <div className="rounded-xl border border-white/10 bg-[#171717] p-3">
                <div className="mb-3 flex items-center gap-2 text-xs text-[#AAAAAA]">
                  <FiCalendar className="text-[#F01E2C]" />
                  Semua tanggal yang dipilih dari kalender:
                </div>

                <div className="flex flex-wrap gap-2">
                  {daftarTanggal.map((tanggal) => (
                    <span
                      key={tanggal}
                      className="rounded-lg border border-white/10 bg-[#242424] px-2.5 py-1.5 text-xs text-white"
                    >
                      {formatTanggal(tanggal)}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* KELOMPOK SESI */}
          {!sesiEdit && (
            <div className="space-y-4">
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <div>
                  <div className="flex items-center gap-2">
                    <FiLayers className="text-[#F01E2C]" />

                    <h3 className="text-sm font-bold text-white">
                      Kelompok Pengaturan Sesi
                    </h3>
                  </div>

                  <p className="mt-1 text-xs text-[#888888]">
                    Masukkan beberapa tanggal ke kelompok dengan jam yang sama.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={tambahKelompok}
                  className="flex items-center justify-center gap-2 rounded-xl border border-[#F01E2C]/40 bg-red-500/10 px-4 py-2.5 text-xs font-semibold text-red-400 transition hover:bg-red-500/20"
                >
                  <FiPlus />
                  Tambah Kelompok
                </button>
              </div>

              {kelompok.length === 0 && (
                <div className="rounded-xl border border-dashed border-white/15 bg-[#171717] p-5 text-center">
                  <FiLayers className="mx-auto mb-2 text-xl text-[#777777]" />

                  <p className="text-sm font-medium text-gray-300">
                    Belum ada kelompok sesi
                  </p>

                  <p className="mt-1 text-xs text-[#888888]">
                    Jika tidak membuat kelompok, semua tanggal akan memakai jam normal.
                  </p>
                </div>
              )}

              {kelompok.map((item, index) => (
                <div
                  key={item.id}
                  className="space-y-4 rounded-xl border border-white/10 bg-[#171717] p-4"
                >
                  {/* JUDUL KELOMPOK */}
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <h4 className="text-sm font-bold text-white">
                        Kelompok {index + 1}
                      </h4>

                      <p className="mt-1 text-xs text-[#888888]">
                        {item.tanggal.length} tanggal dimasukkan
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => hapusKelompok(item.id)}
                      className="rounded-lg p-2 text-gray-400 transition hover:bg-red-500/10 hover:text-red-400"
                      aria-label={`Hapus kelompok ${index + 1}`}
                    >
                      <FiTrash2 />
                    </button>
                  </div>

                  {/* PILIH TANGGAL */}
                  <div>
                    <label className="text-xs font-semibold text-gray-300">
                      Pilih Tanggal untuk Kelompok Ini
                    </label>

                    <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {daftarTanggal.map((tanggal) => {
                        const checked = item.tanggal.includes(tanggal)
                        const sudahDipakai =
                          tanggalSudahMasukKelompok(tanggal, item.id)

                        return (
                          <label
                            key={tanggal}
                            className={`flex items-center gap-3 rounded-lg border p-3 transition ${
                              checked
                                ? 'cursor-pointer border-[#F01E2C] bg-red-500/10'
                                : sudahDipakai
                                  ? 'cursor-not-allowed border-white/5 bg-[#202020] opacity-40'
                                  : 'cursor-pointer border-white/10 bg-[#202020] hover:border-white/20'
                            }`}
                          >
                            <input
                              type="checkbox"
                              checked={checked}
                              disabled={sudahDipakai && !checked}
                              onChange={() =>
                                toggleTanggalKelompok(item.id, tanggal)
                              }
                              className="h-4 w-4 accent-[#F01E2C]"
                            />

                            <span className="text-xs text-gray-300">
                              {formatTanggal(tanggal)}
                            </span>
                          </label>
                        )
                      })}
                    </div>
                  </div>

                  {/* JAM */}
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div>
                      <label className="text-xs font-medium text-gray-300">
                        Jam Mulai
                      </label>

                      <input
                        type="time"
                        value={item.jamMulai}
                        onChange={(e) =>
                          ubahKelompok(
                            item.id,
                            'jamMulai',
                            e.target.value
                          )
                        }
                        className={fieldClass}
                      />
                    </div>

                    <div>
                      <label className="text-xs font-medium text-gray-300">
                        Jam Selesai
                      </label>

                      <input
                        type="time"
                        value={item.jamSelesai}
                        onChange={(e) =>
                          ubahKelompok(
                            item.id,
                            'jamSelesai',
                            e.target.value
                          )
                        }
                        className={fieldClass}
                      />
                    </div>
                  </div>

                  {/* KUOTA */}
                  <div>
                    <label className="flex items-center gap-2 text-xs font-medium text-gray-300">
                      <FiUsers />
                      Kuota Peserta
                    </label>

                    <input
                      type="number"
                      min="1"
                      step="1"
                      value={item.kuota}
                      onChange={(e) =>
                        ubahKelompok(
                          item.id,
                          'kuota',
                          e.target.value
                        )
                      }
                      className={fieldClass}
                    />
                  </div>

                  {/* CATATAN */}
                  <div>
                    <label className="text-xs font-medium text-gray-300">
                      Catatan (Opsional)
                    </label>

                    <textarea
                      rows={2}
                      value={item.catatan}
                      onChange={(e) =>
                        ubahKelompok(
                          item.id,
                          'catatan',
                          e.target.value
                        )
                      }
                      placeholder="Tambahkan catatan sesi..."
                      className={`${fieldClass} resize-none`}
                    />
                  </div>

                  {/* STATUS */}
                  <div>
                    <label className="text-xs font-medium text-gray-300">
                      Status Sesi
                    </label>

                    <select
                      value={item.status}
                      onChange={(e) =>
                        ubahKelompok(
                          item.id,
                          'status',
                          e.target.value
                        )
                      }
                      className={fieldClass}
                    >
                      <option value="Aktif">Aktif</option>
                      <option value="Nonaktif">Nonaktif</option>
                    </select>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* TANGGAL NORMAL */}
          {!sesiEdit && (
            <div className="rounded-xl border border-white/10 bg-[#171717] p-4">
              <div className="mb-2 flex items-center justify-between gap-2">
                <h3 className="text-sm font-semibold text-white">
                  Tanggal dengan Jam Normal
                </h3>

                <span className="rounded-lg bg-white/5 px-2.5 py-1 text-xs text-gray-300">
                  {tanggalNormal.length} tanggal
                </span>
              </div>

              <p className="text-xs leading-relaxed text-[#999999]">
                Tanggal yang belum dimasukkan ke kelompok akan otomatis menggunakan pengaturan normal berikut.
              </p>

              <div className="mt-3 grid grid-cols-2 gap-3">
                <div className="rounded-lg bg-[#242424] p-3">
                  <p className="text-xs text-[#888888]">Jam Mulai</p>
                  <p className="mt-1 text-sm font-semibold text-white">
                    07:00
                  </p>
                </div>

                <div className="rounded-lg bg-[#242424] p-3">
                  <p className="text-xs text-[#888888]">Jam Selesai</p>
                  <p className="mt-1 text-sm font-semibold text-white">
                    08:00
                  </p>
                </div>
              </div>

              {tanggalNormal.length > 0 ? (
                <div className="mt-3 flex flex-wrap gap-2">
                  {tanggalNormal.map((tanggal) => (
                    <span
                      key={tanggal}
                      className="rounded-lg bg-white/5 px-2.5 py-1.5 text-xs text-gray-300"
                    >
                      {formatTanggal(tanggal)}
                    </span>
                  ))}
                </div>
              ) : (
                <p className="mt-3 text-xs text-green-400">
                  Semua tanggal sudah dimasukkan ke kelompok.
                </p>
              )}
            </div>
          )}

          {/* FORM EDIT */}
          {sesiEdit && (
            <>
              <div>
                <label className="text-sm font-medium text-gray-300">
                  Tanggal Sesi
                </label>

                <input
                  type="date"
                  value={form.tanggal}
                  readOnly
                  className={`${fieldClass} cursor-not-allowed opacity-70`}
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-sm font-medium text-gray-300">
                    Jam Mulai
                  </label>

                  <input
                    type="time"
                    name="jamMulai"
                    value={form.jamMulai}
                    onChange={handleFormChange}
                    className={fieldClass}
                    required
                  />
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-300">
                    Jam Selesai
                  </label>

                  <input
                    type="time"
                    name="jamSelesai"
                    value={form.jamSelesai}
                    onChange={handleFormChange}
                    className={fieldClass}
                    required
                  />
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-gray-300">
                  Kuota Peserta
                </label>

                <input
                  type="number"
                  name="kuota"
                  min="1"
                  step="1"
                  value={form.kuota}
                  onChange={handleFormChange}
                  className={fieldClass}
                  required
                />

                {Number(sesiEdit.jumlahBooking || 0) > 0 && (
                  <p className="mt-2 text-xs text-yellow-400">
                    Sudah terdapat {sesiEdit.jumlahBooking} booking pada sesi ini.
                  </p>
                )}
              </div>

              <div>
                <label className="text-sm font-medium text-gray-300">
                  Catatan (Opsional)
                </label>

                <textarea
                  name="catatan"
                  value={form.catatan}
                  onChange={handleFormChange}
                  rows={3}
                  placeholder="Tambahkan catatan sesi..."
                  className={`${fieldClass} resize-none`}
                />
              </div>

              <div>
                <label className="text-sm font-medium text-gray-300">
                  Status Sesi
                </label>

                <select
                  name="status"
                  value={form.status}
                  onChange={handleFormChange}
                  className={fieldClass}
                >
                  <option value="Aktif">Aktif</option>
                  <option value="Nonaktif">Nonaktif</option>
                </select>
              </div>
            </>
          )}

          {/* ERROR */}
          {error && (
            <div className="rounded-xl border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-400">
              {error}
            </div>
          )}

          {/* TOMBOL */}
          <div className="flex flex-col-reverse gap-3 border-t border-white/5 pt-5 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-white/10 px-5 py-3 text-sm font-semibold text-gray-300 transition hover:bg-white/5"
            >
              Batal
            </button>

            <button
              type="submit"
              disabled={!sesiEdit && daftarTanggal.length === 0}
              className="rounded-xl bg-[#F01E2C] px-5 py-3 text-sm font-semibold text-white transition hover:bg-red-600 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40"
            >
              {sesiEdit ? 'Simpan Perubahan' : 'Simpan Semua Sesi'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default ModalSesi
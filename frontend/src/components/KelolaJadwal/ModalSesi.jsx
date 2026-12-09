
import { useEffect, useState } from 'react'
import { FiX, FiClock } from 'react-icons/fi'

const formAwal = {
  tanggal: '',
  jamMulai: '07:00',
  jamSelesai: '08:00',
  kuota: 5,
  catatan: '',
  status: 'Aktif',
}

function tanggalHariIni() {
  const sekarang = new Date()

  const tahun = sekarang.getFullYear()
  const bulan = String(sekarang.getMonth() + 1).padStart(2, '0')
  const hari = String(sekarang.getDate()).padStart(2, '0')

  return `${tahun}-${bulan}-${hari}`
}

function ModalSesi({
  isOpen,
  onClose,
  onSimpan,
  sesiEdit,
  jadwal = [],
}) {
  const [form, setForm] = useState(formAwal)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!isOpen) return

    if (sesiEdit) {
      setForm({
        tanggal: sesiEdit.tanggal || '',
        jamMulai: sesiEdit.jamMulai || '07:00',
        jamSelesai: sesiEdit.jamSelesai || '08:00',
        kuota: sesiEdit.kuota || 5,
        catatan: sesiEdit.catatan || '',
        status: sesiEdit.status || 'Aktif',
      })
    } else {
      setForm({
        ...formAwal,
        tanggal: tanggalHariIni(),
      })
    }

    setError('')
  }, [isOpen, sesiEdit])

  if (!isOpen) return null

  const handleChange = (e) => {
    const { name, value } = e.target

    setForm((sebelumnya) => ({
      ...sebelumnya,
      [name]: value,
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')

    if (!form.tanggal || !form.jamMulai || !form.jamSelesai) {
      setError('Tanggal dan jam sesi wajib diisi.')
      return
    }

    if (form.jamSelesai <= form.jamMulai) {
      setError('Jam selesai harus lebih besar dari jam mulai.')
      return
    }

    const kuota = Number(form.kuota)
    const jumlahBooking = Number(sesiEdit?.jumlahBooking || 0)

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

    const dataJadwal = Array.isArray(jadwal) ? jadwal : []

    if (form.status === 'Aktif') {
      const bentrok = dataJadwal.some((item) => {
        if (item.id === sesiEdit?.id) return false
        if (item.tanggal !== form.tanggal) return false
        if (item.status !== 'Aktif') return false

        return (
          form.jamMulai < item.jamSelesai &&
          form.jamSelesai > item.jamMulai
        )
      })

      if (bentrok) {
        setError('Jam sesi bertabrakan dengan sesi aktif lainnya.')
        return
      }
    }

    onSimpan?.({
      ...form,
      kuota,
    })
  }

  const fieldClass =
    'mt-2 w-full rounded-xl border border-white/10 bg-[#171717] px-4 py-3 text-sm text-white outline-none transition focus:border-[#F01E2C]'

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/75 p-4 backdrop-blur-sm"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="my-auto max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-white/10 bg-[#1F1F1F] shadow-2xl">
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-white/5 bg-[#1F1F1F] p-5 sm:p-6">
          <div>
            <div className="flex items-center gap-2">
              <FiClock className="text-[#F01E2C]" />

              <h2 className="text-lg font-bold text-white">
                {sesiEdit ? 'Edit Sesi Jadwal' : 'Tambah Sesi Jadwal'}
              </h2>
            </div>

            <p className="mt-1 text-xs text-[#888888]">
              Atur waktu dan kapasitas sesi latihan.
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
          <div>
            <label className="text-sm font-medium text-gray-300">
              Tanggal Sesi
            </label>

            <input
              type="date"
              name="tanggal"
              value={form.tanggal}
              onChange={handleChange}
              className={fieldClass}
              required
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
                onChange={handleChange}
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
                onChange={handleChange}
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
              value={form.kuota}
              onChange={handleChange}
              className={fieldClass}
              required
            />

            {Number(sesiEdit?.jumlahBooking || 0) > 0 && (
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
              onChange={handleChange}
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
              onChange={handleChange}
              className={fieldClass}
            >
              <option value="Aktif">Aktif</option>
              <option value="Nonaktif">Nonaktif</option>
            </select>
          </div>

          {error && (
            <div className="rounded-xl border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-400">
              {error}
            </div>
          )}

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
              className="rounded-xl bg-[#F01E2C] px-5 py-3 text-sm font-semibold text-white transition hover:bg-red-600 active:scale-95"
            >
              {sesiEdit ? 'Simpan Perubahan' : 'Tambah Sesi'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default ModalSesi

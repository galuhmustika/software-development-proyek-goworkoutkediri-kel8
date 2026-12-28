import { useState } from 'react'
import {
  FiX,
  FiDollarSign,
  FiAlertCircle,
  FiFileText,
} from 'react-icons/fi'

function formatRupiah(nilai) {
  return Number(nilai || 0).toLocaleString('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  })
}

function ModalInputCash({ transaksi, onClose, onSimpan }) {
  const [nominal, setNominal] = useState('')
  const [keterangan, setKeterangan] = useState('')
  const [error, setError] = useState('')

  if (!transaksi) return null

  const angka = Number(nominal)
  const sisa = Number(transaksi.sisaTagihan || 0)

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!nominal.trim() || !Number.isFinite(angka) || angka <= 0) {
      setError('Masukkan nominal pembayaran yang valid.')
      return
    }

    if (angka > sisa) {
      setError('Nominal pembayaran tidak boleh melebihi sisa tagihan.')
      return
    }

    if (typeof onSimpan !== 'function') {
      setError('Fungsi penyimpanan tidak tersedia.')
      return
    }

    const dataPembayaran = {
      nominal: angka,
      keterangan: keterangan.trim(),
    }

    onSimpan(dataPembayaran)
  }

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/75 p-3 backdrop-blur-sm sm:p-5"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="my-auto w-full max-w-md animate-[fadeUp_0.3s_ease-out_both] rounded-2xl border border-[#383838] bg-[#171717] shadow-2xl">

        {/* HEADER */}
        <div className="flex items-center justify-between border-b border-[#292929] p-4 sm:p-5">
          <div>
            <h3 className="text-sm font-semibold text-white sm:text-base">
              Input Pembayaran Cash
            </h3>
            <p className="mt-1 text-[10px] text-[#888888] sm:text-xs">
              Catat uang yang diterima dari pelanggan.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="gwo-button rounded-lg p-2 text-[#999999] transition-all hover:bg-[#292929] hover:text-white"
            aria-label="Tutup modal"
          >
            <FiX size={19} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 p-4 sm:p-5">

          {/* INFORMASI BOOKING */}
          <div className="rounded-xl border border-[#292929] bg-[#111111] p-4">
            <p className="text-[10px] text-[#777777]">
              ID Booking
            </p>
            <p className="mt-1 text-xs font-semibold text-fit-red">
              {transaksi.idBooking || transaksi.id || '-'}
            </p>

            <div className="mt-3">
              <p className="text-xs text-[#888888]">Pelanggan</p>
              <p className="mt-1 text-sm font-semibold text-white">
                {transaksi.nama || transaksi.namaPelanggan || '-'}
              </p>
            </div>

            <div className="mt-3 grid grid-cols-2 gap-3 border-t border-[#292929] pt-3">
              <div>
                <p className="text-[10px] text-[#777777]">Total tagihan</p>
                <p className="mt-1 text-xs font-semibold text-white">
                  {formatRupiah(transaksi.totalTagihan)}
                </p>
              </div>

              <div>
                <p className="text-[10px] text-[#777777]">Sisa tagihan</p>
                <p className="mt-1 text-xs font-semibold text-amber-400">
                  {formatRupiah(sisa)}
                </p>
              </div>
            </div>
          </div>

          {/* NOMINAL */}
          <div>
            <label className="mb-2 block text-xs font-medium text-[#B8B8B8]">
              Nominal uang diterima
            </label>

            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs text-[#888888]">
                Rp
              </span>

              <input
                type="number"
                min="1"
                max={sisa}
                step="1"
                value={nominal}
                onChange={(e) => {
                  setNominal(e.target.value)
                  setError('')
                }}
                placeholder="Masukkan nominal"
                className="w-full rounded-xl border border-[#383838] bg-[#0D0D0D] py-3 pl-10 pr-3 text-sm text-white outline-none transition-colors placeholder:text-[#666666] focus:border-[#F01E2C]"
                autoFocus
              />
            </div>

            <p className="mt-1.5 text-[10px] text-[#666666]">
              Maksimal pembayaran {formatRupiah(sisa)}.
            </p>
          </div>

          {/* KETERANGAN */}
          <div>
            <label className="mb-2 flex items-center gap-2 text-xs font-medium text-[#B8B8B8]">
              <FiFileText size={14} className="text-fit-red" />
              Keterangan Pembayaran
              <span className="text-[#777777]">(opsional)</span>
            </label>

            <textarea
              name="keterangan"
              rows={3}
              maxLength={250}
              value={keterangan}
              onChange={(e) => {
                setKeterangan(e.target.value)
                setError('')
              }}
              placeholder="Contoh: Pembayaran cicilan kedua"
              className="w-full resize-none rounded-xl border border-[#383838] bg-[#0D0D0D] p-3 text-xs leading-relaxed text-white outline-none transition-colors placeholder:text-[#666666] focus:border-[#F01E2C]"
            />

            <p className="mt-1.5 text-right text-[10px] text-[#666666]">
              {keterangan.length}/250 karakter
            </p>
          </div>

          {/* ERROR */}
          {error && (
            <div className="flex items-start gap-2 rounded-xl border border-red-500/20 bg-red-500/10 p-3 text-xs text-red-400">
              <FiAlertCircle size={16} className="mt-0.5 shrink-0" />
              {error}
            </div>
          )}

          {/* SIMPAN */}
          <button
            type="submit"
            className="gwo-button flex w-full items-center justify-center gap-2 rounded-xl bg-fit-red py-3 text-xs font-semibold text-white transition-all hover:bg-red-600 active:scale-[0.98]"
          >
            <FiDollarSign size={16} />
            Simpan Pembayaran
          </button>
        </form>
      </div>
    </div>
  )
}

export default ModalInputCash

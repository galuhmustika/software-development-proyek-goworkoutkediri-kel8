
import { useEffect, useRef, useState } from 'react'
import {
  FiCreditCard,
  FiSave,
  FiCheckCircle,
} from 'react-icons/fi'

function FormPembayaran({ data, onChange }) {
  const [berhasil, setBerhasil] = useState(false)
  const timerRef = useRef(null)

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [])

  const handleSimpan = (e) => {
    e.preventDefault()

    setBerhasil(true)

    if (timerRef.current) clearTimeout(timerRef.current)

    timerRef.current = setTimeout(() => {
      setBerhasil(false)
    }, 1500)
  }

  return (
    <form
      onSubmit={handleSimpan}
      className="gwo-card space-y-5 rounded-2xl border border-[#292929] bg-[#171717] p-5 sm:p-6"
    >
      {/* HEADER */}
      <div className="flex items-start gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F01E2C]/10 text-[#F01E2C]">
          <FiCreditCard size={21} />
        </div>

        <div>
          <h2 className="text-base font-semibold text-white sm:text-lg">
            Metode Pembayaran
          </h2>

          <p className="mt-1 text-xs leading-relaxed text-[#888888] sm:text-sm">
            Atur informasi pembayaran yang tersedia untuk pelanggan.
          </p>
        </div>
      </div>

      {/* NAMA BANK */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <label
            htmlFor="namaBank"
            className="text-sm font-medium text-[#F5F5F5]"
          >
            Nama Bank
          </label>

          <input
            id="namaBank"
            type="text"
            value={data.namaBank}
            onChange={(e) => onChange('namaBank', e.target.value)}
            placeholder="Contoh: BRI"
            className="w-full rounded-xl border border-[#303030] bg-[#101010] px-4 py-3 text-sm text-white outline-none transition-all duration-300 placeholder:text-[#666666] focus:border-[#F01E2C] focus:ring-1 focus:ring-[#F01E2C]/30"
          />
        </div>

        <div className="space-y-2">
          <label
            htmlFor="nomorRekening"
            className="text-sm font-medium text-[#F5F5F5]"
          >
            Nomor Rekening
          </label>

          <input
            id="nomorRekening"
            type="text"
            inputMode="numeric"
            value={data.nomorRekening}
            onChange={(e) => onChange('nomorRekening', e.target.value)}
            placeholder="Masukkan nomor rekening"
            className="w-full rounded-xl border border-[#303030] bg-[#101010] px-4 py-3 text-sm text-white outline-none transition-all duration-300 placeholder:text-[#666666] focus:border-[#F01E2C] focus:ring-1 focus:ring-[#F01E2C]/30"
          />
        </div>
      </div>

      {/* PEMILIK REKENING */}
      <div className="space-y-2">
        <label
          htmlFor="namaPemilikRekening"
          className="text-sm font-medium text-[#F5F5F5]"
        >
          Nama Pemilik Rekening
        </label>

        <input
          id="namaPemilikRekening"
          type="text"
          value={data.namaPemilikRekening}
          onChange={(e) =>
            onChange('namaPemilikRekening', e.target.value)
          }
          placeholder="Masukkan nama pemilik rekening"
          className="w-full rounded-xl border border-[#303030] bg-[#101010] px-4 py-3 text-sm text-white outline-none transition-all duration-300 placeholder:text-[#666666] focus:border-[#F01E2C] focus:ring-1 focus:ring-[#F01E2C]/30"
        />
      </div>

      {/* METODE PEMBAYARAN */}
      <div className="space-y-2">
        <label
          htmlFor="metodePembayaran"
          className="text-sm font-medium text-[#F5F5F5]"
        >
          Keterangan Metode Pembayaran
        </label>

        <textarea
          id="metodePembayaran"
          rows={4}
          value={data.metodePembayaran}
          onChange={(e) =>
            onChange('metodePembayaran', e.target.value)
          }
          placeholder="Masukkan keterangan pembayaran Cash, QRIS, dan Transfer..."
          className="w-full resize-y rounded-xl border border-[#303030] bg-[#101010] px-4 py-3 text-sm leading-relaxed text-white outline-none transition-all duration-300 placeholder:text-[#666666] focus:border-[#F01E2C] focus:ring-1 focus:ring-[#F01E2C]/30"
        />
      </div>

      {/* NOTIFIKASI */}
      <div
        className={`grid transition-all duration-300 ease-out ${
          berhasil
            ? 'grid-rows-[1fr] opacity-100'
            : 'grid-rows-[0fr] opacity-0'
        }`}
        aria-live="polite"
      >
        <div className="overflow-hidden">
          <div className="flex items-center gap-2 rounded-xl border border-green-500/30 bg-green-500/10 px-4 py-3 text-sm text-green-400">
            <FiCheckCircle size={17} className="shrink-0" />
            <span>Informasi pembayaran berhasil disimpan.</span>
          </div>
        </div>
      </div>

      {/* SIMPAN */}
      <div className="flex justify-end">
        <button
          type="submit"
          className="gwo-button inline-flex items-center justify-center gap-2 rounded-xl bg-[#F01E2C] px-5 py-3 text-sm font-semibold text-white hover:bg-red-700 active:scale-[0.97]"
        >
          <FiSave size={16} />
          Simpan Perubahan
        </button>
      </div>
    </form>
  )
}

export default FormPembayaran

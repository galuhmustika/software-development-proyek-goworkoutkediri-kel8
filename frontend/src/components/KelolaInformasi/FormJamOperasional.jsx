
import { useEffect, useRef, useState } from 'react'
import {
  FiClock,
  FiSave,
  FiCheckCircle,
} from 'react-icons/fi'

function FormJamOperasional({ data, onChange }) {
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

  const daftarJam = (data.jamLayanan || '')
    .split('\n')
    .map((jam) => jam.trim())
    .filter(Boolean)

  return (
    <form
      onSubmit={handleSimpan}
      className="gwo-card space-y-5 rounded-2xl border border-[#292929] bg-[#171717] p-5 sm:p-6"
    >
      {/* HEADER */}
      <div className="flex items-start gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F01E2C]/10 text-[#F01E2C]">
          <FiClock size={21} />
        </div>

        <div>
          <h2 className="text-base font-semibold text-white sm:text-lg">
            Jam Operasional
          </h2>

          <p className="mt-1 text-xs leading-relaxed text-[#888888] sm:text-sm">
            Atur pilihan jam layanan yang tersedia untuk pelanggan.
          </p>
        </div>
      </div>

      {/* INPUT JAM */}
      <div className="space-y-2">
        <label
          htmlFor="jamLayanan"
          className="text-sm font-medium text-[#F5F5F5]"
        >
          Daftar Jam Layanan
        </label>

        <textarea
          id="jamLayanan"
          rows={6}
          value={data.jamLayanan}
          onChange={(e) => onChange('jamLayanan', e.target.value)}
          placeholder={'Contoh:\n07.00\n08.00\n09.00'}
          className="w-full resize-y rounded-xl border border-[#303030] bg-[#101010] px-4 py-3 text-sm leading-relaxed text-white outline-none transition-all duration-300 placeholder:text-[#666666] focus:border-[#F01E2C] focus:ring-1 focus:ring-[#F01E2C]/30"
        />

        <p className="text-xs text-[#777777]">
          Masukkan satu jam layanan pada setiap baris.
        </p>
      </div>

      {/* PREVIEW JAM */}
      <div className="space-y-3">
        <p className="text-sm font-medium text-white">
          Pratinjau Jam Layanan
        </p>

        {daftarJam.length > 0 ? (
          <div className="flex flex-wrap gap-2">
            {daftarJam.map((jam, index) => (
              <span
                key={`${jam}-${index}`}
                className="rounded-lg border border-[#303030] bg-[#101010] px-3 py-2 text-xs text-[#B8B8B8] transition-colors duration-300 hover:border-[#F01E2C]/50 hover:text-white"
              >
                {jam}
              </span>
            ))}
          </div>
        ) : (
          <p className="text-xs text-[#777777]">
            Belum ada jam layanan yang ditambahkan.
          </p>
        )}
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
            <span>Jam operasional berhasil disimpan.</span>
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

export default FormJamOperasional

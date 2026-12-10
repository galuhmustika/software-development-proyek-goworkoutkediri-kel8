
import { useEffect, useRef, useState } from 'react'
import {
  FiMap,
  FiMapPin,
  FiExternalLink,
  FiSave,
  FiCheckCircle,
} from 'react-icons/fi'

function FormLokasiKantor({ data, onChange }) {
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
          <FiMap size={21} />
        </div>

        <div>
          <h2 className="text-base font-semibold text-white sm:text-lg">
            Lokasi Kantor
          </h2>

          <p className="mt-1 text-xs leading-relaxed text-[#888888] sm:text-sm">
            Atur alamat dan tautan Google Maps lokasi kantor.
          </p>
        </div>
      </div>

      {/* ALAMAT */}
      <div className="space-y-2">
        <label
          htmlFor="alamatKantor"
          className="flex items-center gap-2 text-sm font-medium text-[#F5F5F5]"
        >
          <FiMapPin className="text-[#F01E2C]" />
          Alamat Kantor
        </label>

        <textarea
          id="alamatKantor"
          rows={3}
          value={data.alamatKantor}
          onChange={(e) => onChange('alamatKantor', e.target.value)}
          placeholder="Masukkan alamat kantor..."
          className="w-full resize-y rounded-xl border border-[#303030] bg-[#101010] px-4 py-3 text-sm leading-relaxed text-white outline-none transition-all duration-300 placeholder:text-[#666666] focus:border-[#F01E2C] focus:ring-1 focus:ring-[#F01E2C]/30"
        />
      </div>

      {/* LINK MAPS */}
      <div className="space-y-2">
        <label
          htmlFor="linkLokasi"
          className="flex items-center gap-2 text-sm font-medium text-[#F5F5F5]"
        >
          <FiExternalLink className="text-[#F01E2C]" />
          Link Google Maps
        </label>

        <input
          id="linkLokasi"
          type="url"
          value={data.linkLokasi}
          onChange={(e) => onChange('linkLokasi', e.target.value)}
          placeholder="https://maps.google.com/..."
          className="w-full rounded-xl border border-[#303030] bg-[#101010] px-4 py-3 text-sm text-white outline-none transition-all duration-300 placeholder:text-[#666666] focus:border-[#F01E2C] focus:ring-1 focus:ring-[#F01E2C]/30"
        />

        <p className="text-xs text-[#777777]">
          Masukkan tautan Google Maps agar pelanggan dapat melihat lokasi kantor.
        </p>
      </div>

      {/* PREVIEW LINK */}
      {data.linkLokasi && (
        <a
          href={data.linkLokasi}
          target="_blank"
          rel="noopener noreferrer"
          className="gwo-link inline-flex items-center gap-2 text-sm text-[#F01E2C] hover:text-red-400"
        >
          Lihat lokasi di Google Maps
          <FiExternalLink size={14} />
        </a>
      )}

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
            <span>Lokasi kantor berhasil disimpan.</span>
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

export default FormLokasiKantor

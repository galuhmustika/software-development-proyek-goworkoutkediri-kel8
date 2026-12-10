
import { useState } from 'react'
import {
  FiImage,
  FiEdit2,
  FiTrash2,
  FiCalendar,
  FiX,
  FiZoomIn,
} from 'react-icons/fi'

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

function DaftarGaleri({
  galeri,
  onEdit,
  onHapus,
}) {
  const [fotoPreview, setFotoPreview] = useState(null)

  if (galeri.length === 0) {
    return (
      <div className="animate-[fadeUp_0.6s_ease-out_both] flex min-h-[300px] flex-col items-center justify-center rounded-2xl border border-dashed border-[#333333] bg-[#171717]/60 px-5 text-center">
        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#F01E2C]/10 text-[#F01E2C]">
          <FiImage size={30} />
        </div>

        <h3 className="text-base font-semibold text-white">
          Foto belum tersedia
        </h3>

        <p className="mt-2 max-w-sm text-xs leading-relaxed text-[#888888]">
          Belum ada foto yang ditambahkan atau tidak ada
          foto yang sesuai dengan pencarian.
        </p>
      </div>
    )
  }

  return (
    <>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {galeri.map((item, index) => (
          <div
            key={item.id}
            className="animate-[fadeUp_0.6s_ease-out_both]"
            style={{
              animationDelay: `${index * 100}ms`,
            }}
          >
            <div className="gwo-card group overflow-hidden rounded-2xl border border-[#292929] bg-[#171717] transition-all duration-300 hover:border-[#F01E2C]/50 hover:bg-[#1F1718] hover:shadow-lg hover:shadow-[#F01E2C]/5">

              {/* FOTO */}
              <div
                className="relative aspect-[16/10] cursor-zoom-in overflow-hidden bg-[#222222]"
                onClick={() => item.foto && setFotoPreview(item)}
                role={item.foto ? 'button' : undefined}
                tabIndex={item.foto ? 0 : undefined}
                onKeyDown={(e) => {
                  if (
                    item.foto &&
                    (e.key === 'Enter' || e.key === ' ')
                  ) {
                    e.preventDefault()
                    setFotoPreview(item)
                  }
                }}
                aria-label={`Lihat foto ${item.judul}`}
              >
                {item.foto ? (
                  <>
                    <img
                      src={item.foto}
                      alt={item.judul}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />

                    {/* EFEK PREVIEW */}
                    <div className="absolute inset-0 flex items-center justify-center bg-black/0 opacity-0 transition-all duration-300 group-hover:bg-black/35 group-hover:opacity-100">
                      <div className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-black/50 text-white backdrop-blur-sm transition-transform duration-300 group-hover:scale-100 scale-75">
                        <FiZoomIn size={21} />
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-[#666666]">
                    <FiImage size={42} />
                  </div>
                )}

                {/* LABEL TANGGAL */}
                <div className="absolute bottom-3 left-3 flex items-center gap-1.5 rounded-lg border border-white/10 bg-black/70 px-2.5 py-1.5 text-[10px] text-white backdrop-blur-sm pointer-events-none">
                  <FiCalendar size={12} />
                  {formatTanggal(item.tanggal)}
                </div>
              </div>

              {/* INFORMASI FOTO */}
              <div className="p-4">
                <h3 className="line-clamp-1 text-sm font-bold text-white transition-colors group-hover:text-[#F01E2C]">
                  {item.judul}
                </h3>

                <p className="mt-2 min-h-[42px] line-clamp-2 text-xs leading-relaxed text-[#999999]">
                  {item.caption}
                </p>

                {/* TOMBOL AKSI */}
                <div className="mt-4 flex items-center justify-between border-t border-[#292929] pt-3">

                  <button
                    type="button"
                    onClick={() => onEdit(item)}
                    className="gwo-button flex items-center gap-2 rounded-lg border border-[#333333] bg-[#222222] px-3 py-2 text-[11px] font-medium text-[#B8B8B8] transition-all hover:border-[#F01E2C]/50 hover:bg-[#F01E2C]/10 hover:text-white"
                  >
                    <FiEdit2 size={14} />
                    Edit
                  </button>

                  <button
                    type="button"
                    onClick={() => onHapus(item)}
                    aria-label={`Hapus ${item.judul}`}
                    className="gwo-button flex h-9 w-9 items-center justify-center rounded-lg border border-transparent text-[#888888] transition-all hover:border-red-500/30 hover:bg-red-500/10 hover:text-red-400"
                  >
                    <FiTrash2 size={17} />
                  </button>

                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* MODAL PREVIEW FOTO */}
      {fotoPreview && (
        <div
          className="fixed inset-0 z-[120] flex items-center justify-center bg-black/90 p-4 backdrop-blur-md animate-[fadeUp_0.25s_ease-out_both]"
          onClick={() => setFotoPreview(null)}
        >
          <div
            className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-[#333333] bg-[#171717] shadow-2xl animate-[fadeUp_0.3s_ease-out_both]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* HEADER PREVIEW */}
            <div className="flex shrink-0 items-center justify-between gap-3 border-b border-[#292929] px-4 py-3 sm:px-5">
              <div className="min-w-0">
                <h3 className="truncate text-sm font-bold text-white sm:text-base">
                  {fotoPreview.judul}
                </h3>

                <p className="mt-1 flex items-center gap-1.5 text-[10px] text-[#888888]">
                  <FiCalendar size={12} />
                  {formatTanggal(fotoPreview.tanggal)}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setFotoPreview(null)}
                aria-label="Tutup preview foto"
                className="gwo-button flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[#999999] transition-all hover:bg-[#292929] hover:text-white"
              >
                <FiX size={20} />
              </button>
            </div>

            {/* GAMBAR BESAR */}
            <div className="flex min-h-0 flex-1 items-center justify-center overflow-auto bg-black/50 p-2 sm:p-5">
              <img
                src={fotoPreview.foto}
                alt={fotoPreview.judul}
                className="max-h-[65vh] max-w-full rounded-lg object-contain"
              />
            </div>

            {/* CAPTION */}
            <div className="shrink-0 border-t border-[#292929] px-4 py-4 sm:px-5">
              <p className="text-xs leading-relaxed text-[#B8B8B8]">
                {fotoPreview.caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default DaftarGaleri

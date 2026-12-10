
import { useState } from 'react'
import {
  FiX,
  FiUploadCloud,
  FiImage,
  FiTrash2,
} from 'react-icons/fi'

function ModalGaleri({
  mode = 'tambah',
  data = null,
  onClose,
  onSimpan,
}) {
  const [judul, setJudul] = useState(data?.judul || '')
  const [caption, setCaption] = useState(data?.caption || '')
  const [foto, setFoto] = useState(data?.foto || '')
  const [fileFoto, setFileFoto] = useState(null)
  const [error, setError] = useState('')

  const handlePilihFoto = (e) => {
    const file = e.target.files?.[0]

    if (!file) return

    if (!file.type.startsWith('image/')) {
      setError('File harus berupa gambar.')
      return
    }

    if (file.size > 5 * 1024 * 1024) {
      setError('Ukuran foto maksimal 5 MB.')
      return
    }

    const preview = URL.createObjectURL(file)

    setFoto(preview)
    setFileFoto(file)
    setError('')
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!judul.trim()) {
      setError('Judul foto wajib diisi.')
      return
    }

    if (!caption.trim()) {
      setError('Caption foto wajib diisi.')
      return
    }

    if (!foto) {
      setError('Silakan pilih foto terlebih dahulu.')
      return
    }

    onSimpan({
      judul: judul.trim(),
      caption: caption.trim(),
      foto,
      file: fileFoto,
    })
  }

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/75 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="animate-[fadeUp_0.3s_ease-out_both] my-auto w-full max-w-xl overflow-hidden rounded-2xl border border-[#333333] bg-[#171717] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >

        {/* HEADER MODAL */}
        <div className="flex items-center justify-between border-b border-[#292929] px-5 py-4 sm:px-6">
          <div>
            <h2 className="text-base font-bold text-white sm:text-lg">
              {mode === 'edit' ? 'Edit Foto Galeri' : 'Tambah Foto Galeri'}
            </h2>

            <p className="mt-1 text-[11px] text-[#888888]">
              {mode === 'edit'
                ? 'Perbarui foto dan informasi galeri.'
                : 'Tambahkan foto kegiatan Go Work Out Kediri.'}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="gwo-button flex h-9 w-9 items-center justify-center rounded-lg text-[#888888] hover:bg-[#292929] hover:text-white"
          >
            <FiX size={19} />
          </button>
        </div>

        {/* FORM */}
        <form onSubmit={handleSubmit} className="space-y-5 p-5 sm:p-6">

          {/* UPLOAD FOTO */}
          <div>
            <label className="mb-2 block text-xs font-semibold text-[#DDDDDD]">
              Foto Galeri
            </label>

            <label
              htmlFor="foto-galeri"
              className="group relative flex min-h-[190px] cursor-pointer items-center justify-center overflow-hidden rounded-xl border border-dashed border-[#444444] bg-[#111111] transition-all hover:border-[#F01E2C]/70 hover:bg-[#F01E2C]/5"
            >
              {foto ? (
                <>
                  <img
                    src={foto}
                    alt="Preview foto galeri"
                    className="absolute inset-0 h-full w-full object-contain"
                  />

                  <div className="absolute inset-0 flex items-center justify-center bg-black/0 opacity-0 transition-all group-hover:bg-black/50 group-hover:opacity-100">
                    <div className="flex items-center gap-2 rounded-lg bg-black/70 px-4 py-2 text-xs text-white">
                      <FiUploadCloud size={16} />
                      Ganti Foto
                    </div>
                  </div>
                </>
              ) : (
                <div className="flex flex-col items-center px-4 py-8 text-center">
                  <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F01E2C]/10 text-[#F01E2C]">
                    <FiUploadCloud size={26} />
                  </div>

                  <p className="text-sm font-semibold text-white">
                    Klik untuk upload foto
                  </p>

                  <p className="mt-2 text-[11px] text-[#777777]">
                    PNG, JPG, atau WEBP · Maksimal 5 MB
                  </p>
                </div>
              )}

              <input
                id="foto-galeri"
                type="file"
                accept="image/*"
                onChange={handlePilihFoto}
                className="hidden"
              />
            </label>

            {foto && (
              <button
                type="button"
                onClick={() => {
                  setFoto('')
                  setFileFoto(null)
                }}
                className="gwo-link mt-2 inline-flex items-center gap-1.5 text-[11px] text-red-400 hover:text-red-300"
              >
                <FiTrash2 size={13} />
                Hapus pilihan foto
              </button>
            )}
          </div>

          {/* JUDUL */}
          <div>
            <label className="mb-2 block text-xs font-semibold text-[#DDDDDD]">
              Judul Foto
            </label>

            <input
              type="text"
              value={judul}
              onChange={(e) => setJudul(e.target.value)}
              maxLength={70}
              placeholder="Contoh: Keseruan Latihan Bersama"
              className="h-11 w-full rounded-xl border border-[#333333] bg-[#101010] px-4 text-xs text-white outline-none transition-all placeholder:text-[#666666] focus:border-[#F01E2C] focus:ring-2 focus:ring-[#F01E2C]/10 sm:text-sm"
            />

            <p className="mt-1 text-right text-[10px] text-[#666666]">
              {judul.length}/70 karakter
            </p>
          </div>

          {/* CAPTION */}
          <div>
            <label className="mb-2 block text-xs font-semibold text-[#DDDDDD]">
              Caption / Keterangan
            </label>

            <textarea
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              maxLength={250}
              rows={3}
              placeholder="Tuliskan keterangan atau cerita singkat mengenai foto..."
              className="w-full resize-none rounded-xl border border-[#333333] bg-[#101010] px-4 py-3 text-xs leading-relaxed text-white outline-none transition-all placeholder:text-[#666666] focus:border-[#F01E2C] focus:ring-2 focus:ring-[#F01E2C]/10 sm:text-sm"
            />

            <p className="mt-1 text-right text-[10px] text-[#666666]">
              {caption.length}/250 karakter
            </p>
          </div>

          {/* ERROR */}
          {error && (
            <div className="rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-xs text-red-400">
              {error}
            </div>
          )}

          {/* TOMBOL */}
          <div className="flex flex-col-reverse gap-2 border-t border-[#292929] pt-4 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={onClose}
              className="gwo-button rounded-xl border border-[#333333] bg-[#222222] px-5 py-3 text-xs font-semibold text-[#BBBBBB] hover:bg-[#2A2A2A] hover:text-white"
            >
              Batal
            </button>

            <button
              type="submit"
              className="gwo-button flex items-center justify-center gap-2 rounded-xl bg-[#F01E2C] px-5 py-3 text-xs font-semibold text-white hover:bg-red-700"
            >
              <FiImage size={15} />
              {mode === 'edit' ? 'Simpan Perubahan' : 'Upload Foto'}
            </button>
          </div>

        </form>
      </div>
    </div>
  )
}

export default ModalGaleri

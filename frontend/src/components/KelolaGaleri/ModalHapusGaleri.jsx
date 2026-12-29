
import { FiX, FiTrash2, FiAlertTriangle } from 'react-icons/fi'

function ModalHapusGaleri({
  data,
  onClose,
  onKonfirmasi,
}) {
  if (!data) return null

  return (
    <div
      className="fixed inset-0 z-[110] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="animate-[fadeUp_0.3s_ease-out_both] w-full max-w-sm rounded-2xl border border-[#333333] bg-[#171717] p-5 shadow-2xl sm:p-6"
        onClick={(e) => e.stopPropagation()}
      >

        <div className="flex items-start justify-between">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-500/10 text-red-400">
            <FiAlertTriangle size={23} />
          </div>

          <button
            type="button"
            onClick={onClose}
            className="gwo-button flex h-8 w-8 items-center justify-center rounded-lg text-[#888888] hover:bg-[#292929] hover:text-white"
          >
            <FiX size={18} />
          </button>
        </div>

        <h2 className="mt-5 text-lg font-bold text-white">
          Hapus Foto Galeri?
        </h2>

        <p className="mt-2 text-xs leading-relaxed text-[#999999]">
          Apakah kamu yakin ingin menghapus foto
          {' '}
          <span className="font-semibold text-white">
            "{data.judul}"
          </span>
          ? Foto yang dihapus tidak akan ditampilkan lagi.
        </p>

        {data.foto && (
          <div className="mt-4 overflow-hidden rounded-xl border border-[#292929]">
            <img
              src={data.foto}
              alt={data.judul}
              className="h-36 w-full object-cover"
            />
          </div>
        )}

        <div className="mt-6 flex gap-2">
          <button
            type="button"
            onClick={onClose}
            className="gwo-button flex-1 rounded-xl border border-[#333333] bg-[#222222] px-3 py-3 text-xs font-semibold text-[#BBBBBB] hover:text-white"
          >
            Batal
          </button>

          <button
            type="button"
            onClick={onKonfirmasi}
            className="gwo-button flex flex-1 items-center justify-center gap-2 rounded-xl bg-red-600 px-3 py-3 text-xs font-semibold text-white hover:bg-red-700"
          >
            <FiTrash2 size={14} />
            Hapus Foto
          </button>
        </div>

      </div>
    </div>
  )
}

export default ModalHapusGaleri

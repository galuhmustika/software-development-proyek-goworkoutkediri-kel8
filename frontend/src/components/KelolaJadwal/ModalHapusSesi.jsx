
import { FiAlertTriangle, FiX, FiTrash2 } from 'react-icons/fi'

function ModalHapusSesi({
  isOpen,
  sesi,
  onClose,
  onKonfirmasi,
}) {
  if (!isOpen || !sesi) return null

  const sudahAdaBooking = Number(sesi.jumlahBooking || 0) > 0

  return (
    <div
      className="fixed inset-0 z-[110] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="w-full max-w-md rounded-2xl border border-white/10 bg-[#1F1F1F] p-6 shadow-2xl">
        <div className="mb-5 flex items-center justify-between">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-500/10">
            <FiAlertTriangle className="text-2xl text-red-400" />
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

        <h2 className="text-xl font-bold text-white">
          Hapus Sesi Jadwal?
        </h2>

        <p className="mt-2 text-sm leading-relaxed text-[#AAAAAA]">
          Apakah kamu yakin ingin menghapus sesi berikut?
        </p>

        <div className="my-5 rounded-xl border border-white/5 bg-[#171717] p-4">
          <p className="font-semibold text-white">
            {sesi.jamMulai} - {sesi.jamSelesai}
          </p>

          <p className="mt-1 text-xs text-[#888888]">
            {new Date(`${sesi.tanggal}T00:00:00`).toLocaleDateString(
              'id-ID',
              {
                day: 'numeric',
                month: 'long',
                year: 'numeric',
              }
            )}
          </p>

          <p className="mt-2 text-xs text-[#AAAAAA]">
            Booking terdaftar: {Number(sesi.jumlahBooking || 0)}
          </p>
        </div>

        {sudahAdaBooking ? (
          <div className="mb-5 rounded-xl border border-yellow-500/20 bg-yellow-500/10 p-3 text-sm text-yellow-400">
            Sesi ini sudah memiliki booking sehingga tidak dapat dihapus.
          </div>
        ) : (
          <p className="mb-5 text-xs text-red-400">
            Data sesi yang dihapus tidak dapat dikembalikan.
          </p>
        )}

        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-white/10 px-5 py-3 text-sm font-semibold text-gray-300 transition hover:bg-white/5"
          >
            Batal
          </button>

          <button
            type="button"
            onClick={onKonfirmasi}
            disabled={sudahAdaBooking}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-red-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-red-700 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <FiTrash2 />
            Hapus Sesi
          </button>
        </div>
      </div>
    </div>
  )
}

export default ModalHapusSesi

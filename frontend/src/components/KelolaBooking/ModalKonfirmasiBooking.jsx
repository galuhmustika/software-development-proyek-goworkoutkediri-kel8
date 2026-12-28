
import { FiX, FiCheckCircle, FiAlertTriangle } from 'react-icons/fi'

function ModalKonfirmasiBooking({
  booking,
  tipe,
  onTutup,
  onProses,
}) {
  if (!booking || !tipe) return null

  const isKonfirmasi = tipe === 'konfirmasi'

  return (
    <div
      className="fixed inset-0 z-[110] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onTutup()
      }}
    >
      <div className="w-full max-w-md animate-[fadeUp_0.3s_ease-out_both] rounded-2xl border border-[#333333] bg-[#191919] p-6 shadow-2xl">
        <div className="flex items-start justify-between">
          <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${
            isKonfirmasi
              ? 'bg-emerald-500/10 text-emerald-400'
              : 'bg-red-500/10 text-red-400'
          }`}>
            {isKonfirmasi ? (
              <FiCheckCircle size={24} />
            ) : (
              <FiAlertTriangle size={24} />
            )}
          </div>

          <button
            type="button"
            onClick={onTutup}
            className="gwo-button flex h-8 w-8 items-center justify-center rounded-lg text-[#888888] hover:bg-[#303030] hover:text-white"
            aria-label="Tutup"
          >
            <FiX size={18} />
          </button>
        </div>

        <h3 className="mt-5 text-lg font-bold text-white">
          {isKonfirmasi ? 'Konfirmasi Booking?' : 'Batalkan Booking?'}
        </h3>

        <p className="mt-2 text-xs leading-relaxed text-[#999999]">
          {isKonfirmasi
            ? 'Apakah kamu yakin ingin mengonfirmasi booking pelanggan ini? Status booking akan berubah menjadi Dikonfirmasi.'
            : 'Apakah kamu yakin ingin membatalkan booking pelanggan ini? Status booking akan berubah menjadi Dibatalkan.'}
        </p>

        <div className="mt-4 rounded-xl border border-[#303030] bg-[#101010] p-4">
          <p className="text-xs font-semibold text-white">
            {booking.nama}
          </p>

          <p className="mt-1 text-[10px] text-[#777777]">
            {booking.id} · {booking.program}
          </p>

          <p className="mt-2 text-xs text-[#BBBBBB]">
            {booking.jadwal}
          </p>
        </div>

        <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={onTutup}
            className="gwo-button rounded-xl border border-[#393939] px-5 py-3 text-xs text-[#BBBBBB] hover:bg-[#292929]"
          >
            Kembali
          </button>

          <button
            type="button"
            onClick={onProses}
            className={`gwo-button rounded-xl px-5 py-3 text-xs font-semibold text-white ${
              isKonfirmasi
                ? 'bg-emerald-600 hover:bg-emerald-700'
                : 'bg-fit-red hover:bg-red-700'
            }`}
          >
            {isKonfirmasi ? 'Ya, Konfirmasi' : 'Ya, Batalkan Booking'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default ModalKonfirmasiBooking

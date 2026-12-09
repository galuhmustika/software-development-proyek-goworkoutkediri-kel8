
import {
  FiClock,
  FiUsers,
  FiEdit2,
  FiTrash2,
} from 'react-icons/fi'

function ItemSesi({ sesi, onEdit, onHapus }) {
  const kuota = Number(sesi.kuota || 0)
  const booking = Number(sesi.jumlahBooking || 0)

  const penuh = sesi.status === 'Aktif' && booking >= kuota
  const nonaktif = sesi.status !== 'Aktif'

  const status = nonaktif
    ? 'Nonaktif'
    : penuh
      ? 'Penuh'
      : 'Tersedia'

  const warnaStatus = nonaktif
    ? 'bg-gray-500/10 text-gray-400'
    : penuh
      ? 'bg-red-500/10 text-red-400'
      : 'bg-green-500/10 text-green-400'

  const persentase =
    kuota > 0
      ? Math.min((booking / kuota) * 100, 100)
      : 0

  return (
    <div className="min-w-0 rounded-xl border border-white/5 bg-[#171717] p-4 transition duration-300 hover:border-white/10 sm:p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <FiClock className="shrink-0 text-[#F01E2C]" />

            <h3 className="text-lg font-bold text-white">
              {sesi.jamMulai} - {sesi.jamSelesai}
            </h3>
          </div>

          <span
            className={`mt-3 inline-flex rounded-full px-3 py-1 text-xs font-semibold ${warnaStatus}`}
          >
            {status}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onEdit?.(sesi)}
            title="Edit sesi"
            aria-label="Edit sesi"
            className="rounded-lg border border-white/10 p-2 text-gray-300 transition hover:border-[#F01E2C]/40 hover:bg-[#F01E2C]/10 hover:text-[#F01E2C] active:scale-95"
          >
            <FiEdit2 />
          </button>

          <button
            type="button"
            onClick={() => onHapus?.(sesi)}
            title="Hapus sesi"
            aria-label="Hapus sesi"
            className="rounded-lg border border-white/10 p-2 text-gray-300 transition hover:border-red-500/40 hover:bg-red-500/10 hover:text-red-400 active:scale-95"
          >
            <FiTrash2 />
          </button>
        </div>
      </div>

      <div className="mt-5">
        <div className="mb-2 flex items-center justify-between gap-2 text-xs">
          <span className="flex items-center gap-2 text-[#AAAAAA]">
            <FiUsers />
            Penggunaan kuota
          </span>

          <span className="font-semibold text-white">
            {booking}/{kuota} orang
          </span>
        </div>

        <div className="h-2 overflow-hidden rounded-full bg-white/10">
          <div
            className={`h-full rounded-full transition-all duration-500 ${
              penuh ? 'bg-red-500' : 'bg-[#F01E2C]'
            }`}
            style={{ width: `${persentase}%` }}
          />
        </div>
      </div>

      {sesi.catatan && (
        <p className="mt-4 break-words border-t border-white/5 pt-3 text-xs text-[#888888]">
          Catatan: {sesi.catatan}
        </p>
      )}
    </div>
  )
}

export default ItemSesi


import { FiPlus, FiClock } from 'react-icons/fi'
import ItemSesi from './ItemSesi'

function DaftarSesi({
  jadwal = [],
  tanggalAktif,
  onTambah,
  onEdit,
  onHapus,
}) {
  const dataJadwal = Array.isArray(jadwal) ? jadwal : []

  const daftarSesi = dataJadwal
    .filter((item) => item.tanggal === tanggalAktif)
    .sort((a, b) =>
      String(a.jamMulai || '').localeCompare(
        String(b.jamMulai || '')
      )
    )

  const tanggalValid = tanggalAktif
    ? new Date(`${tanggalAktif}T00:00:00`)
    : null

  const tanggalTampil =
    tanggalValid && !Number.isNaN(tanggalValid.getTime())
      ? tanggalValid.toLocaleDateString('id-ID', {
          weekday: 'long',
          day: 'numeric',
          month: 'long',
          year: 'numeric',
        })
      : '-'

  return (
    <div className="min-w-0 rounded-2xl border border-white/5 bg-[#1F1F1F] p-5 sm:p-6">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-white">
            Daftar Sesi
          </h2>

          <p className="mt-1 text-xs capitalize text-[#888888]">
            {tanggalTampil}
          </p>
        </div>

        <button
          type="button"
          onClick={onTambah}
          className="inline-flex items-center gap-2 rounded-xl bg-[#F01E2C] px-4 py-3 text-sm font-semibold text-white transition hover:bg-red-600 active:scale-95"
        >
          <FiPlus />
          Tambah Sesi
        </button>
      </div>

      {daftarSesi.length > 0 ? (
        <div className="grid grid-cols-1 gap-3 xl:grid-cols-2">
          {daftarSesi.map((sesi) => (
            <ItemSesi
              key={sesi.id}
              sesi={sesi}
              onEdit={onEdit}
              onHapus={onHapus}
            />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-white/10 px-5 py-12 text-center">
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-white/5">
            <FiClock className="text-2xl text-[#888888]" />
          </div>

          <h3 className="font-semibold text-white">
            Belum Ada Sesi
          </h3>

          <p className="mt-2 max-w-xs text-sm text-[#888888]">
            Belum ada jadwal latihan pada tanggal ini.
            Tambahkan sesi baru untuk mulai menyediakan jadwal booking.
          </p>

          <button
            type="button"
            onClick={onTambah}
            className="mt-5 text-sm font-semibold text-[#F01E2C] transition hover:text-red-400"
          >
            + Tambahkan sesi sekarang
          </button>
        </div>
      )}
    </div>
  )
}

export default DaftarSesi

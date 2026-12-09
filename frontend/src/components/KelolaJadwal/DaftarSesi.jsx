import { FiPlus, FiClock, FiCalendar } from 'react-icons/fi'
import ItemSesi from './ItemSesi'

function DaftarSesi({
  jadwal = [],
  tanggalAktif,
  tanggalTerpilih = [],
  onPilihTanggal,
  onTambah,
  onEdit,
  onHapus,
}) {
  const dataJadwal = Array.isArray(jadwal) ? jadwal : []

  const pilihan = Array.isArray(tanggalTerpilih)
    ? tanggalTerpilih
    : []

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
      : 'Belum ada tanggal dipilih'

  const formatTanggal = (tanggal) =>
    new Date(`${tanggal}T00:00:00`).toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'short',
    })

  return (
    <div className="gwo-card group min-w-0 rounded-2xl border border-[#292929] bg-[#171717] p-4 sm:p-6">
      <div className="mb-5 flex flex-col gap-3 min-[400px]:flex-row min-[400px]:items-center min-[400px]:justify-between">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <FiCalendar className="shrink-0 text-[#B8B8B8]" />

            <h2 className="text-lg font-bold text-white">
              Daftar Sesi
            </h2>
          </div>

          <p className="mt-1 text-xs capitalize text-[#777777]">
            {tanggalTampil}
          </p>
        </div>

        <button
          type="button"
          onClick={onTambah}
          disabled={!tanggalAktif}
          className="gwo-button inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#F01E2C] px-4 py-3 text-sm font-semibold text-white hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-40 min-[400px]:w-auto"
        >
          <FiPlus />
          Tambah Sesi
        </button>
      </div>

      {pilihan.length > 1 && (
        <div className="mb-5 animate-[fadeUp_0.4s_ease-out_both] rounded-xl border border-[#292929] bg-[#111111] p-3">
          <p className="mb-2 text-xs text-[#777777]">
            Pilih tanggal untuk melihat sesi:
          </p>

          <div className="flex flex-wrap gap-2">
            {pilihan.map((tanggal) => (
              <button
                key={tanggal}
                type="button"
                onClick={() => onPilihTanggal?.(tanggal)}
                className={`gwo-button rounded-lg px-3 py-2 text-xs font-semibold ${
                  tanggal === tanggalAktif
                    ? 'bg-[#F01E2C] text-white'
                    : 'border border-[#303030] text-[#B8B8B8] hover:border-[#F01E2C]/40 hover:bg-[#252525] hover:text-white'
                }`}
              >
                {formatTanggal(tanggal)}
              </button>
            ))}
          </div>
        </div>
      )}

      {tanggalAktif ? (
        daftarSesi.length > 0 ? (
          <div className="grid grid-cols-1 gap-3 xl:grid-cols-2">
            {daftarSesi.map((sesi, index) => (
              <div
                key={sesi.id}
                className="animate-[fadeUp_0.4s_ease-out_both]"
                style={{ animationDelay: `${index * 70}ms` }}
              >
                <ItemSesi
                  sesi={sesi}
                  onEdit={onEdit}
                  onHapus={onHapus}
                />
              </div>
            ))}
          </div>
        ) : (
          <div className="flex animate-[fadeUp_0.4s_ease-out_both] flex-col items-center justify-center rounded-xl border border-dashed border-[#303030] px-5 py-12 text-center">
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#252525]">
              <FiClock className="text-2xl text-[#777777]" />
            </div>

            <h3 className="font-semibold text-white">
              Belum Ada Sesi
            </h3>

            <p className="mt-2 max-w-xs text-sm leading-relaxed text-[#777777]">
              Belum ada jadwal latihan pada tanggal ini. Tambahkan sesi baru untuk mulai menyediakan jadwal booking.
            </p>

            <button
              type="button"
              onClick={onTambah}
              className="gwo-button mt-5 text-sm font-semibold text-[#F01E2C] hover:text-red-400"
            >
              + Tambahkan sesi sekarang
            </button>
          </div>
        )
      ) : (
        <div className="animate-[fadeUp_0.4s_ease-out_both] rounded-xl border border-dashed border-[#303030] px-5 py-12 text-center text-sm text-[#777777]">
          Pilih tanggal pada kalender terlebih dahulu untuk melihat atau menambahkan sesi.
        </div>
      )}
    </div>
  )
}

export default DaftarSesi
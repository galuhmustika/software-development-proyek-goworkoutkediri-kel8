
import {
  FiX,
  FiDollarSign,
  FiClock,
  FiCheckCircle,
  FiFileText,
} from 'react-icons/fi'

function formatRupiah(nilai) {
  return Number(nilai || 0).toLocaleString('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  })
}

function DetailCash({
  transaksi,
  pembayaran = [],
  onClose,
  onTambah,
}) {
  if (!transaksi) return null

  const persen = transaksi.totalTagihan > 0
    ? Math.min(
        100,
        (transaksi.totalTerbayar / transaksi.totalTagihan) * 100
      )
    : 0

  const lunas = transaksi.statusPembayaran === 'Lunas'

  return (
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center overflow-y-auto bg-black/75 p-3 backdrop-blur-sm sm:p-5"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="my-auto max-h-[92vh] w-full max-w-2xl animate-[fadeUp_0.3s_ease-out_both] overflow-y-auto rounded-2xl border border-[#383838] bg-[#171717] shadow-2xl">

        {/* HEADER */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#292929] bg-[#171717] p-4 sm:p-5">
          <div>
            <h3 className="text-sm font-semibold text-white sm:text-base">
              Detail Pembayaran
            </h3>

            <p className="mt-1 text-[10px] font-medium text-fit-red sm:text-xs">
              {transaksi.idBooking || transaksi.id}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="gwo-button rounded-lg p-2 text-[#999999] transition-all hover:bg-[#292929] hover:text-white"
            aria-label="Tutup detail"
          >
            <FiX size={19} />
          </button>
        </div>

        <div className="space-y-5 p-4 sm:p-5">

          {/* IDENTITAS PELANGGAN */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs text-[#888888]">
                Nama pelanggan
              </p>

              <h4 className="mt-1 text-base font-semibold text-white">
                {transaksi.nama}
              </h4>

              <p className="mt-1 text-xs text-[#777777]">
                {transaksi.program || 'Program workout'}
              </p>
            </div>

            <span
              className={`rounded-full border px-3 py-1.5 text-[10px] font-medium ${
                lunas
                  ? 'border-green-500/20 bg-green-500/10 text-green-400'
                  : transaksi.statusPembayaran === 'Cicilan'
                    ? 'border-orange-500/20 bg-orange-500/10 text-orange-400'
                    : 'border-amber-500/20 bg-amber-500/10 text-amber-400'
              }`}
            >
              {transaksi.statusPembayaran}
            </span>
          </div>

          {/* RINGKASAN PEMBAYARAN */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">

            <div className="gwo-card rounded-xl border border-[#292929] bg-[#111111] p-3 sm:p-4">
              <p className="text-[10px] text-[#777777]">
                Total tagihan
              </p>

              <p className="mt-2 text-sm font-bold text-white">
                {formatRupiah(transaksi.totalTagihan)}
              </p>
            </div>

            <div className="gwo-card rounded-xl border border-[#292929] bg-[#111111] p-3 sm:p-4">
              <p className="text-[10px] text-[#777777]">
                Sudah dibayar
              </p>

              <p className="mt-2 text-sm font-bold text-green-400">
                {formatRupiah(transaksi.totalTerbayar)}
              </p>
            </div>

            <div className="gwo-card rounded-xl border border-[#292929] bg-[#111111] p-3 sm:p-4">
              <p className="text-[10px] text-[#777777]">
                Sisa tagihan
              </p>

              <p className="mt-2 text-sm font-bold text-amber-400">
                {formatRupiah(transaksi.sisaTagihan)}
              </p>
            </div>
          </div>

          {/* PROGRES PEMBAYARAN */}
          <div className="rounded-xl border border-[#292929] bg-[#111111] p-4">
            <div className="flex items-center justify-between gap-3">
              <p className="text-xs font-medium text-white">
                Progres pembayaran
              </p>

              <p className="text-xs font-semibold text-fit-red">
                {persen.toFixed(0)}%
              </p>
            </div>

            <div className="mt-3 h-2 overflow-hidden rounded-full bg-[#292929]">
              <div
                className="h-full rounded-full bg-fit-red transition-all duration-500"
                style={{ width: `${persen}%` }}
              />
            </div>
          </div>

          {/* RIWAYAT PEMBAYARAN */}
          <div>
            <div className="mb-3 flex items-center justify-between gap-3">
              <div>
                <h4 className="text-xs font-semibold text-white sm:text-sm">
                  Riwayat Pembayaran
                </h4>

                <p className="mt-1 text-[10px] text-[#777777]">
                  Catatan setiap pembayaran pelanggan.
                </p>
              </div>

              <span className="whitespace-nowrap rounded-lg bg-[#222222] px-3 py-1.5 text-[10px] text-[#B8B8B8]">
                {pembayaran.length} pembayaran
              </span>
            </div>

            {pembayaran.length === 0 ? (
              <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-[#383838] bg-[#111111] px-4 py-9 text-center">
                <FiClock size={25} className="text-[#555555]" />

                <p className="mt-3 text-xs font-medium text-white">
                  Belum ada pembayaran
                </p>

                <p className="mt-1 text-[10px] text-[#777777]">
                  Riwayat pembayaran akan muncul setelah admin mencatat pembayaran.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {pembayaran.map((item, index) => (
                  <div
                    key={item.id || index}
                    className="gwo-card rounded-xl border border-[#292929] bg-[#111111] p-4 transition-all duration-300 hover:border-[#F01E2C]/50"
                  >

                    {/* NOMOR DAN NOMINAL */}
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex min-w-0 items-start gap-3">
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F01E2C]/10 text-fit-red">
                          <FiDollarSign size={17} />
                        </div>

                        <div className="min-w-0">
                          <p className="text-[10px] text-[#777777]">
                            Pembayaran ke-{index + 1}
                          </p>

                          <p className="mt-1 text-sm font-bold text-green-400">
                            {formatRupiah(item.nominal)}
                          </p>
                        </div>
                      </div>

                      <span className="shrink-0 rounded-full border border-green-500/20 bg-green-500/10 px-2.5 py-1 text-[9px] font-medium text-green-400">
                        Tercatat
                      </span>
                    </div>

                    {/* TANGGAL */}
                    <div className="mt-3 flex items-center gap-2 border-t border-[#292929] pt-3">
                      <FiClock size={13} className="shrink-0 text-[#777777]" />

                      <p className="text-[10px] text-[#888888]">
                        {item.tanggal || '-'}
                      </p>
                    </div>

                    {/* KETERANGAN */}
                    <div className="mt-3 rounded-lg border border-[#292929] bg-[#191919] p-3">
                      <div className="flex items-center gap-2">
                        <FiFileText
                          size={13}
                          className="shrink-0 text-fit-red"
                        />

                        <p className="text-[10px] font-medium text-[#B8B8B8]">
                          Keterangan
                        </p>
                      </div>

                      <p className="mt-2 whitespace-pre-wrap break-words text-xs leading-relaxed text-white">
                        {item.keterangan?.trim()
                          ? item.keterangan
                          : 'Tidak ada keterangan.'}
                      </p>
                    </div>

                    {/* ADMIN */}
                    <div className="mt-3 flex items-center justify-between">
                      <p className="text-[10px] text-[#777777]">
                        Dicatat oleh
                      </p>

                      <p className="text-[10px] font-medium text-[#B8B8B8]">
                        {item.admin || 'Admin'}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* TOMBOL TAMBAH PEMBAYARAN */}
          {!lunas && (
            <button
              type="button"
              onClick={onTambah}
              className="gwo-button flex w-full items-center justify-center gap-2 rounded-xl bg-fit-red py-3 text-xs font-semibold text-white transition-all hover:bg-red-600 active:scale-[0.98]"
            >
              <FiDollarSign size={16} />
              Tambah Pembayaran
            </button>
          )}

          {/* STATUS LUNAS */}
          {lunas && (
            <div className="flex items-center justify-center gap-2 rounded-xl border border-green-500/20 bg-green-500/10 p-3 text-xs text-green-400">
              <FiCheckCircle size={16} />
              Pembayaran telah lunas.
            </div>
          )}

        </div>
      </div>
    </div>
  )
}

export default DetailCash

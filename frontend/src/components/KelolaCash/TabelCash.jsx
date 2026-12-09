
import { FiEye, FiInbox } from 'react-icons/fi'

function formatRupiah(nilai) {
  return Number(nilai || 0).toLocaleString('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  })
}

function BadgeStatus({ status }) {
  const warna = {
    'Belum Dibayar':
      'border-amber-500/20 bg-amber-500/10 text-amber-400',
    Cicilan:
      'border-orange-500/20 bg-orange-500/10 text-orange-400',
    Lunas:
      'border-green-500/20 bg-green-500/10 text-green-400',
  }

  return (
    <span
      className={`inline-flex whitespace-nowrap rounded-full border px-3 py-1 text-[10px] font-medium sm:text-xs ${
        warna[status] || warna['Belum Dibayar']
      }`}
    >
      {status}
    </span>
  )
}

function TabelCash({ transaksi = [], onDetail }) {
  return (
    <section className="md:animate-[fadeUp_0.7s_ease-out_0.3s_both]">
      <div className="gwo-card group overflow-hidden rounded-2xl border border-[#292929] bg-[#171717] transition-all duration-300 hover:border-[#F01E2C]/70">

        {/* HEADER */}
        <div className="flex flex-col gap-3 border-b border-[#292929] p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
          <div>
            <h3 className="text-sm font-semibold text-white transition-transform duration-300 group-hover:translate-x-1 sm:text-base">
              Daftar Pembayaran Cash
            </h3>

            <p className="mt-1 text-[10px] text-[#777777] sm:text-xs">
              Booking dengan metode pembayaran Cash
            </p>
          </div>

          <span className="flex w-fit items-center gap-2 rounded-lg bg-[#222222] px-3 py-2 text-[10px] text-[#B8B8B8] sm:text-xs">
            {transaksi.length} transaksi
          </span>
        </div>

        {transaksi.length === 0 ? (
          <div className="flex flex-col items-center justify-center px-4 py-14 text-center">
            <FiInbox size={32} className="text-[#555555]" />

            <p className="mt-3 text-sm font-medium text-white">
              Tidak ada transaksi
            </p>

            <p className="mt-1 text-xs text-[#777777]">
              Data booking Cash akan muncul di sini.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[850px] text-left">

              {/* HEADER TABEL */}
              <thead>
                <tr className="border-b border-[#292929] bg-[#111111] text-[11px] uppercase tracking-wider text-[#777777] sm:text-xs">
                  <th className="px-5 py-4 font-medium">
                    ID Booking
                  </th>

                  <th className="px-5 py-4 font-medium">
                    Pelanggan
                  </th>

                  <th className="px-5 py-4 font-medium">
                    Total Tagihan
                  </th>

                  <th className="px-5 py-4 font-medium">
                    Terbayar
                  </th>

                  <th className="px-5 py-4 font-medium">
                    Sisa
                  </th>

                  <th className="px-5 py-4 font-medium">
                    Status
                  </th>

                  <th className="px-5 py-4 text-center font-medium">
                    Aksi
                  </th>
                </tr>
              </thead>

              {/* ISI TABEL */}
              <tbody>
                {transaksi.map((item, index) => (
                  <tr
                    key={item.id}
                    style={{
                      animationDelay: `${index * 60}ms`,
                    }}
                    className="animate-[fadeUp_0.4s_ease-out_both] border-b border-[#292929] last:border-0 text-xs transition-all duration-300 hover:bg-[#F01E2C]/[0.06]"
                  >
                    {/* ID BOOKING */}
                    <td className="whitespace-nowrap px-5 py-4 font-medium text-fit-red">
                      {item.idBooking || item.id || '-'}
                    </td>

                    {/* NAMA PELANGGAN */}
                    <td className="px-5 py-4">
                      <p className="whitespace-nowrap text-xs font-semibold text-white transition-transform duration-300 hover:translate-x-1">
                        {item.nama || item.namaPelanggan || '-'}
                      </p>
                    </td>

                    {/* TOTAL TAGIHAN */}
                    <td className="whitespace-nowrap px-5 py-4 font-medium text-white">
                      {formatRupiah(item.totalTagihan)}
                    </td>

                    {/* TOTAL TERBAYAR */}
                    <td className="whitespace-nowrap px-5 py-4 font-medium text-green-400">
                      {formatRupiah(item.totalTerbayar)}
                    </td>

                    {/* SISA TAGIHAN */}
                    <td className="whitespace-nowrap px-5 py-4 font-medium text-amber-400">
                      {formatRupiah(item.sisaTagihan)}
                    </td>

                    {/* STATUS */}
                    <td className="px-5 py-4">
                      <BadgeStatus status={item.statusPembayaran} />
                    </td>

                    {/* AKSI */}
                    <td className="px-5 py-4 text-center">
                      <button
                        type="button"
                        onClick={() => onDetail?.(item)}
                        className="gwo-button inline-flex items-center gap-2 whitespace-nowrap rounded-lg border border-[#3A3A3A] px-3 py-2 text-[11px] text-[#B8B8B8] transition-all duration-300 hover:border-[#F01E2C] hover:bg-[#F01E2C]/10 hover:text-white active:scale-95"
                      >
                        <FiEye size={14} />
                        Detail
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  )
}

export default TabelCash


function GrafikPelanggan({ distribusiArea = [] }) {
  const adaData = Array.isArray(distribusiArea) && distribusiArea.length > 0

  return (
    <div className="animate-[fadeUp_0.7s_ease-out_0.25s_both]">
      <section className="gwo-card group rounded-2xl border border-[#292929] bg-[#171717] p-5 transition-all duration-300 hover:border-[#F01E2C]/60 hover:bg-[#1F1718] hover:shadow-lg hover:shadow-[#F01E2C]/10">

        {/* HEADER */}
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="text-sm font-semibold text-white transition-all duration-300 group-hover:translate-x-1">
              Grafik Pelanggan
            </h2>
            <p className="mt-1 text-[11px] text-[#888888]">
              Distribusi pelanggan berdasarkan wilayah
            </p>
          </div>
        </div>

        {/* ISI GRAFIK */}
        {adaData ? (
          <div className="mt-5 space-y-4">
            {distribusiArea.map((item, index) => {
              const namaArea =
                item.nama_area ?? item.wilayah ?? item.area ?? `Wilayah ${index + 1}`

              const jumlah = Number(
                item.jumlah_pelanggan ?? item.total_pelanggan ?? item.jumlah ?? 0
              )

              const jumlahMaksimal = Math.max(
                ...distribusiArea.map((data) =>
                  Number(
                    data.jumlah_pelanggan ??
                    data.total_pelanggan ??
                    data.jumlah ??
                    0
                  )
                ),
                1
              )

              const tinggi = (jumlah / jumlahMaksimal) * 100

              return (
                <div key={`${namaArea}-${index}`}>
                  <div className="mb-2 flex items-center justify-between gap-3">
                    <span className="truncate text-[11px] text-[#AAAAAA]">
                      {namaArea}
                    </span>
                    <span className="text-[11px] font-medium text-white">
                      {jumlah.toLocaleString('id-ID')} pelanggan
                    </span>
                  </div>

                  <div className="h-2 overflow-hidden rounded-full bg-[#303030]">
                    <div
                      className="h-full rounded-full bg-fit-red transition-all duration-500"
                      style={{ width: `${tinggi}%` }}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        ) : (
          <div className="mt-5 flex h-[185px] flex-col items-center justify-center rounded-xl border border-dashed border-[#383838] px-4 text-center">
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-[#F01E2C]/10 text-fit-red">
              <span className="text-lg">↗</span>
            </div>

            <p className="text-xs font-medium text-white">
              Data distribusi pelanggan belum tersedia
            </p>

            <p className="mt-1 max-w-[230px] text-[10px] leading-relaxed text-[#777777]">
              Grafik akan ditampilkan setelah backend mengirimkan data distribusi wilayah.
            </p>
          </div>
        )}

        {/* KETERANGAN */}
        <div className="mt-4 flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-fit-red" />
          <span className="text-[10px] text-[#888888]">
            Jumlah pelanggan per wilayah
          </span>
        </div>

      </section>
    </div>
  )
}

export default GrafikPelanggan

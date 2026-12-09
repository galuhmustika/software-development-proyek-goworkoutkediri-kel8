function RingkasanCard({ ringkasan }) {
  return (
    <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {ringkasan.map((item, index) => {
        const Icon = item.icon

        return (
          // Wrapper khusus animasi masuk
          <div
            key={item.judul}
            style={{
              animationDelay: `${index * 100}ms`,
            }}
            className="animate-[fadeUp_0.7s_ease-out_both]"
          >
            {/* Kartu dengan animasi hover */}
            <div className="gwo-card group rounded-2xl border border-[#292929] bg-[#171717] p-5 transition-all duration-300 hover:border-[#F01E2C]/60 hover:bg-[#1F1718] hover:shadow-lg hover:shadow-[#F01E2C]/10">

              {/* ICON */}
              <div className="flex items-center justify-between">
                <div
                  className={`flex h-11 w-11 items-center justify-center rounded-xl transition-all duration-300 group-hover:scale-110 group-hover:-rotate-6 group-active:scale-90 ${item.warna}`}
                >
                  <Icon size={21} />
                </div>
              </div>

              {/* JUDUL */}
              <p className="mt-5 text-sm text-[#999999] transition-colors duration-300 group-hover:text-white">
                {item.judul}
              </p>

              {/* NILAI */}
              <h3 className="mt-1 text-2xl font-bold text-white transition-transform duration-300 group-hover:translate-x-1">
                {item.nilai}
              </h3>

              {/* KETERANGAN */}
              <p className="mt-2 text-xs text-[#777777]">
                {item.keterangan}
              </p>

            </div>
          </div>
        )
      })}
    </div>
  )
}

export default RingkasanCard

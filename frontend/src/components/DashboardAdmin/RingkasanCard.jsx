
function RingkasanCard({ ringkasan }) {
  return (
    <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-2 sm:gap-4 xl:grid-cols-4">
      {ringkasan.map((item, index) => {
        const Icon = item.icon

        return (
          <div
            key={item.judul}
            style={{
              animationDelay: `${index * 100}ms`,
            }}
            className="animate-[fadeUp_0.6s_ease-out_both]"
          >
            <div className="gwo-card group h-full min-w-0 rounded-2xl border border-[#292929] bg-[#171717] p-3 sm:p-5">
              
              {/* ICON */}
              <div className="flex items-center justify-between">
                <div
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3 sm:h-11 sm:w-11 ${item.warna}`}
                >
                  <Icon size={19} />
                </div>
              </div>

              {/* JUDUL */}
              <p className="mt-3 text-[10px] leading-snug text-[#888888] transition-colors duration-300 group-hover:text-white sm:mt-5 sm:text-xs">
                {item.judul}
              </p>

              {/* NILAI */}
              <h3 className="mt-2 text-xl font-bold text-white transition-colors duration-300 group-hover:text-fit-red sm:text-2xl">
                {item.nilai}
              </h3>

              {/* KETERANGAN */}
              <p className="mt-2 text-[9px] leading-relaxed text-[#777777] sm:text-xs">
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

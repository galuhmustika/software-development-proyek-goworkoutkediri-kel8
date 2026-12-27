
import { FiClock, FiInfo } from 'react-icons/fi'

function JamLayanan({ jamOperasional = [] }) {
  const jadwal = jamOperasional.length > 0
    ? jamOperasional
    : [
        {
          hari: 'Jadwal sesi latihan',
          jam: '07.00, 08.00, 09.00, 10.00, 11.00, dan 19.30',
        },
      ]

  return (
    <section className="bg-[#0D0D0D] px-6 py-8 md:py-10">
      <div className="mx-auto max-w-7xl">
        <div className="mb-7 text-center">
          <p className="mb-2 text-xs font-semibold tracking-[0.25em] text-fit-red">
            SERVICE HOURS
          </p>

          <h2 className="text-2xl font-bold md:text-3xl">
            Jam Layanan
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#B8B8B8]">
            Jadwal operasional layanan Go Work Out Kediri.
            Ketersediaan sesi latihan mengikuti slot booking.
          </p>
        </div>

        <div className="gwo-card mx-auto max-w-3xl rounded-2xl border border-[#333333] bg-[#1F1F1F] p-6 md:p-8">
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-fit-red/10 text-fit-red">
              <FiClock size={24} />
            </div>

            <div>
              <h3 className="font-bold">
                Jadwal Operasional
              </h3>

              <p className="text-xs text-[#B8B8B8]">
                Waktu layanan yang berlaku
              </p>
            </div>
          </div>

          <div className="space-y-3">
            {jadwal.map((item, index) => (
              <div
                key={index}
                className="gwo-card flex flex-col gap-2 rounded-xl border border-[#383838] bg-[#151515] p-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <span className="text-sm font-semibold text-white">
                  {item.hari}
                </span>

                <span className="text-sm text-[#B8B8B8]">
                  {item.jam} WIB
                </span>
              </div>
            ))}
          </div>

          <div className="mt-6 flex items-start gap-3 rounded-xl bg-[#292929] p-4">
            <FiInfo className="mt-0.5 shrink-0 text-fit-red" size={18} />

            <p className="text-xs leading-relaxed text-[#B8B8B8] md:text-sm">
              Ketersediaan jadwal dapat berubah. Pemesanan sesi
              latihan akan dikonfirmasi terlebih dahulu oleh admin.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default JamLayanan

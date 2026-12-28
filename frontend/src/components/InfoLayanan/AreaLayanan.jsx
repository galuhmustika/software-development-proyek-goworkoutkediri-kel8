
import { FiMapPin, FiInfo } from 'react-icons/fi'

function AreaLayanan({ wilayahJangkauan }) {
  const area = wilayahJangkauan || 'Kediri dan sekitarnya'

  return (
    <section className="px-6 py-8 md:py-10">
      <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-2 md:items-center">
        <div>
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-fit-red/10 text-fit-red">
            <FiMapPin size={24} />
          </div>

          <p className="mb-2 text-xs font-semibold tracking-[0.25em] text-fit-red">
            SERVICE AREA
          </p>

          <h2 className="text-2xl font-bold md:text-3xl">
            Area Jangkauan Layanan
          </h2>

          <p className="mt-4 text-sm leading-relaxed text-[#B8B8B8] md:text-base">
            Go Work Out Kediri menyediakan layanan latihan dengan
            sistem home visit di wilayah {area}. Pelatih akan datang
            ke lokasi latihan pelanggan sesuai alamat yang diberikan
            saat melakukan booking.
          </p>

          <div className="gwo-card mt-6 flex items-start gap-3 rounded-xl border border-[#333333] bg-[#1F1F1F] p-4">
            <FiInfo className="mt-0.5 shrink-0 text-fit-red" size={20} />

            <p className="text-xs leading-relaxed text-[#B8B8B8] md:text-sm">
              Jangkauan dan ketersediaan pelatih dapat dikonfirmasi
              lebih lanjut kepada admin berdasarkan alamat pelanggan.
            </p>
          </div>
        </div>

        <div className="gwo-card flex min-h-[260px] items-center justify-center rounded-2xl border border-[#292929] bg-[#1F1F1F] p-8 md:min-h-[320px]">
          <div className="text-center">
            <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-fit-red/10 text-fit-red">
              <FiMapPin size={38} />
            </div>

            <h3 className="text-xl font-bold">
              {area}
            </h3>

            <p className="mt-2 text-sm text-[#B8B8B8]">
              Home Visit Workout Service
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default AreaLayanan

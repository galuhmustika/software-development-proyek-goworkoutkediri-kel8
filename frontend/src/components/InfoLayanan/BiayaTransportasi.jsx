import { FiTruck } from 'react-icons/fi'

function BiayaTransportasi() {
  return (
    <section className="bg-[#0D0D0D] px-6 pb-8 md:pb-10">
      <div className="mx-auto max-w-7xl">

        <div className="gwo-card flex flex-col gap-5 rounded-2xl border border-[#333333] bg-[#1F1F1F] p-6 md:flex-row md:items-center md:gap-6 md:p-8">

          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-fit-red/10 text-fit-red">
            <FiTruck size={25} />
          </div>

          <div className="flex-1">
            <h3 className="text-lg font-bold">
              Biaya Transportasi
            </h3>

            <p className="mt-1 text-2xl font-bold text-fit-red">
              Rp5.000 / km
            </p>

            <p className="mt-2 text-sm leading-relaxed text-[#B8B8B8]">
              Biaya transportasi dihitung berdasarkan jarak
              perjalanan dari lokasi awal pelatih menuju alamat
              latihan pelanggan. Pada Group Home, biaya transportasi
              dikenakan satu kali untuk kelompok, bukan per peserta.
            </p>
          </div>

        </div>
      </div>
    </section>
  )
}

export default BiayaTransportasi

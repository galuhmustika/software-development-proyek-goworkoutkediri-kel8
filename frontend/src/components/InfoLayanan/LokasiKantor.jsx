import { FiMapPin, FiNavigation } from 'react-icons/fi'

function LokasiKantor() {
  return (
    <section className="px-6 py-8 md:py-10">
      <div className="mx-auto max-w-7xl">

        <div className="mb-7">
          <p className="mb-2 text-xs font-semibold tracking-[0.25em] text-fit-red">
            TRAINING LOCATION
          </p>

          <h2 className="text-2xl font-bold md:text-3xl">
            Lokasi Kantor Pelatihan
          </h2>

          <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#B8B8B8]">
            Informasi lokasi kantor Go Work Out Kediri sebagai
            pusat informasi dan koordinasi layanan pelatihan.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">

          <div className="gwo-card flex min-h-[280px] items-center justify-center rounded-2xl border border-[#333333] bg-[#1F1F1F] p-8">
            <div className="text-center">
              <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-fit-red/10 text-fit-red">
                <FiMapPin size={32} />
              </div>

              <h3 className="text-lg font-bold">
                Kantor Go Work Out Kediri
              </h3>

              <p className="mt-3 text-sm text-[#B8B8B8]">
                Alamat kantor pelatihan akan diinformasikan di sini.
              </p>
            </div>
          </div>

          <div className="gwo-card flex flex-col justify-center rounded-2xl border border-[#333333] bg-[#1F1F1F] p-6 md:p-8">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-fit-red/10 text-fit-red">
              <FiNavigation size={24} />
            </div>

            <h3 className="text-xl font-bold">
              Go Work Out Kediri
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-[#B8B8B8]">
              Lokasi kantor pelatihan menjadi pusat koordinasi
              layanan. Untuk program Home Visit, pelatih akan
              datang langsung ke alamat pelanggan sesuai jadwal
              booking yang telah dikonfirmasi.
            </p>

            <div className="mt-6 rounded-xl bg-[#292929] p-4">
              <p className="text-xs text-[#B8B8B8]">
                Alamat Kantor
              </p>

              <p className="mt-1 text-sm font-medium">
                Menunggu informasi alamat kantor
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

export default LokasiKantor

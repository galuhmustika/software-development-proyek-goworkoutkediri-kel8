
import { FiMapPin, FiNavigation, FiExternalLink } from 'react-icons/fi'

function LokasiKantor() {
  const lokasiMaps =
    'https://maps.app.goo.gl/mMWsEJZMoJhhGPCT8?g_st=ac'

  return (
    <section className="bg-[#0D0D0D] px-5 py-20 text-white md:px-10">
      <div className="mx-auto max-w-7xl">

        {/* HEADER */}
        <div className="mb-12 text-center">
          <p className="mb-3 text-sm font-bold tracking-[0.3em] text-fit-red">
            TRAINING LOCATION
          </p>

          <h2 className="text-3xl font-bold md:text-4xl">
            Lokasi Kantor Pelatihan
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-gray-400 md:text-base">
            Temukan lokasi kantor Go Work Out Kediri untuk mendapatkan
            informasi lebih lanjut mengenai layanan dan program pelatihan.
          </p>
        </div>

        {/* CONTENT */}
        <div className="grid gap-6 md:grid-cols-2">

          {/* CARD 1 */}
          <div className="rounded-2xl border border-[#292929] bg-[#1F1F1F] p-7 transition duration-300 hover:border-fit-red/50">
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-fit-red/10 text-fit-red">
              <FiMapPin size={25} />
            </div>

            <h3 className="mb-3 text-xl font-bold">
              Kantor Go Work Out Kediri
            </h3>

            <p className="mb-6 text-sm leading-relaxed text-gray-400">
              Kunjungi kantor Go Work Out Kediri untuk memperoleh informasi
              mengenai layanan personal training, program latihan, dan
              konsultasi bersama tim kami.
            </p>

            {/* SATU-SATUNYA LINK GOOGLE MAPS */}
            <a
              href={lokasiMaps}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-fit-red px-5 py-3 text-sm font-semibold text-white transition duration-300 hover:bg-red-700"
            >
              <FiNavigation size={18} />
              Buka Google Maps
              <FiExternalLink size={16} />
            </a>
          </div>

          {/* CARD 2 */}
          <div className="rounded-2xl border border-[#292929] bg-[#1F1F1F] p-7 transition duration-300 hover:border-fit-red/50">
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-fit-red/10 text-fit-red">
              <FiNavigation size={25} />
            </div>

            <h3 className="mb-3 text-xl font-bold">
              Informasi Lokasi
            </h3>

            <p className="mb-6 text-sm leading-relaxed text-gray-400">
              Lokasi kantor Go Work Out Kediri dapat diakses melalui
              Google Maps. Gunakan petunjuk arah untuk membantu perjalanan
              menuju lokasi pelatihan.
            </p>

            <div className="rounded-xl border border-[#333333] bg-[#292929] p-4">
              <p className="mb-1 text-xs font-medium uppercase tracking-wider text-gray-500">
                Lokasi Kantor
              </p>

              <p className="text-sm font-medium text-gray-200">
                Go Work Out Kediri
              </p>

              <p className="mt-1 text-xs text-gray-500">
                Kediri, Jawa Timur
              </p>
            </div>
          </div>

        </div>

        {/* MAP */}
        <div className="mt-8 overflow-hidden rounded-2xl border border-[#292929] bg-[#1F1F1F]">
          <div className="border-b border-[#292929] px-6 py-4">
            <h3 className="font-bold">
              Peta Lokasi Kantor
            </h3>

            <p className="mt-1 text-xs text-gray-400">
              Lihat lokasi Go Work Out Kediri pada peta.
            </p>
          </div>

          <iframe
            title="Lokasi Kantor Go Work Out Kediri"
            src="https://maps.google.com/maps?q=Go%20Work%20Out%20Kediri&t=&z=15&ie=UTF8&iwloc=&output=embed"
            width="100%"
            height="350"
            style={{ border: 0 }}
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>

      </div>
    </section>
  )
}

export default LokasiKantor

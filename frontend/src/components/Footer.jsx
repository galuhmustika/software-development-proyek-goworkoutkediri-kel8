import {
  FaTiktok,
  FaWhatsapp,
} from 'react-icons/fa6'

import {
  FiArrowUpRight,
} from 'react-icons/fi'

function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-[#0D0D0D] px-6 pt-10 pb-8 text-white md:pt-12">
      <div className="mx-auto max-w-7xl">

        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">

          {/* BRAND */}
          <div>
            <h2 className="text-xl font-extrabold tracking-wide">
              GO WORKOUT
              <span className="text-fit-red"> KEDIRI</span>
            </h2>

            <p className="mt-1 text-xs text-gray-soft">
              by Coach Ella
            </p>

            <p className="mt-5 max-w-sm text-sm leading-relaxed text-gray-soft">
              Workout lebih mudah dan nyaman bersama personal
              trainer. Nikmati pengalaman latihan langsung
              di lokasi pilihanmu.
            </p>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h3 className="mb-5 text-sm font-bold uppercase tracking-widest">
              Quick Links
            </h3>

            <ul className="space-y-3 text-sm text-gray-soft">
              <li>
                <a
                  href="/"
                  className="gwo-link hover:text-fit-red active:text-fit-red"
                >
                  Beranda
                </a>
              </li>

              <li>
                <a
                  href="/program"
                  className="gwo-link hover:text-fit-red active:text-fit-red"
                >
                  Program
                </a>
              </li>

              <li>
                <a
                  href="/galeri"
                  className="gwo-link hover:text-fit-red active:text-fit-red"
                >
                  Galeri
                </a>
              </li>

              <li>
                <a
                  href="/informasi-layanan"
                  className="gwo-link hover:text-fit-red active:text-fit-red"
                >
                  Informasi Layanan
                </a>
              </li>
            </ul>
          </div>

          {/* CONTACT US */}
          <div>
            <h3 className="mb-5 text-sm font-bold uppercase tracking-widest">
              Contact Us
            </h3>

            <div className="flex flex-col gap-4">

              {/* WHATSAPP */}
              <a
                href="https://wa.me/6282338088576"
                target="_blank"
                rel="noopener noreferrer"
                className="gwo-link gwo-contact-link group gap-3 text-sm text-gray-soft hover:text-fit-red active:text-fit-red"
              >
                <FaWhatsapp
                  size={20}
                  className="shrink-0 text-white transition-colors group-hover:text-fit-red group-active:text-fit-red"
                />

                <span>WhatsApp</span>

                <FiArrowUpRight
                  size={16}
                  className="ml-auto shrink-0 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </a>

              {/* TIKTOK */}
              <a
                href="https://www.tiktok.com/@elokayuellasari"
                target="_blank"
                rel="noopener noreferrer"
                className="gwo-link gwo-contact-link group gap-3 text-sm text-gray-soft hover:text-fit-red active:text-fit-red"
              >
                <FaTiktok
                  size={20}
                  className="shrink-0 text-white transition-colors group-hover:text-fit-red group-active:text-fit-red"
                />

                <span>TikTok</span>

                <FiArrowUpRight
                  size={16}
                  className="ml-auto shrink-0 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                />
              </a>

            </div>
          </div>

        </div>

        {/* COPYRIGHT */}
        <div className="mt-14 border-t border-white/10 pt-6">
          <p className="text-center text-xs text-gray-soft">
            © {currentYear} Go WorkOut Kediri. All Rights Reserved.
          </p>
        </div>

      </div>
    </footer>
  )
}

export default Footer

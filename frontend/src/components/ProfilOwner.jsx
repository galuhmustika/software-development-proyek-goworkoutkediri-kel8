import {
  FiAward,
  FiTarget,
  FiActivity,
  FiBriefcase,
} from 'react-icons/fi'

function ProfilOwner() {
  const detailOwner = [
    {
      icon: FiTarget,
      label: 'Spesialis',
      value:
        'Fat Loss, Weight Management, Beginner Gym & Strength Training',
    },
    {
      icon: FiActivity,
      label: 'Background',
      value: 'Atlet Angkat Berat Jawa Timur',
    },
    {
      icon: FiAward,
      label: 'Prestasi',
      value: 'Medali Perak PON XXI Aceh–Sumut 2024',
    },
    {
      icon: FiBriefcase,
      label: 'Pengalaman',
      value:
        'Coaching, pendampingan latihan, dan personal training',
    },
  ]

  return (
    <section className="bg-[#0D0D0D] px-6 pb-12 pt-4 text-white md:pb-14 md:pt-6 lg:pb-16">
      <div className="mx-auto max-w-5xl">

        {/* JUDUL SECTION */}
        <div className="mb-6 text-center md:mb-8">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.25em] text-fit-red sm:text-sm">
            THE PERSON BEHIND THE BRAND
          </p>

          <h2 className="text-3xl font-extrabold md:text-5xl">
            MEET THE <span className="text-fit-red">FOUNDER.</span>
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-xs leading-relaxed text-gray-soft sm:text-sm">
            Kenali sosok di balik Go Work Out Kediri yang
            berdedikasi dalam membangun gaya hidup sehat.
          </p>
        </div>

        {/* CARD OWNER */}
        <div className="group overflow-hidden rounded-2xl border border-white/10 bg-[#1F1F1F] transition-all duration-300 hover:border-fit-red">

          {/* FOTO OWNER */}
          <div className="relative w-full overflow-hidden bg-black">
            <img
              src="/images/owner.jpeg"
              alt="Coach Elle - Founder Go Work Out Kediri"
              className="block h-auto w-full object-cover object-center"
            />

            {/* OVERLAY FOTO */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

            {/* NAMA OWNER */}
            <div className="absolute bottom-5 left-5 sm:bottom-8 sm:left-8">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-fit-red">
                FOUNDER & PERSONAL TRAINER
              </p>

              <h3 className="mt-2 text-2xl font-extrabold sm:text-4xl">
                COACH ELLE
              </h3>

              <p className="mt-1 text-sm text-white/80">
                Elok Ayu
              </p>
            </div>
          </div>

          {/* INFORMASI OWNER */}
          <div className="p-6 sm:p-8 lg:p-10">

            {/* ABOUT THE FOUNDER */}
            <div className="mb-7">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-fit-red">
                ABOUT THE FOUNDER
              </p>

              <p className="mt-3 text-sm leading-relaxed text-gray-soft sm:text-base">
                Coach Elle merupakan Founder sekaligus Personal
                Trainer Go Work Out Kediri yang berkomitmen
                membantu setiap individu mencapai kebugaran
                melalui latihan yang terarah dan sesuai kemampuan.
              </p>
            </div>

            {/* DETAIL PROFIL */}
            <div className="grid gap-6 sm:grid-cols-2">
              {detailOwner.map((item) => {
                const Icon = item.icon

                return (
                  <div key={item.label} className="flex gap-4">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-fit-red/10 text-fit-red">
                      <Icon size={21} />
                    </div>

                    <div>
                      <h4 className="text-sm font-bold text-white">
                        {item.label}
                      </h4>

                      <p className="mt-1 text-xs leading-relaxed text-gray-soft sm:text-sm">
                        {item.value}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>

            {/* FOKUS PELATIHAN */}
            <div className="mt-8 rounded-xl border border-white/10 bg-black/30 p-5">
              <h4 className="mb-3 text-sm font-bold text-fit-red">
                FOKUS PELATIHAN
              </h4>

              <p className="text-xs leading-relaxed text-gray-soft sm:text-sm">
                Teknik gerakan yang benar, latihan aman,
                peningkatan kekuatan, dan pembentukan kebiasaan
                olahraga secara konsisten.
              </p>
            </div>

            {/* QUOTE */}
            <div className="mt-8 rounded-xl border-l-4 border-fit-red bg-black/20 p-5">
              <p className="text-sm italic leading-relaxed text-white/90 sm:text-base">
                "Membantu setiap individu menjadi lebih kuat,
                lebih sehat, dan lebih percaya diri melalui
                latihan yang terarah dan realistis sesuai
                kemampuan masing-masing."
              </p>
            </div>

          </div>
        </div>

      </div>
    </section>
  )
}

export default ProfilOwner

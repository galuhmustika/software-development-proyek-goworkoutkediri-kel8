function DaftarTrainer() {
  const trainers = [
    {
      id: 1,
      name: 'Coach Ardian',
      image: '/images/ardian.jpeg',
      description:
        'Bangun kekuatan dan tingkatkan kemampuanmu dengan latihan yang konsisten.',
    },
    {
      id: 2,
      name: 'Coach Erika',
      image: '/images/erika.jpeg',
      description:
        'Temukan versi terbaik dirimu melalui latihan yang menyenangkan dan penuh semangat.',
    },
    {
      id: 3,
      name: 'Coach Galuh',
      image: '/images/galuh.jpeg',
      description:
        'Setiap progres adalah pencapaian. Mulai perjalanan sehatmu dari sekarang!',
    },
    {
      id: 4,
      name: 'Coach Vena',
      image: '/images/vena.jpeg',
      description:
        'Dorong batas kemampuanmu dan jadikan gaya hidup aktif sebagai kebiasaan.',
    },
  ]

  return (
    <section className="bg-[#0D0D0D] px-6 pb-12 pt-4 text-white md:pb-14 md:pt-6 lg:pb-16">
      <div className="mx-auto max-w-7xl">

        {/* JUDUL */}
        <div className="mb-6 text-center md:mb-8">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.25em] text-fit-red sm:text-sm">
            MEET OUR TEAM
          </p>

          <h2 className="text-3xl font-extrabold md:text-5xl">
            OUR <span className="text-fit-red">TRAINERS</span>
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-xs leading-relaxed text-gray-soft sm:text-sm">
            Kenali tim trainer profesional yang akan mendampingi
            perjalanan workout dan kebugaranmu.
          </p>
        </div>

        {/* DAFTAR TRAINER */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {trainers.map((trainer) => (
            <div
              key={trainer.id}
              className="group overflow-hidden rounded-2xl border border-white/10 bg-[#1F1F1F] transition-all duration-300 hover:-translate-y-2 hover:border-fit-red"
            >
              {/* FOTO TRAINER */}
              <div className="relative aspect-[4/5] overflow-hidden bg-black">
                <img
                  src={trainer.image}
                  alt={`Foto ${trainer.name}`}
                  className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                />

                {/* OVERLAY */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              </div>

              {/* INFORMASI */}
              <div className="p-5 text-center">
                <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.2em] text-fit-red sm:text-xs">
                  PERSONAL TRAINER
                </p>

                <h3 className="text-lg font-bold">
                  {trainer.name}
                </h3>

                <p className="mt-3 min-h-[60px] text-xs leading-relaxed text-gray-soft">
                  {trainer.description}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

export default DaftarTrainer

function HeroSection() {
  return (
    <section
      id="beranda"
      className="relative isolate overflow-hidden bg-[#0D0D0D]"
    >
      <img
        src="/images/fotoutama.jpeg"
        alt="Personal trainer sedang mendampingi klien workout"
        className="block h-auto w-full"
      />

      {/* OVERLAY */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-transparent" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D0D0D] via-[#0D0D0D]/30 to-transparent" />

      {/* KONTEN */}
      <div className="absolute inset-0 z-10 mx-auto flex w-full max-w-7xl items-center px-4 sm:px-6">
        <div className="max-w-3xl">

          {/* LABEL */}
          <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.25em] text-fit-red sm:mb-5 sm:text-sm sm:tracking-[0.3em]">
            GO WORKOUT KEDIRI
          </p>

          {/* JUDUL */}
          <h1 className="text-2xl font-extrabold leading-tight text-white sm:text-5xl md:text-6xl xl:text-7xl">
            WORKOUT
            <span className="block">ANYWHERE,</span>
            <span className="block text-fit-red">
              ANYTIME.
            </span>
          </h1>

          {/* DESKRIPSI */}
          <p className="mt-3 max-w-lg text-[11px] leading-relaxed text-gray-300 sm:mt-6 sm:text-base md:text-lg">
            Nikmati pengalaman workout lebih mudah bersama
            personal trainer profesional langsung dari rumahmu.
            Mulai perjalanan hidup sehatmu bersama kami.
          </p>

          {/* BUTTON */}
          <div className="mt-4 flex flex-wrap gap-2 sm:mt-9 sm:gap-4">

            {/* BOOKING */}
            <a
              href="/booking"
              className="gwo-button rounded-full bg-fit-red px-4 py-2.5 text-[10px] font-bold text-white hover:bg-red-700 sm:px-8 sm:py-4 sm:text-sm"
            >
              BOOK YOUR SESSION
            </a>

            {/* EXPLORE PROGRAM */}
            <a
              href="#program"
              className="gwo-link rounded-full border border-white/40 px-4 py-2.5 text-[10px] font-semibold text-white hover:border-fit-red hover:text-fit-red active:scale-[0.93] active:opacity-65 sm:px-8 sm:py-4 sm:text-sm"
            >
              EXPLORE PROGRAM
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroSection

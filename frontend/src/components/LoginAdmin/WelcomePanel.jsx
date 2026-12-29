import { FiActivity } from 'react-icons/fi'

function WelcomePanel() {
  return (
    <>
      {/* WELCOME PANEL DESKTOP */}
      <section className="relative hidden overflow-hidden bg-fit-red md:flex md:items-center md:justify-center">

        <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full border border-white/10" />
        <div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full border border-white/10" />
        <div className="absolute right-10 top-12 h-24 w-24 rounded-full bg-white/5" />

        <div className="relative z-10 max-w-sm px-10 text-center text-white lg:px-14">

          <div className="mx-auto mb-7 flex h-20 w-20 items-center justify-center rounded-3xl border border-white/20 bg-white/10 shadow-xl backdrop-blur-sm">
            <FiActivity size={40} strokeWidth={1.8} className="text-white" />
          </div>

          <p className="mb-3 text-xs font-semibold tracking-[0.3em] text-white/70">
            GO WORK OUT KEDIRI
          </p>

          <h2 className="text-3xl font-bold leading-tight lg:text-4xl">
            Welcome Back!
          </h2>

          <p className="mt-5 text-sm leading-relaxed text-white/80">
            Kelola aktivitas, jadwal booking, pelanggan,
            dan layanan latihan dengan mudah melalui
            halaman administrator.
          </p>

          <div className="mx-auto mt-8 h-1 w-16 rounded-full bg-white/80" />

          <p className="mt-5 text-xs text-white/70">
            Your Fitness Service Management
          </p>

        </div>
      </section>

      {/* WELCOME PANEL MOBILE */}
      <section className="relative flex min-h-[220px] items-center justify-center overflow-hidden bg-fit-red px-7 py-10 text-center text-white md:hidden">

        <div className="absolute -right-12 -top-16 h-48 w-48 rounded-full border border-white/10" />
        <div className="absolute -bottom-24 -left-10 h-48 w-48 rounded-full border border-white/10" />

        <div className="relative z-10">

          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-white/10">
            <FiActivity size={26} strokeWidth={1.8} className="text-white" />
          </div>

          <h2 className="text-2xl font-bold">
            Welcome Back!
          </h2>

          <p className="mx-auto mt-2 max-w-xs text-xs leading-relaxed text-white/80">
            Welcome to Go Work Out Kediri Admin Dashboard.
          </p>

        </div>
      </section>
    </>
  )
}

export default WelcomePanel

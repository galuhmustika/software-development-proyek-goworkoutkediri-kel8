import { FiActivity } from 'react-icons/fi'

function TransitionLogin({ aktif }) {
  return (
    <div
      className={`pointer-events-none fixed inset-0 z-[100] flex items-center justify-center bg-fit-red text-white transition-[clip-path] duration-[1800ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
        aktif
          ? '[clip-path:circle(150%_at_50%_50%)]'
          : '[clip-path:circle(0%_at_50%_50%)]'
      }`}
      aria-hidden="true"
    >
      <div
        className={`text-center transition-all duration-700 delay-500 ${
          aktif
            ? 'translate-y-0 opacity-100'
            : 'translate-y-4 opacity-0'
        }`}
      >
        <FiActivity
          className="mx-auto mb-5"
          size={52}
          strokeWidth={1.8}
        />

        <h2 className="text-2xl font-bold tracking-wide sm:text-3xl">
          GO WORK OUT KEDIRI
        </h2>

        <p className="mt-3 text-sm text-white/75">
          Preparing your dashboard...
        </p>
      </div>
    </div>
  )
}

export default TransitionLogin


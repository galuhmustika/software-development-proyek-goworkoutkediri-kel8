
import { useState } from 'react'
import {
  FiEye,
  FiEyeOff,
  FiLock,
  FiUser,
  FiArrowLeft,
} from 'react-icons/fi'

function FormLogin({ onLogin, disabled, error }) {
  const [showPassword, setShowPassword] = useState(false)
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    onLogin({ username, password })
  }

  return (
    <section className="flex items-center justify-center px-6 py-12 sm:px-12 md:px-10 lg:px-16">
      <div className="w-full max-w-md">

        {/* HEADER */}
        <div className="mb-8">
          <p className="mb-2 text-xs font-semibold tracking-[0.25em] text-fit-red">
            ADMINISTRATOR
          </p>

          <h1 className="text-3xl font-bold text-[#1F1F1F] sm:text-4xl">
            Login Admin
          </h1>

          <p className="mt-3 text-sm leading-relaxed text-gray-500">
            Masuk menggunakan akun admin untuk mengelola
            layanan Go Work Out Kediri.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">

          {/* USERNAME */}
          <div>
            <label
              htmlFor="username"
              className="mb-2 block text-xs font-semibold text-[#333333]"
            >
              Username Admin
            </label>

            <div className="flex items-center gap-3 rounded-xl border border-gray-200 bg-[#F5F5F5] px-4 transition focus-within:border-fit-red">
              <FiUser className="shrink-0 text-gray-400" size={18} />

              <input
                id="username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Masukkan username admin"
                autoComplete="username"
                required
                disabled={disabled}
                className="w-full bg-transparent py-3.5 text-sm text-[#1F1F1F] outline-none placeholder:text-gray-400"
              />
            </div>
          </div>

          {/* PASSWORD */}
          <div>
            <label
              htmlFor="password"
              className="mb-2 block text-xs font-semibold text-[#333333]"
            >
              Password
            </label>

            <div className="flex items-center gap-3 rounded-xl border border-gray-200 bg-[#F5F5F5] px-4 transition focus-within:border-fit-red">
              <FiLock className="shrink-0 text-gray-400" size={18} />

              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Masukkan password"
                autoComplete="current-password"
                required
                disabled={disabled}
                className="w-full bg-transparent py-3.5 text-sm text-[#1F1F1F] outline-none placeholder:text-gray-400"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="shrink-0 text-gray-400 transition hover:text-fit-red"
                aria-label={
                  showPassword
                    ? 'Sembunyikan password'
                    : 'Tampilkan password'
                }
              >
                {showPassword
                  ? <FiEyeOff size={18} />
                  : <FiEye size={18} />
                }
              </button>
            </div>
          </div>

          {/* ERROR */}
          {error && (
            <p className="rounded-lg bg-red-50 px-4 py-3 text-xs text-red-600">
              {error}
            </p>
          )}

          {/* LOGIN */}
          <button
            type="submit"
            disabled={disabled}
            className="w-full rounded-xl bg-fit-red py-3.5 text-sm font-semibold text-white shadow-lg shadow-red-900/20 transition duration-300 hover:-translate-y-0.5 hover:bg-red-700 disabled:cursor-wait disabled:opacity-70"
          >
            {disabled ? 'MEMPROSES...' : 'LOGIN'}
          </button>

        </form>

        {/* BACK TO HOME */}
        <a
          href="/"
          className="mt-7 flex items-center justify-center gap-2 text-xs font-medium text-gray-500 transition hover:text-fit-red"
        >
          <FiArrowLeft size={15} />
          Kembali ke Beranda
        </a>

      </div>
    </section>
  )
}

export default FormLogin

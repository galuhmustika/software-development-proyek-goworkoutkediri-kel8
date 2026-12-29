import { FiImage } from 'react-icons/fi'

function GaleriKosong({ filterAktif }) {
  return (
    <div className="flex min-h-[280px] flex-col items-center justify-center rounded-2xl border border-dashed border-[#333333] bg-[#151515] px-5 text-center">
      <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#242424]">
        <FiImage size={30} className="text-[#777777]" />
      </div>

      <h3 className="text-base font-semibold text-white">
        Belum Ada Dokumentasi
      </h3>

      <p className="mt-2 max-w-sm text-xs leading-relaxed text-[#888888] md:text-sm">
        {filterAktif === 'tanggal'
          ? 'Belum ada dokumentasi yang diunggah pada tanggal tersebut.'
          : 'Dokumentasi kegiatan latihan akan ditampilkan di sini.'}
      </p>
    </div>
  )
}

export default GaleriKosong

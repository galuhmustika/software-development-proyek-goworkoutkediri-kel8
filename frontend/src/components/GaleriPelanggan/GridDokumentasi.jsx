import CardDokumentasi from './CardDokumentasi'
import GaleriKosong from './GaleriKosong'

function GridDokumentasi({ dokumentasi, filterAktif }) {
  return (
    <>
      <div className="mb-5 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-white md:text-xl">
          Dokumentasi
        </h2>

        <span className="text-sm text-[#B8B8B8]">
          {dokumentasi.length} foto
        </span>
      </div>

      {dokumentasi.length > 0 ? (
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-5 lg:grid-cols-4">
          {dokumentasi.map((item) => (
            <CardDokumentasi
              key={item.id}
              item={item}
            />
          ))}
        </div>
      ) : (
        <GaleriKosong filterAktif={filterAktif} />
      )}
    </>
  )
}

export default GridDokumentasi

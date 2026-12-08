function CardDokumentasi({ item }) {
  const formatTanggal = (tanggal) => {
    return new Date(`${tanggal}T00:00:00`).toLocaleDateString(
      'id-ID',
      {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      }
    )
  }

  return (
    <article className="gwo-card overflow-hidden rounded-2xl border border-[#292929] bg-[#1F1F1F] hover:border-fit-red/50">
      <div className="aspect-[1.2/1] overflow-hidden bg-[#292929]">
        <img
          src={item.foto}
          alt={item.judul}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      <div className="p-3 md:p-4">
        <h3 className="truncate text-sm font-semibold text-white md:text-base">
          {item.judul}
        </h3>

        <p className="mt-2 text-xs text-[#B8B8B8]">
          {formatTanggal(item.tanggalUpload)}
        </p>
      </div>
    </article>
  )
}

export default CardDokumentasi

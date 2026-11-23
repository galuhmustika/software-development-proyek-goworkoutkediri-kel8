
import { FiCheck } from "react-icons/fi";

const daftarTahap = [
  "Program & Pelatih",
  "Pilih Jadwal",
  "Data Pelanggan",
  "Konfirmasi",
];

function ProgressBooking({ tahapAktif }) {
  return (
    <div className="w-full px-2">
      <div className="flex items-start">
        {daftarTahap.map((tahap, index) => {
          const selesai = index < tahapAktif;
          const aktif = index === tahapAktif;

          return (
            <div
              key={tahap}
              className="relative flex flex-1 flex-col items-center"
            >
              {/* GARIS PENGHUBUNG */}
              {index < daftarTahap.length - 1 && (
                <div
                  className="absolute left-1/2 top-[18px] h-1 w-full"
                >
                  <div
                    className={`h-full w-full transition-colors duration-300 ${
                      selesai ? "bg-fit-red" : "bg-white/10"
                    }`}
                  />
                </div>
              )}

              {/* NOMOR TAHAP */}
              <div
                className={`relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 transition-all duration-300 ${
                  selesai
                    ? "border-fit-red bg-fit-red text-white"
                    : aktif
                    ? "border-fit-red bg-black-88 text-fit-red"
                    : "border-white/20 bg-black-88 text-gray-soft"
                }`}
              >
                {selesai ? (
                  <FiCheck size={18} />
                ) : (
                  <span className="text-sm font-bold">
                    {index + 1}
                  </span>
                )}
              </div>

              {/* NAMA TAHAP */}
              <p
                className={`mt-3 w-full text-center text-[9px] font-semibold sm:text-xs ${
                  aktif || selesai
                    ? "text-fit-red"
                    : "text-gray-soft"
                }`}
              >
                {tahap}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default ProgressBooking;

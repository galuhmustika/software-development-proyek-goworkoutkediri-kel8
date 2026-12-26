
import { useEffect, useState } from "react";

import {
  FiUser,
  FiUsers,
  FiCheck,
} from "react-icons/fi";

import api from "../../services/api";

// DATA PROGRAM
// Harga dan identitas program mengikuti kesepakatan Go Work Out Kediri.
const daftarProgram = [
  {
    id: "personal",
    nama: "Personal Home",
    deskripsi:
      "Latihan privat bersama pelatih secara langsung di rumah.",
    harga: "Rp30.000",
    satuan: "/ sesi",
    icon: FiUser,
    fitur: [
      "Latihan secara personal",
      "Pendampingan satu pelatih",
      "Lokasi latihan di rumah",
    ],
  },
  {
    id: "group",
    nama: "Group Home",
    deskripsi:
      "Nikmati pengalaman workout bersama teman atau kelompok.",
    harga: "Rp25.000",
    satuan: "/ orang",
    icon: FiUsers,
    fitur: [
      "Latihan bersama kelompok",
      "Lebih seru bersama teman",
      "Biaya transportasi satu kali untuk kelompok",
    ],
  },
];

// GAMBAR CADANGAN BERDASARKAN ID PELATIH
// Digunakan jika API belum mengirimkan foto pelatih.
const gambarPelatih = {
  1: "/images/owner.jpeg",
  2: "/images/ardian.jpeg",
  3: "/images/erika.jpeg",
  4: "/images/galuh.jpeg",
  5: "/images/vena.jpeg",
};

function PilihProgram({ dataBooking, updateData }) {
  const [daftarPelatih, setDaftarPelatih] = useState([]);
  const [loadingPelatih, setLoadingPelatih] = useState(true);
  const [errorPelatih, setErrorPelatih] = useState("");

  // URL dasar backend, tanpa /api
  const backendUrl = (import.meta.env.VITE_API_URL || "")
    .replace(/\/api\/?$/, "");

  // Mengubah path foto dari backend menjadi URL yang bisa ditampilkan
  const getFotoPelatih = (foto, id) => {
    if (!foto) {
      return gambarPelatih[id] || "/images/owner.jpeg";
    }

    if (foto.startsWith("http://") || foto.startsWith("https://")) {
      return foto;
    }

    if (foto.startsWith("/")) {
      return `${backendUrl}${foto}`;
    }

    return `${backendUrl}/${foto}`;
  };

  // MENGAMBIL DATA PELATIH DARI BACKEND
  useEffect(() => {
    let isMounted = true;

    const fetchPelatih = async () => {
      try {
        setLoadingPelatih(true);
        setErrorPelatih("");

        const response = await api.get("/pelatih");

        // Menyesuaikan beberapa kemungkinan format response API
        const hasil =
          response.data?.data?.data ||
          response.data?.data ||
          response.data?.pelatih ||
          response.data;

        if (!Array.isArray(hasil)) {
          throw new Error("Format data pelatih dari server tidak sesuai.");
        }

        const dataPelatih = hasil.map((item) => {
          const id = Number(
            item.id_pelatih ?? item.id ?? item.id_trainer
          );

          return {
            id,
            nama:
              item.nama_pelatih ||
              item.nama ||
              item.name ||
              "Nama Pelatih",

            deskripsi:
              item.deskripsi ||
              item.spesialisasi ||
              item.jabatan ||
              "Personal Trainer",

            image: getFotoPelatih(
              item.foto ||
              item.foto_pelatih ||
              item.foto_profil ||
              item.image ||
              item.url_foto,
              id
            ),
          };
        });

        if (isMounted) {
          setDaftarPelatih(dataPelatih);
        }
      } catch (error) {
        console.error("Gagal mengambil data pelatih:", error);

        if (isMounted) {
          setErrorPelatih(
            error.response?.data?.message ||
            error.message ||
            "Gagal mengambil data pelatih dari server."
          );
        }
      } finally {
        if (isMounted) {
          setLoadingPelatih(false);
        }
      }
    };

    fetchPelatih();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <div className="space-y-10">

      {/* BAGIAN PILIH PROGRAM */}
      <section>
        <div className="mb-6">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-fit-red">
            STEP 01 — PROGRAM
          </p>

          <h2 className="text-xl font-bold md:text-2xl">
            Pilih Program Workout
          </h2>

          <p className="mt-2 text-sm leading-relaxed text-gray-soft">
            Tentukan program workout yang sesuai dengan kebutuhanmu.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {daftarProgram.map((program) => {
            const Icon = program.icon;

            const terpilih =
              dataBooking.program === program.id;

            return (
              <button
                type="button"
                key={program.id}
                onClick={() =>
                  updateData("program", program.id)
                }
                className={`group relative overflow-hidden rounded-xl border p-5 text-left transition-all duration-300 md:p-6 ${
                  terpilih
                    ? "border-fit-red bg-fit-red/10"
                    : "border-white/10 bg-black hover:border-fit-red/50"
                }`}
              >
                {/* TANDA PILIHAN */}
                {terpilih && (
                  <div className="absolute right-4 top-4 flex h-7 w-7 items-center justify-center rounded-full bg-fit-red text-white">
                    <FiCheck size={17} />
                  </div>
                )}

                {/* ICON */}
                <div
                  className={`mb-5 flex h-12 w-12 items-center justify-center rounded-xl transition-colors ${
                    terpilih
                      ? "bg-fit-red text-white"
                      : "bg-fit-red/10 text-fit-red"
                  }`}
                >
                  <Icon size={25} />
                </div>

                {/* NAMA PROGRAM */}
                <h3 className="text-lg font-bold">
                  {program.nama}
                </h3>

                <p className="mt-2 min-h-10 text-xs leading-relaxed text-gray-soft">
                  {program.deskripsi}
                </p>

                {/* HARGA */}
                <div className="mt-5">
                  <span className="text-xl font-extrabold text-fit-red">
                    {program.harga}
                  </span>

                  <span className="ml-1 text-xs text-gray-soft">
                    {program.satuan}
                  </span>
                </div>

                {/* FITUR */}
                <div className="mt-5 space-y-2 border-t border-white/10 pt-4">
                  {program.fitur.map((fitur) => (
                    <div
                      key={fitur}
                      className="flex items-start gap-2 text-xs text-gray-soft"
                    >
                      <FiCheck
                        className="mt-0.5 shrink-0 text-fit-red"
                        size={14}
                      />
                      <span>{fitur}</span>
                    </div>
                  ))}
                </div>

                <p
                  className={`mt-5 text-xs font-bold uppercase tracking-wider ${
                    terpilih
                      ? "text-fit-red"
                      : "text-gray-soft group-hover:text-fit-red"
                  }`}
                >
                  {terpilih
                    ? "Program Terpilih"
                    : "Pilih Program"}
                </p>
              </button>
            );
          })}
        </div>

        {/* INFORMASI BIAYA */}
        {dataBooking.program === "personal" && (
          <div className="mt-4 rounded-lg border border-fit-red/20 bg-fit-red/5 p-4">
            <p className="text-xs leading-relaxed text-gray-soft">
              <span className="font-bold text-fit-red">
                Informasi:
              </span>{" "}
              Biaya transportasi Personal Home akan disesuaikan
              dengan lokasi pelanggan.
            </p>
          </div>
        )}

        {dataBooking.program === "group" && (
          <div className="mt-4 rounded-lg border border-fit-red/20 bg-fit-red/5 p-4">
            <p className="text-xs leading-relaxed text-gray-soft">
              <span className="font-bold text-fit-red">
                Informasi:
              </span>{" "}
              Biaya transportasi Group Home dihitung satu kali
              untuk kelompok, bukan per orang.
            </p>
          </div>
        )}
      </section>

      {/* BAGIAN PILIH PELATIH */}
      <section>
        <div className="mb-6">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-fit-red">
            STEP 01 — TRAINER
          </p>

          <h2 className="text-xl font-bold md:text-2xl">
            Pilih Pelatih
          </h2>

          <p className="mt-2 text-sm leading-relaxed text-gray-soft">
            Pilih satu pelatih yang kamu inginkan untuk
            mendampingi sesi workout-mu.
          </p>
        </div>

        {/* LOADING */}
        {loadingPelatih && (
          <div className="rounded-xl border border-white/10 bg-black p-8 text-center">
            <div className="mx-auto mb-3 h-8 w-8 animate-spin rounded-full border-2 border-white/20 border-t-fit-red" />

            <p className="text-sm text-gray-soft">
              Memuat daftar pelatih...
            </p>
          </div>
        )}

        {/* ERROR */}
        {!loadingPelatih && errorPelatih && (
          <div className="rounded-xl border border-red-500/30 bg-red-500/5 p-5 text-center">
            <p className="text-sm text-red-400">
              {errorPelatih}
            </p>

            <p className="mt-2 text-xs text-gray-soft">
              Pastikan backend aktif dan endpoint GET /pelatih tersedia.
            </p>
          </div>
        )}

        {/* DATA PELATIH */}
        {!loadingPelatih &&
          !errorPelatih &&
          daftarPelatih.length > 0 && (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
              {daftarPelatih.map((pelatih) => {
                const terpilih =
                  Number(dataBooking.pelatih) === pelatih.id;

                return (
                  <button
                    type="button"
                    key={pelatih.id}
                    onClick={() =>
                      updateData("pelatih", String(pelatih.id))
                    }
                    className={`group overflow-hidden rounded-xl border text-left transition-all duration-300 ${
                      terpilih
                        ? "border-fit-red bg-fit-red/10"
                        : "border-white/10 bg-black hover:border-fit-red/50"
                    }`}
                  >
                    {/* FOTO PELATIH */}
                    <div className="relative aspect-[4/5] overflow-hidden bg-white/5">
                      <img
                        src={pelatih.image}
                        alt={`Foto ${pelatih.nama}`}
                        onError={(e) => {
                          e.currentTarget.src =
                            gambarPelatih[pelatih.id] ||
                            "/images/owner.jpeg";
                        }}
                        className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                      />

                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

                      {/* TANDA PILIHAN */}
                      {terpilih && (
                        <div className="absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-full bg-fit-red text-white">
                          <FiCheck size={17} />
                        </div>
                      )}
                    </div>

                    {/* INFORMASI PELATIH */}
                    <div className="p-3 md:p-4">
                      <h3 className="text-sm font-bold">
                        {pelatih.nama}
                      </h3>

                      <p className="mt-1 text-[10px] leading-relaxed text-gray-soft">
                        {pelatih.deskripsi}
                      </p>

                      <p
                        className={`mt-3 text-[10px] font-bold uppercase tracking-wider ${
                          terpilih
                            ? "text-fit-red"
                            : "text-gray-soft group-hover:text-fit-red"
                        }`}
                      >
                        {terpilih
                          ? "Terpilih"
                          : "Pilih Pelatih"}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          )}

        {/* JIKA DATA KOSONG */}
        {!loadingPelatih &&
          !errorPelatih &&
          daftarPelatih.length === 0 && (
            <div className="rounded-xl border border-white/10 bg-black p-6 text-center">
              <p className="text-sm text-gray-soft">
                Belum ada data pelatih yang tersedia.
              </p>
            </div>
          )}

        {/* PERINGATAN JIKA BELUM LENGKAP */}
        {(!dataBooking.program || !dataBooking.pelatih) && (
          <p className="mt-5 text-xs text-gray-soft">
            * Kamu wajib memilih satu program dan satu pelatih
            untuk melanjutkan.
          </p>
        )}
      </section>
    </div>
  );
}

export default PilihProgram;

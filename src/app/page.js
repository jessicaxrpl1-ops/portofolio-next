
import Hero from "./components/Hero";
import SkillCard from "./components/SkillCard";

// Komponen Kartu
function Kartu({ judul, children }) {
  return (
    <div className="rounded-xl bg-white p-6 shadow-md">
      <h2 className="mb-4 text-xl font-bold text-utama">
        {judul}
      </h2>
      {children}
    </div>
  );
}

// Data Keahlian
const skills = [
  { nama: "HTML", level: "Menengah" },
  { nama: "CSS", level: "Menengah" },
  { nama: "Git dan GitHub", level: "Dasar" },
  { nama: "Desain poster dengan Canva", level: "Mahir" },
  { nama: "JavaScript", level: "Dasar" },
];

// Data Hobi
const hobi = [
  "Mendengarkan musik",
  "Menonton film",
  "Bermain badminton",
];

// Data Ciita-cita
const rencana = [
  "Menuntaskan Kelas Industri UBIG sampai Semester 4",
  "Magang di perusahaan teknologi",
  "Bekerja sebagai Web Developer",
];

// Data Jadwal Belajar
const jadwalBelajar = [
  {
    hari: "Selasa",
    waktu: "18.30 - 20.00",
    kegiatan: "Membaca materi di modul",
  },
  {
    hari: "Kamis",
    waktu: "18.30 - 21.00",
    kegiatan: "Mengerjakan tugas praktik",
  },
  {
    hari: "Sabtu",
    waktu: "19.30 - 20.30",
    kegiatan: "Merekam video dan menulis laporan",
  },
];

export default function Home() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-10">

      {/* Hero */}
      <Hero
        nama="Jessica Amelia Sachi"
        tagline="Siswa kelas X SMK, calon Junior Web Developer di Kelas Industri UBIG."
      />

      {/* Tentang Saya */}
      <div className="mt-10">
        <Kartu judul="Tentang Saya">
          <p className="text-gray-600">
            Halo! Saya Jessica Amelia Sachi, saya tinggal di
            Blitar dan senang mencoba hal baru di dunia teknologi.
            Saya ingin membuat website yang bermanfaat untuk
            sekolah dan UMKM di sekitar rumah.
          </p>
        </Kartu>
      </div>

      {/* Hobi dan Rencana */}
      <div className="mt-10 grid gap-6 md:grid-cols-2">

        <Kartu judul="Hobi">
          <ul className="list-disc pl-5 text-gray-600">
            {hobi.map((hobiItem, index) => (
              <li key={index}>{hobiItem}</li>
            ))}
          </ul>
        </Kartu>

        <Kartu judul="Cita-cita">
          <p className="text-gray-600">
            Menjadi <strong>Full Stack Developer. </strong>
            Langkah yang saya rencanakan:
          </p>

          <ol className="mt-6 list-decimal space-y-2 pl-10 text-gray-600">
            {rencana.map((rencanaItem, index) => (
              <li key={index}>{rencanaItem}</li>
            ))}
          </ol>
        </Kartu>

      </div>


{/* Keahlian */}
<section className="mt-10 mb-10">
  <h2 className="mb-4 text-2xl font-bold text-utama">
    Keahlian
  </h2>

  <div className="grid gap-4 md:grid-cols-3">
    {skills.map((skill) => (
      <SkillCard
        key={skill.nama}
        nama={skill.nama}
        level={skill.level}
      />
    ))}
  </div>
</section>


{/* Jadwal Belajar */}
<Kartu judul="Jadwal Belajar">
  <div className="overflow-x-auto">
    <table className="w-full border-collapse border border-gray-300 text-left text-sm">
      <thead className="bg-utama text-white">
        <tr>
          <th className="border border-gray-300 p-3">Hari</th>
          <th className="border border-gray-300 p-3">Waktu</th>
          <th className="border border-gray-300 p-3">Kegiatan</th>
        </tr>
      </thead>

      <tbody>
        {jadwalBelajar.map((item) => (
          <tr key={item.hari}>
            <td className="border border-gray-300 p-3">
              {item.hari}
            </td>
            <td className="border border-gray-300 p-3">
              {item.waktu}
            </td>
            <td className="border border-gray-300 p-3">
              {item.kegiatan}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
</Kartu>

    </main>
  );
}
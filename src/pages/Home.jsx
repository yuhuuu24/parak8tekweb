import profile from "../assets/profile.jpg";

export default function Home() {
  return (
    <div className="bg-[#3E2C23] text-[#F5EDE4] scroll-smooth">

      {/* ================= HERO ================= */}
      <section
        id="beranda"
        className="min-h-screen flex flex-col justify-center items-center text-center px-6 animate-fadeUp"
      >
        <h1 className="text-4xl md:text-5xl font-bold mb-4 tracking-wide">
          Liviya Afriani Pratama
        </h1>
        <p className="text-xl md:text-2xl text-[#E6D5C3]">
          Mahasiswa Sistem Informasi
        </p>
      </section>

      {/* ================= TENTANG ================= */}
      <section
        id="tentang"
        className="bg-[#8D6E63] py-20 px-6 animate-fadeUp delay-150"
      >
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold mb-6">Tentang Saya</h2>
          <hr className="mb-8 border-[#F5EDE4]" />

          <p className="mb-10 text-lg leading-relaxed">
            Halo! Saya adalah mahasiswa Sistem Informasi yang tertarik pada
            pengembangan web. Saya menyukai desain antarmuka yang elegan
            serta pembuatan website yang sederhana namun fungsional.
          </p>

          <div className="flex justify-center">
            <img
              src={profile}
              alt="Liviya Afriani Pratama"
              className="w-44 h-44 rounded-full border-4 border-[#F5EDE4] shadow-xl
              hover:scale-105 transition duration-500"
            />
          </div>
        </div>
      </section>

      {/* ================= HOBI ================= */}
      <section className="bg-[#7A5C50] py-16 px-6 animate-fadeUp delay-300">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold mb-8">Hobi Saya</h2>

          <div className="flex flex-wrap gap-4">
            {[
              "Main Roblox",
              "Nonton One Piece",
              "Baca Komik",
              "Tidur",
              "Traveling",
              "Jajan",
            ].map((hobi, index) => (
              <span
                key={index}
                className="px-6 py-2 bg-[#5A4034] rounded-full
                hover:bg-[#4A342A] hover:-translate-y-1
                transition-all duration-300"
              >
                {hobi}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ================= PORTOFOLIO ================= */}
      <section
        id="portofolio"
        className="bg-[#F5EDE4] text-[#3E2C23] py-20 px-6 animate-fadeUp delay-500"
      >
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-8">Portofolio</h2>

          <div
            className="bg-white rounded-3xl shadow-2xl p-10
            hover:scale-[1.02] transition duration-500"
          >
            <h3 className="text-2xl font-bold mb-4">
              Random Indonesia Facts
            </h3>

            <p className="mb-6">
              Website sederhana yang menampilkan fakta unik tentang
              Indonesia secara acak menggunakan tailwind.
            </p>

            <a
              href="https://yuhuuu24.github.io/2400016066_Liviya-Afriani-Pratama_Kelas-A/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-8 py-3 bg-[#8D6E63] text-white
              rounded-full hover:bg-[#6D4C41]
              hover:scale-105 transition-all duration-300"
            >
              Kunjungi Website →
            </a>
          </div>
        </div>
      </section>

      {/* ================= KONTAK ================= */}
      <section
        id="kontak"
        className="bg-[#3E2C23] py-20 px-6 animate-fadeUp delay-700"
      >
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-10">Kontak Saya</h2>

          <div className="flex flex-col md:flex-row justify-center gap-6">

            <div
              className="bg-[#5A4034] px-10 py-4 rounded-2xl
              hover:bg-[#4A342A] hover:-translate-y-1
              transition-all duration-300"
            >
              <p className="text-sm opacity-80">Email</p>
              <p className="font-medium">
                2400016066@webmail.uad.ac.id
              </p>
            </div>

            <a
              href="https://www.instagram.com/liviya24_?igsh=bHBpaHJkOWpodXNt"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#5A4034] px-10 py-4 rounded-2xl
              hover:bg-[#4A342A] hover:-translate-y-1
              transition-all duration-300"
            >
              <p className="text-sm opacity-80">Instagram</p>
              <p className="font-medium">@liviya24_</p>
            </a>

          </div>
        </div>
      </section>

    </div>
  );
}

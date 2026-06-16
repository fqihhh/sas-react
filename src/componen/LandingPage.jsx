import logo from "../assets/logo.webp";

export default function App() {
  return (
    <div className="min-h-screen bg-black text-white">
      <nav className="flex items-center justify-between px-8 py-6">
        <div className="flex items-center gap-3">
          <img
            src={logo}
            alt="Logo Arsyad"
            className="w-10 h-10 rounded-full border-2 border-amber-400"
          />

          <h1 className="text-2xl font-bold">
            AF<span className="text-amber-400">.</span>
          </h1>
        </div>

        <ul className="hidden md:flex gap-8 text-zinc-400">
          <li className="cursor-pointer hover:text-amber-400">Home</li>
          <li className="cursor-pointer hover:text-amber-400">About</li>
          <li className="cursor-pointer hover:text-amber-400">Projects</li>
          <li className="cursor-pointer hover:text-amber-400">Contact</li>
        </ul>
      </nav>

      <section className="flex flex-col items-center justify-center text-center px-6 py-16">
        <div className="w-72 h-72 overflow-hidden rounded-full border-4 border-amber-400 shadow-[0_0_30px_rgba(251,191,36,0.5)]">
          <img
            src={logo}
            alt="Foto Profil Arsyad Faqih Alhisyami"
            className="w-full h-full object-cover"
          />
        </div>

        <h1 className="mt-8 text-5xl md:text-7xl font-extrabold">
          Arsyad Faqih Alhisyami
        </h1>

        <h2 className="mt-4 text-xl md:text-2xl">
          <span className="text-zinc-400">Frontend</span>{" "}
          <span className="text-amber-400 font-semibold">Developer</span>
        </h2>

        <p className="max-w-2xl mt-6 text-zinc-400 leading-relaxed">
          Ana adalah siswa IT yang sedang mempelajari HTML, CSS,
          JavaScript, React JS, Tailwind CSS, serta Git & GitHub.
          Ana senang membangun website modern, responsif, dan
          interaktif dengan tampilan yang menarik serta pengalaman
          pengguna yang nyaman.
        </p>

        <div className="flex gap-4 mt-8">
          <button className="px-6 py-3 bg-amber-400 text-black font-semibold rounded-lg hover:scale-105 transition">
            Hire Me
          </button>

          <button className="px-6 py-3 border border-zinc-700 rounded-lg hover:border-amber-400 hover:text-amber-400 transition">
            View Projects
          </button>
        </div>
      </section>
    </div>
  );
}
import heroLogo from "../../assets/logo/hero/hero_logo.png";
import { navLinks } from "../../data/navigation.js";

function Navbar() {
  return (
    <header className="fixed top-0 left-0 z-50 w-full border-b border-white/10 bg-zinc-950/70 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">

        {/* Logo */}
        <div className="flex items-center gap-3">

          <img
            src={heroLogo}
            alt="Kmy Studios"
            className="w-25 "
          />

        </div>

        {/* Menu */}
        <nav className="hidden md:flex items-center gap-8">
        {navLinks.map((link) => (
            <a
            key={link.name}
            href={link.href}
            className="text-zinc-300 transition duration-300 hover:text-yellow-400"
            >
            {link.name}
            </a>
        ))}
        </nav>

        {/* CTA */}
        <button className="rounded-xl bg-yellow-400 px-5 py-3 font-semibold text-black shadow-lg shadow-yellow-500/20 transition duration-300 hover:-translate-y-1 hover:bg-yellow-300 hover:shadow-xl active:scale-95">

        Start Project

        </button>

      </div>
    </header>
  );
}

export default Navbar;
import { Link } from "@tanstack/react-router";
import logo from "@/assets/logo.png";

export function Navbar({ solid = false }: { solid?: boolean } = {}) {
  return (
    <header
      className={
        solid
          ? "fixed top-0 inset-x-0 z-50 bg-white"
          : "fixed top-0 inset-x-0 z-50 bg-gradient-to-b from-white/90 via-white/60 to-transparent"
      }
    >
      <nav className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-4 lg:px-12">
        <Link to="/" className="flex items-center gap-3">
          <img
            src={logo}
            alt="Sketchers 3D"
            className="h-[70px] w-auto md:h-24"
          />
        </Link>
        <Link
          to="/contact"
          className="rounded-none border border-[#111111] bg-transparent px-6 py-2.5 text-[11px] uppercase tracking-[0.22em] text-[#111111] transition-all hover:bg-[#111111] hover:text-white"
        >
          Contact
        </Link>
      </nav>
    </header>
  );
}

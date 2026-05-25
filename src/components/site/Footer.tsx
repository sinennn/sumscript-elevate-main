import { Link } from "@tanstack/react-router";
import logo from "@/assets/logo.png";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-border bg-wine-deep text-white/85">
      <div className="container-x grid gap-10 py-16 md:grid-cols-4">
        <div className="md:col-span-1">
          <div className="flex items-center gap-3">
            <img src={logo} alt="Sumscript Schools" className="h-12 w-12 rounded-full bg-white p-1" />
            <div>
              <div className="font-display text-lg text-white">Sumscript Schools</div>
              <div className="text-xs uppercase tracking-widest text-white/60">Uyo, Nigeria</div>
            </div>
          </div>
          <p className="mt-5 max-w-xs text-sm text-white/70">
            A premier nursery and primary institution shaping disciplined,
            curious, and globally competitive young learners.
          </p>
        </div>
        <div>
          <div className="mb-4 text-xs font-semibold uppercase tracking-widest text-white/60">Explore</div>
          <ul className="space-y-2.5 text-sm">
            <li><Link to="/about" className="hover:text-white">About</Link></li>
            <li><Link to="/academics" className="hover:text-white">Academics</Link></li>
            <li><Link to="/admissions" className="hover:text-white">Admissions</Link></li>
            <li><Link to="/gallery" className="hover:text-white">Gallery</Link></li>
          </ul>
        </div>
        <div>
          <div className="mb-4 text-xs font-semibold uppercase tracking-widest text-white/60">Contact</div>
          <ul className="space-y-2.5 text-sm text-white/80">
            <li>No. 2 Phenson Street, Abak Road</li>
            <li>Federal Housing Estate, Uyo</li>
            <li>info@sumscriptschools.com</li>
            <li>+234 802 350 1585</li>
          </ul>
        </div>
        <div>
          <div className="mb-4 text-xs font-semibold uppercase tracking-widest text-white/60">Visit</div>
          <p className="text-sm text-white/70">
            Mon – Fri · 7:30 AM – 4:30 PM<br />
            Saturday tours by appointment
          </p>
          <Link
            to="/admissions"
            className="mt-5 inline-flex rounded-full bg-white px-5 py-2.5 text-sm font-medium text-wine-deep hover:bg-white/90"
          >
            Begin Application
          </Link>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-2 py-6 text-xs text-white/50 md:flex-row">
          <span>© {new Date().getFullYear()} Sumscript Schools. All rights reserved.</span>
          <span>Learning Makes You King.</span>
        </div>
      </div>
    </footer>
  );
}

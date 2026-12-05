import { Link, NavLink } from "react-router-dom";
import { GraduationCap } from "lucide-react";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white">
      <div className="container-page flex h-14 items-center justify-between">
        <Link to="/" className="flex items-center gap-2 font-semibold">
          <GraduationCap className="h-5 w-5 text-accent" aria-hidden="true" />
          Gen AI with JS
        </Link>
        <nav className="flex items-center gap-1 text-sm">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `rounded-md px-3 py-2 ${isActive ? "text-accent" : "text-slate-600 hover:text-ink"}`
            }
          >
            Course
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

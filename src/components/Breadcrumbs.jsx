import { Link, useLocation } from "react-router-dom";

const LABELS = {
  home: "Inicio",
  libros: "Libros",
  acerca: "Acerca",
  contactos: "Contactos",
};

export default function Breadcrumbs() {
  const { pathname } = useLocation();
  const segs = pathname.split("/").filter(Boolean);

  // Determine current top-level segment
  const segment = segs[0] || "home";

  const isHome = segment === "home" && (segs.length === 0 || segs.length === 1);

  const currentLabel = LABELS[segment] || segment.charAt(0).toUpperCase() + segment.slice(1);

  return (
    <nav aria-label="Breadcrumb" className="w-full">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <ol className="flex items-center gap-2 text-sm text-slate-600 py-3">
          {isHome ? (
            <li aria-current="page" className="text-slate-800 font-medium">
              {LABELS.home}
            </li>
          ) : (
            <>
              <li>
                <Link to="/home" className="text-slate-600 hover:text-slate-800">
                  {LABELS.home}
                </Link>
              </li>
              <li className="text-slate-400 select-none">&gt;</li>
              <li aria-current="page" className="text-slate-800 font-medium">
                {currentLabel}
              </li>
            </>
          )}
        </ol>
      </div>
    </nav>
  );
}

export default function GoogleViewer({ book, onClose }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4 py-6">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      ></div>

      {/* Modal panel */}
      <div className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white shadow-2xl">
        {/* ── Close button ── */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-600 transition hover:bg-slate-200 hover:text-slate-900"
          aria-label="Cerrar"
        >
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-5 w-5">
            <path d="M6.28 5.22a.75.75 0 00-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 101.06 1.06L10 11.06l3.72 3.72a.75.75 0 101.06-1.06L11.06 10l3.72-3.72a.75.75 0 00-1.06-1.06L10 8.94 6.28 5.22z" />
          </svg>
        </button>

        {/* ── Top section: cover + metadata side by side ── */}
        <div className="flex flex-col sm:flex-row gap-0">
          {/* Book cover */}
          {book?.thumbnail && (
            <div className="shrink-0 sm:w-56 md:w-64 bg-slate-100">
              <img
                src={book.thumbnail}
                alt={book?.title || "Portada"}
                className="w-full h-full object-cover sm:rounded-tl-3xl"
                onError={(e) => {
                  e.currentTarget.src =
                    "https://via.placeholder.com/300x420?text=Portada";
                }}
              />
            </div>
          )}

          {/* Info column */}
          <div className="flex-1 px-6 py-6 sm:py-8 sm:px-8">
            {/* Title + subtitle */}
            <h2 className="text-2xl font-semibold leading-tight text-slate-900 pr-8">
              {book?.title || "Libro"}
            </h2>
            {book?.subtitle && (
              <p className="mt-1 text-sm italic text-slate-500">
                {book.subtitle}
              </p>
            )}

            {/* Author */}
            <p className="mt-3 flex items-center gap-2 text-sm text-slate-700">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4 text-slate-400">
                <path d="M10 8a3 3 0 100-6 3 3 0 000 6zM3.465 14.493a1.23 1.23 0 00.41 1.412A9.957 9.957 0 0010 18c2.31 0 4.438-.784 6.131-2.1.43-.333.604-.903.408-1.41a7.002 7.002 0 00-13.074.003z" />
              </svg>
              {book?.authors || "Desconocido"}
            </p>

            {/* Price pill — accent style, prominent but elegant */}
            {book?.price && (
              <span className="mt-4 inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3.5 py-1 text-sm font-semibold text-emerald-700 ring-1 ring-inset ring-emerald-200">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="currentColor" className="h-3.5 w-3.5">
                  <path fillRule="evenodd" d="M15.28 8.53a.75.75 0 00-1.06-1.06l-2.22 2.22V1.75a.75.75 0 00-1.5 0v7.94l-2.22-2.22a.75.75 0 00-1.06 1.06l3.5 3.5a.75.75 0 001.06 0l3.5-3.5z" clipRule="evenodd" />
                  <path fillRule="evenodd" d="M1.5 13.75a.75.75 0 01.75-.75h4a.75.75 0 010 1.5h-4a.75.75 0 01-.75-.75z" clipRule="evenodd" />
                </svg>
                {book.price}
              </span>
            )}

            {/* Metadata grid */}
            <div className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3">
              <div>
                <p className="text-[0.65rem] uppercase tracking-widest text-slate-400 font-medium">
                  Fecha de publicación
                </p>
                <p className="mt-0.5 text-sm text-slate-800">
                  {book?.publishedDate || "Desconocida"}
                </p>
              </div>
              <div>
                <p className="text-[0.65rem] uppercase tracking-widest text-slate-400 font-medium">
                  Editorial
                </p>
                <p className="mt-0.5 text-sm text-slate-800">
                  {book?.publisher || "Desconocida"}
                </p>
              </div>
              <div>
                <p className="text-[0.65rem] uppercase tracking-widest text-slate-400 font-medium">
                  Versión
                </p>
                <p className="mt-0.5 text-sm text-slate-800">
                  {book?.contentVersion || "Desconocida"}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* ── Description section ── */}
        {book?.fullDescription && (
          <div className="border-t border-slate-100 px-6 py-6 sm:px-8">
            <p className="text-xs uppercase tracking-widest text-slate-400 font-medium mb-2">
              Descripción
            </p>
            <p className="text-sm leading-7 text-slate-700">
              {book.fullDescription}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

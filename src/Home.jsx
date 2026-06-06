import { useEffect, useState } from "react";
import Breadcrumbs from "./components/Breadcrumbs.jsx";
import { Link } from "react-router-dom";
import GoogleViewer from "./GoogleViewer";
import { useCart } from "./context/CartContext";

export default function Home() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [viewerOpen, setViewerOpen] = useState(false);
  const [selectedBook, setSelectedBook] = useState(null);
  const { addToCart } = useCart();

  useEffect(() => {
    const controller = new AbortController();
    const searchTerms = [
      "magia",
      "novela",
      "ficción",
      "literatura",
      "clásico",
      "aventura",
      "historia",
      "fantasía",
    ];
    const randomTerm = searchTerms[Math.floor(Math.random() * searchTerms.length)];

    const apiKey = import.meta.env.VITE_GOOGLE_BOOKS_KEY;
    const baseUrl = `https://www.googleapis.com/books/v1/volumes?q=${encodeURIComponent(
      randomTerm
    )}&langRestrict=es&maxResults=8`;
    const url = apiKey ? `${baseUrl}&key=${apiKey}` : baseUrl;

    fetch(url, { signal: controller.signal })
      .then((response) => response.json())
      .then((data) => {
        if (!data.items) {
          throw new Error("No se encontraron libros");
        }

        const loadedBooks = data.items.map((item) => {
          const info = item.volumeInfo || {};
          const thumb =
            info.imageLinks?.thumbnail || info.imageLinks?.smallThumbnail ||
            "https://via.placeholder.com/300x420?text=Portada";
          const httpsThumb = thumb.replace("http://", "https://");

          // Try to extract an ISBN identifier (prefer ISBN_13 then ISBN_10)
          let viewerIdentifier = null;
          if (info.industryIdentifiers && Array.isArray(info.industryIdentifiers)) {
            const isbn13 = info.industryIdentifiers.find(
              (id) => id.type === "ISBN_13"
            );
            const isbn10 = info.industryIdentifiers.find(
              (id) => id.type === "ISBN_10"
            );
            if (isbn13 && isbn13.identifier) {
              viewerIdentifier = `ISBN:${isbn13.identifier}`;
            } else if (isbn10 && isbn10.identifier) {
              viewerIdentifier = `ISBN:${isbn10.identifier}`;
            }
          }

          // fallback to the Google Books volume id
          if (!viewerIdentifier && item.id) viewerIdentifier = item.id;

          const cleanedDescription = info.description
            ? info.description.replace(/(<([^>]+)>)/gi, "")
            : "Sin descripción disponible.";

          return {
            id: item.id,
            viewerIdentifier,
            title: info.title || "Libro Ejemplo",
            subtitle: info.subtitle || "",
            authors: info.authors?.join(", ") || "Autor desconocido",
            publishedDate: info.publishedDate || "Fecha desconocida",
            publisher: info.publisher || "Editorial desconocida",
            contentVersion: info.contentVersion || "Versión desconocida",
            price: "$19.99",
            description: cleanedDescription.slice(0, 120),
            fullDescription: cleanedDescription,
            thumbnail: httpsThumb,
          };
        });

        setBooks(loadedBooks);
        setError(null);
      })
      .catch((fetchError) => {
        if (fetchError.name !== "AbortError") {
          setError("No se pudieron cargar las portadas. Usa el contenido de ejemplo.");
          setBooks([]);
        }
      })
      .finally(() => {
        setLoading(false);
      });

    return () => controller.abort();
  }, []);

  const bookCards = books.length
    ? books
    : [
      {
        id: "fallback-1",
        title: "Libro Ejemplo 1",
        subtitle: "Novela breve",
        authors: "Autor Ejemplo",
        publishedDate: "2024",
        publisher: "Editorial Ejemplo",
        contentVersion: "1.0",
        price: "$19.99",
        description: "Un libro ligero con un toque de aventura.",
        fullDescription:
          "Un libro ligero con un toque de aventura. Esta novela sigue la historia de un personaje que explora mundos imaginarios mientras descubre el valor de la amistad.",
        thumbnail: "https://via.placeholder.com/300x420?text=Libro+1",
      },
      {
        id: "fallback-2",
        title: "Libro Ejemplo 2",
        subtitle: "Realismo mágico",
        authors: "Autor Ejemplo",
        publishedDate: "2023",
        publisher: "Editorial Ejemplo",
        contentVersion: "1.0",
        price: "$24.99",
        description: "Un relato encantador con magia y misterio.",
        fullDescription:
          "Un relato encantador con magia y misterio. Este libro lleva al lector por una ciudad donde lo cotidiano y lo fantástico se mezclan para crear una experiencia inolvidable.",
        thumbnail: "https://via.placeholder.com/300x420?text=Libro+2",
      },
      {
        id: "fallback-3",
        title: "Libro Ejemplo 3",
        subtitle: "Clásico moderno",
        authors: "Autor Ejemplo",
        publishedDate: "2022",
        publisher: "Editorial Ejemplo",
        contentVersion: "1.0",
        price: "$17.99",
        description: "Una historia contemporánea que atrapa desde el inicio.",
        fullDescription:
          "Una historia contemporánea que atrapa desde el inicio. Un viaje emocional por decisiones difíciles, relaciones humanas y la búsqueda de propósito en un mundo cambiante.",
        thumbnail: "https://via.placeholder.com/300x420?text=Libro+3",
      },
      {
        id: "fallback-4",
        title: "Libro Ejemplo 4",
        subtitle: "Lectura corta",
        authors: "Autor Ejemplo",
        publishedDate: "2025",
        publisher: "Editorial Ejemplo",
        contentVersion: "1.0",
        price: "$12.99",
        description: "Cuentos breves perfectos para leer en cualquier momento.",
        fullDescription:
          "Cuentos breves perfectos para leer en cualquier momento. Una colección de relatos que exploran emociones humanas profundas en páginas rápidas de disfrutar.",
        thumbnail: "https://via.placeholder.com/300x420?text=Libro+4",
      },
    ];

  return (
    <div className="min-h-[100dvh] bg-white text-black antialiased">
      <main className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 pb-16">
        <Breadcrumbs />
        <section className="rounded-[40px] border border-slate-200 bg-white px-4 py-8 sm:px-8 sm:py-10 shadow-xl">

          <div className="text-center">
            <p className="text-sm uppercase tracking-[0.35em] text-slate-500 mb-4">
              Colección en tienda
            </p>
            <h1 className="text-2xl sm:text-4xl md:text-5xl font-serif font-semibold tracking-tight text-slate-950">
              Ficción y Literatura — Libros impresos en stock
            </h1>
            <p className="mt-4 text-slate-600 text-base sm:text-lg leading-8 max-w-3xl mx-auto">
              Encuentra novelas, clásicos y novedades en formato impreso. Compra en línea y recoge gratis en nuestra tienda o visítanos para hojear personalmente.
            </p>

            <div className="mt-6 flex items-center justify-center gap-3 flex-col sm:flex-row">
              <Link
                to="/libros"
                className="inline-flex items-center justify-center rounded-full px-6 py-3 text-white font-semibold shadow-lg"
                style={{
                  background: "linear-gradient(135deg,#0f172a 0%, #0ea5a4 45%, #10b981 100%)",
                }}
              >
                Ver novedades
              </Link>

              <Link
                to="/contactos"
                className="inline-flex items-center justify-center rounded-full px-5 py-2.5 border border-slate-200 text-slate-900 bg-white font-medium"
              >
                Visítanos en la tienda
              </Link>
            </div>
          </div>

          <div className="mt-14">
            <h2 className="text-2xl font-semibold text-slate-900 text-center">Portadas disponibles</h2>
            <p className="mt-3 text-center text-sm text-slate-500 max-w-2xl mx-auto">
              Selecciona un libro para ver sus detalles completos. Los precios son estimados para este proyecto.
            </p>
          </div>

          {loading && (
            <p className="mt-8 text-center text-sm text-slate-500">
              Cargando portadas...
            </p>
          )}

          {error && (
            <p className="mt-8 text-center text-sm text-red-600">{error}</p>
          )}

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
            {bookCards.map((book) => (
              <article
                key={book.id}
                className="group flex h-full flex-col overflow-hidden rounded-[32px] border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-2xl"
              >
                {/* ── Cover image with floating price badge ── */}
                <div className="relative overflow-hidden bg-slate-100">
                  <img
                    src={book.thumbnail}
                    alt={book.title}
                    loading="lazy"
                    className="aspect-[3/4] w-full object-cover object-center transition duration-500 group-hover:scale-105"
                    onError={(event) => {
                      event.currentTarget.src =
                        "https://via.placeholder.com/300x420?text=Portada";
                    }}
                  />
                  {/* Price badge — glass overlay, bottom-right of cover */}
                  <span
                    className="absolute bottom-3 right-3 rounded-full px-3 py-1 text-xs font-bold tracking-wide text-white shadow-lg"
                    style={{
                      background: "rgba(15, 23, 42, 0.72)",
                      backdropFilter: "blur(8px)",
                      WebkitBackdropFilter: "blur(8px)",
                    }}
                  >
                    {book.price}
                  </span>
                </div>

                {/* ── Card body ── */}
                <div className="flex flex-1 flex-col px-5 pt-5 pb-6">
                  {/* Title */}
                  <h2 className="text-[1.05rem] font-semibold leading-snug text-slate-900 line-clamp-2">
                    {book.title}
                  </h2>

                  {/* Subtitle */}
                  {book.subtitle && (
                    <p className="mt-1 text-sm italic text-slate-500 line-clamp-1">
                      {book.subtitle}
                    </p>
                  )}

                  {/* Author row */}
                  <p className="mt-2 flex items-center gap-1.5 text-sm text-slate-700">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-3.5 w-3.5 shrink-0 text-slate-400">
                      <path d="M10 8a3 3 0 100-6 3 3 0 000 6zM3.465 14.493a1.23 1.23 0 00.41 1.412A9.957 9.957 0 0010 18c2.31 0 4.438-.784 6.131-2.1.43-.333.604-.903.408-1.41a7.002 7.002 0 00-13.074.003z" />
                    </svg>
                    <span className="line-clamp-1">{book.authors}</span>
                  </p>

                  {/* Metadata chips */}
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    <span className="inline-flex items-center rounded-full bg-slate-100 px-2.5 py-0.5 text-[0.68rem] font-medium text-slate-600">
                      {book.publishedDate}
                    </span>
                    <span className="inline-flex items-center rounded-full bg-slate-100 px-2.5 py-0.5 text-[0.68rem] font-medium text-slate-600 line-clamp-1 max-w-[10rem]">
                      {book.publisher}
                    </span>
                  </div>

                  {/* Description */}
                  {book.description && (
                    <p className="mt-3 text-[0.8rem] leading-relaxed text-slate-500 line-clamp-3">
                      {book.description}
                    </p>
                  )}

                  {/* Actions — pushed to bottom */}
                  <div className="mt-auto pt-5 flex flex-col gap-2">
                    <button
                      onClick={() => {
                        setSelectedBook(book);
                        setViewerOpen(true);
                      }}
                      className="w-full rounded-full bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-700 active:scale-[0.97]"
                    >
                      Abrir visor
                    </button>

                    <button
                      onClick={() => addToCart(book)}
                      className="w-full rounded-full border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-900 transition hover:bg-slate-50 active:scale-[0.97]"
                    >
                      Agregar a carrito
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
      {viewerOpen && (
        <GoogleViewer
          book={selectedBook}
          onClose={() => {
            setViewerOpen(false);
            setSelectedBook(null);
          }}
        />
      )}
    </div>
  );
}

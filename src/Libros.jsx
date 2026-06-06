import { useEffect, useState } from "react";
import Breadcrumbs from "./components/Breadcrumbs.jsx";
import GoogleViewer from "./GoogleViewer";
import { useCart } from "./context/CartContext";

export default function Libros() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("bestseller");
  const [searchInput, setSearchInput] = useState("");
  const [viewerOpen, setViewerOpen] = useState(false);
  const [selectedBook, setSelectedBook] = useState(null);
  const { addToCart } = useCart();

  const fetchBooks = (query) => {
    setLoading(true);
    const apiKey = import.meta.env.VITE_GOOGLE_BOOKS_KEY;
    const baseUrl = `https://www.googleapis.com/books/v1/volumes?q=${encodeURIComponent(
      query
    )}&maxResults=16`;
    const url = apiKey ? `${baseUrl}&key=${apiKey}` : baseUrl;

    fetch(url)
      .then((res) => res.json())
      .then((data) => {
        if (!data.items) {
          setBooks([]);
          return;
        }
        const loadedBooks = data.items.map((item) => {
          const info = item.volumeInfo || {};
          const thumb =
            info.imageLinks?.thumbnail || info.imageLinks?.smallThumbnail ||
            "https://via.placeholder.com/300x420?text=Portada";
          const httpsThumb = thumb.replace("http://", "https://");

          let viewerIdentifier = null;
          if (info.industryIdentifiers && Array.isArray(info.industryIdentifiers)) {
            const isbn13 = info.industryIdentifiers.find((id) => id.type === "ISBN_13");
            const isbn10 = info.industryIdentifiers.find((id) => id.type === "ISBN_10");
            if (isbn13 && isbn13.identifier) {
              viewerIdentifier = `ISBN:${isbn13.identifier}`;
            } else if (isbn10 && isbn10.identifier) {
              viewerIdentifier = `ISBN:${isbn10.identifier}`;
            }
          }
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
            publishedDate: info.publishedDate || "Desconocida",
            publisher: info.publisher || "Editorial",
            price: "$" + (Math.floor(Math.random() * 20) + 9) + ".99", // Random price for demo
            description: cleanedDescription.slice(0, 100) + "...",
            thumbnail: httpsThumb,
          };
        });
        setBooks(loadedBooks);
      })
      .catch(() => setBooks([]))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchBooks(searchTerm);
  }, [searchTerm]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchInput.trim()) {
      setSearchTerm(searchInput.trim());
    }
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-6">
        <Breadcrumbs />
        <div className="mt-8 flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <div>
            <h1 className="text-3xl md:text-4xl font-serif font-semibold tracking-tight text-slate-950">
              Catálogo de Libros
            </h1>
            <p className="text-slate-500 mt-2">
              Explora nuestra colección completa y encuentra tu próxima gran lectura.
            </p>
          </div>

          <form onSubmit={handleSearch} className="flex w-full md:max-w-md">
            <input
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Buscar por título, autor, género..."
              className="flex-1 px-4 py-3 rounded-l-full border border-slate-200 focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-transparent"
            />
            <button
              type="submit"
              className="px-6 py-3 bg-slate-900 text-white font-semibold rounded-r-full hover:bg-slate-800 transition-colors"
            >
              Buscar
            </button>
          </form>
        </div>

        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-slate-900"></div>
          </div>
        ) : books.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-3xl border border-slate-200">
            <p className="text-slate-500 text-lg">No se encontraron resultados para "{searchTerm}".</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {books.map((book) => (
              <article
                key={book.id}
                className="group flex h-full flex-col overflow-hidden rounded-[24px] border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="relative overflow-hidden bg-slate-100 cursor-pointer" onClick={() => { setSelectedBook(book); setViewerOpen(true); }}>
                  <img
                    src={book.thumbnail}
                    alt={book.title}
                    loading="lazy"
                    className="aspect-[2/3] w-full object-cover object-center transition duration-500 group-hover:scale-105"
                  />
                  <span
                    className="absolute bottom-2 right-2 rounded-full px-2.5 py-1 text-[0.7rem] font-bold tracking-wide text-white shadow-md"
                    style={{ background: "rgba(15, 23, 42, 0.75)", backdropFilter: "blur(4px)" }}
                  >
                    {book.price}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-4">
                  <h2 
                    className="text-sm font-semibold leading-snug text-slate-900 line-clamp-2 cursor-pointer hover:underline"
                    onClick={() => { setSelectedBook(book); setViewerOpen(true); }}
                  >
                    {book.title}
                  </h2>
                  <p className="mt-1 text-xs text-slate-500 line-clamp-1">{book.authors}</p>
                  
                  <div className="mt-auto pt-4 flex gap-2">
                    <button
                      onClick={() => addToCart(book)}
                      className="flex-1 rounded-full bg-slate-900 py-2 text-xs font-semibold text-white transition hover:bg-slate-800 active:scale-95"
                    >
                      Añadir
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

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
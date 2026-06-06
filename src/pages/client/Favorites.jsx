export default function Favorites() {
  const favoriteBooks = [
    {
      id: 1,
      title: "El Quijote",
      author: "Miguel de Cervantes",
      price: "$19.99",
      image: "",
      rating: 5,
    },
    {
      id: 2,
      title: "Cien Años de Soledad",
      author: "Gabriel García Márquez",
      price: "$22.50",
      image: "",
      rating: 4.8,
    },
    {
      id: 3,
      title: "1984",
      author: "George Orwell",
      price: "$18.99",
      image: "",
      rating: 4.9,
    },
    {
      id: 4,
      title: "Orgullo y Prejuicio",
      author: "Jane Austen",
      price: "$17.50",
      image: "",
      rating: 4.7,
    },
    {
      id: 5,
      title: "Crimen y Castigo",
      author: "Fiódor Dostoyevski",
      price: "$24.99",
      image: "",
      rating: 4.9,
    },
    {
      id: 6,
      title: "El Gran Gatsby",
      author: "F. Scott Fitzgerald",
      price: "$16.99",
      image: "",
      rating: 4.6,
    },
  ];

  return (
    <div className="space-y-8">
      <div className="bg-gradient-to-r from-red-600 to-pink-600 text-white rounded-2xl p-8 shadow-lg">
        <h1 className="text-3xl font-bold">Mis Favoritos</h1>
        <p className="text-red-100 mt-2">
          {favoriteBooks.length} libros guardados en tu lista de favoritos
        </p>
      </div>

      {/* Favorites Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {favoriteBooks.map((book) => (
          <div
            key={book.id}
            className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-all transform hover:scale-105"
          >
              <div className="bg-gradient-to-br from-red-100 to-pink-100 h-40 flex items-center justify-center">
              <div className="w-20 h-28 bg-white/50 rounded" />
            </div>

            <div className="p-6">
              <h3 className="font-bold text-lg text-gray-900 mb-2">
                {book.title}
              </h3>
              <p className="text-sm text-gray-600 mb-3">{book.author}</p>

              <div className="flex items-center gap-1 mb-4">
                {Array(Math.floor(book.rating))
                  .fill(0)
                  .map((_, i) => (
                    <span key={i} className="text-yellow-400">*</span>
                  ))}
                <span className="text-xs text-gray-600 ml-2">
                  {book.rating}
                </span>
              </div>

              <div className="flex items-center justify-between mb-4">
                <span className="text-2xl font-bold text-gray-900">
                  {book.price}
                </span>
              </div>

              <div className="space-y-2">
                <button className="w-full px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors font-semibold">
                  Agregar al Carrito
                </button>
                <button className="w-full px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition-colors font-semibold">
                  Remover de Favoritos
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

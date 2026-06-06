export default function Reviews() {
  const reviews = [
    {
      id: 1,
      bookTitle: "El Quijote",
      bookAuthor: "Miguel de Cervantes",
      rating: 5,
      date: "2026-05-18",
      title: "Una obra maestra absoluta",
      content:
        "Este libro es increíble. La historia es fascinante y el desarrollo de los personajes es excelente.",
      helpful: 24,
    },
    {
      id: 2,
      bookTitle: "1984",
      bookAuthor: "George Orwell",
      rating: 5,
      date: "2026-05-10",
      title: "Escalofriante y profundo",
      content:
        "Una novela distópica que hace reflexionar. Perfecta para entender la importancia de la libertad.",
      helpful: 18,
    },
    {
      id: 3,
      bookTitle: "Cien Años de Soledad",
      bookAuthor: "Gabriel García Márquez",
      rating: 4,
      date: "2026-04-25",
      title: "Mágico pero confuso al principio",
      content:
        "El realismo mágico de García Márquez es único. Aunque es un poco complicado seguir la trama con los nombres repetidos.",
      helpful: 12,
    },
  ];

  const handleDeleteReview = (id) => {
    // Lógica para eliminar reseña
    console.log("Eliminar reseña:", id);
  };

  const handleEditReview = (id) => {
    // Lógica para editar reseña
    console.log("Editar reseña:", id);
  };

  return (
    <div className="space-y-8">
      <div className="bg-gradient-to-r from-yellow-500 to-orange-600 text-white rounded-2xl p-8 shadow-lg">
        <h1 className="text-3xl font-bold">Mis Reseñas</h1>
        <p className="text-orange-100 mt-2">
          {reviews.length} reseñas publicadas
        </p>
      </div>

      {/* Reviews List */}
      <div className="space-y-6">
        {reviews.map((review) => (
          <div
            key={review.id}
            className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow"
          >
            {/* Book Info */}
            <div className="mb-4 pb-4 border-b border-gray-200">
              <h3 className="text-lg font-bold text-gray-900">
                {review.bookTitle}
              </h3>
              <p className="text-sm text-gray-600">{review.bookAuthor}</p>
              <p className="text-xs text-gray-500 mt-1">{review.date}</p>
            </div>

            {/* Rating */}
            <div className="flex items-center gap-2 mb-4">
                {Array(review.rating)
                .fill(0)
                .map((_, i) => (
                  <span key={i} className="text-yellow-400">*</span>
                ))}
              {Array(5 - review.rating)
                .fill(0)
                .map((_, i) => (
                  <span key={i} className="text-gray-300">*</span>
                ))}
            </div>

            {/* Review Title and Content */}
            <div className="mb-4">
              <h4 className="font-semibold text-gray-900 mb-2">
                {review.title}
              </h4>
              <p className="text-gray-700">{review.content}</p>
            </div>

            {/* Helpful Counter */}
            <div className="mb-4 pb-4 border-b border-gray-200">
              <p className="text-sm text-gray-600">
                {review.helpful} personas encontraron útil esta reseña
              </p>
            </div>

            {/* Actions */}
            <div className="flex gap-3">
              <button
                onClick={() => handleEditReview(review.id)}
                className="px-4 py-2 bg-indigo-100 text-indigo-700 rounded-lg hover:bg-indigo-200 transition-colors font-semibold text-sm"
              >
                Editar
              </button>
              <button
                onClick={() => handleDeleteReview(review.id)}
                className="px-4 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors font-semibold text-sm"
              >
                Eliminar
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Write New Review CTA */}
      <div className="bg-gradient-to-r from-indigo-100 to-purple-100 rounded-xl p-8 text-center">
        <h3 className="text-xl font-bold text-gray-900 mb-2">
          ¿Quieres escribir una nueva reseña?
        </h3>
        <p className="text-gray-700 mb-4">
          Comparte tu opinión sobre los libros que has comprado
        </p>
        <button className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors font-semibold">
          Escribir Reseña
        </button>
      </div>
    </div>
  );
}

export default function OrderHistory() {
  const orders = [
    {
      id: "ORD001",
      date: "2026-05-20",
      status: "Entregado",
      total: "$45.99",
      books: ["El Quijote", "La Casa de Espíritus"],
    },
    {
      id: "ORD002",
      date: "2026-05-15",
      status: "Listo para recogida",
      total: "$32.50",
      books: ["Cien Años de Soledad"],
    },
    {
      id: "ORD003",
      date: "2026-05-10",
      status: "Procesando",
      total: "$78.00",
      books: [
        "1984",
        "Orgullo y Prejuicio",
        "Crimen y Castigo",
        "El Gran Gatsby",
        "La Revolución de los Bichos",
      ],
    },
    {
      id: "ORD004",
      date: "2026-05-05",
      status: "Entregado",
      total: "$56.75",
      books: ["Frankenstein", "Drácula"],
    },
  ];

  return (
    <div className="space-y-8">
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-2xl p-8 shadow-lg">
        <h1 className="text-3xl font-bold">Historial de Compras</h1>
        <p className="text-indigo-100 mt-2">
          Visualiza todos tus pedidos anteriores
        </p>
      </div>

      {/* Orders List */}
      <div className="space-y-4">
        {orders.map((order) => (
          <div
            key={order.id}
            className="bg-white rounded-xl shadow-md p-6 border-l-4 border-indigo-600 hover:shadow-lg transition-shadow"
          >
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
              <div>
                <h3 className="text-lg font-bold text-gray-900">
                  Pedido {order.id}
                </h3>
                <p className="text-sm text-gray-500">{order.date}</p>
              </div>
              <div className="flex items-center gap-4 mt-4 md:mt-0">
                <span className="text-2xl font-bold text-gray-900">
                  {order.total}
                </span>
                <span
                  className={`px-4 py-2 rounded-full font-semibold text-sm ${
                    order.status === "Entregado"
                      ? "bg-green-100 text-green-700"
                      : order.status === "Listo para recogida"
                      ? "bg-blue-100 text-blue-700"
                      : "bg-yellow-100 text-yellow-700"
                  }`}
                >
                  {order.status}
                </span>
              </div>
            </div>

            <div className="pt-4 border-t border-gray-200">
              <p className="text-sm font-semibold text-gray-700 mb-3">
                {order.books.length} {order.books.length === 1 ? "libro" : "libros"}
              </p>
              <div className="flex flex-wrap gap-2">
                {order.books.map((book, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-indigo-50 text-indigo-700 rounded-full text-xs font-medium"
                  >
                    {book}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-gray-200">
              <button className="text-indigo-600 hover:text-indigo-700 font-semibold text-sm">
                Ver Detalles →
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

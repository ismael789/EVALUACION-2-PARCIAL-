export default function InventoryControl() {
  const inventory = [
    { id: 1, book: "El Quijote", current: 24, minimum: 5, reorder: 50, status: "Normal" },
    { id: 2, book: "1984", current: 2, minimum: 5, reorder: 50, status: "Crítico" },
    { id: 3, book: "Cien Años de Soledad", current: 12, minimum: 5, reorder: 30, status: "Bajo" },
    { id: 4, book: "Orgullo y Prejuicio", current: 45, minimum: 10, reorder: 50, status: "Normal" },
    { id: 5, book: "Crimen y Castigo", current: 8, minimum: 10, reorder: 40, status: "Bajo" },
    { id: 6, book: "El Gran Gatsby", current: 18, minimum: 5, reorder: 30, status: "Normal" },
  ];

  return (
    <div className="space-y-8">
      <div className="bg-gradient-to-r from-lime-600 to-green-600 text-white rounded-2xl p-8 shadow-lg">
        <h1 className="text-3xl font-bold">Control de Inventario</h1>
        <p className="text-lime-100 mt-2">
          {inventory.length} libros en el inventario
        </p>
      </div>

      {/* Inventory Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-md p-6">
          <p className="text-gray-600 text-sm mb-2">Total de Libros</p>
          <p className="text-3xl font-bold text-gray-900">
            {inventory.reduce((sum, item) => sum + item.current, 0)}
          </p>
        </div>
        <div className="bg-white rounded-xl shadow-md p-6">
          <p className="text-gray-600 text-sm mb-2">Stock Normal</p>
          <p className="text-3xl font-bold text-green-600">
            {inventory.filter((i) => i.status === "Normal").length}
          </p>
        </div>
        <div className="bg-white rounded-xl shadow-md p-6">
          <p className="text-gray-600 text-sm mb-2">Stock Bajo</p>
          <p className="text-3xl font-bold text-yellow-600">
            {inventory.filter((i) => i.status === "Bajo").length}
          </p>
        </div>
        <div className="bg-white rounded-xl shadow-md p-6">
          <p className="text-gray-600 text-sm mb-2">Stock Crítico</p>
          <p className="text-3xl font-bold text-red-600">
            {inventory.filter((i) => i.status === "Crítico").length}
          </p>
        </div>
      </div>

      {/* Inventory Table */}
      <div className="bg-white rounded-xl shadow-md overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">
                  Libro
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">
                  Stock Actual
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">
                  Stock Mínimo
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">
                  Cantidad Reorden
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">
                  Estado
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">
                  Acciones
                </th>
              </tr>
            </thead>
            <tbody>
              {inventory.map((item) => (
                <tr
                  key={item.id}
                  className="border-b border-gray-200 hover:bg-gray-50 transition-colors"
                >
                  <td className="px-6 py-4 font-semibold text-gray-900">
                    {item.book}
                  </td>
                  <td className="px-6 py-4 text-gray-700 font-semibold">
                    {item.current}
                  </td>
                  <td className="px-6 py-4 text-gray-700">{item.minimum}</td>
                  <td className="px-6 py-4 text-gray-700">{item.reorder}</td>
                  <td className="px-6 py-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        item.status === "Normal"
                          ? "bg-green-100 text-green-700"
                          : item.status === "Bajo"
                          ? "bg-yellow-100 text-yellow-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {item.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    {item.status !== "Normal" && (
                      <button className="px-3 py-1 bg-lime-100 text-lime-700 rounded hover:bg-lime-200 transition-colors text-sm font-semibold">
                        Reabastecer
                      </button>
                    )}
                    {item.status === "Normal" && (
                      <span className="text-gray-500 text-sm">-</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

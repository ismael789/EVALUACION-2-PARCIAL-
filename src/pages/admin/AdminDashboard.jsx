import { Link } from "react-router-dom";

export default function AdminDashboard() {
  const stats = [
    {
      label: "Total de Libros",
      value: "248",
      icon: "",
      color: "from-blue-500 to-blue-600",
      change: "+12 este mes",
    },
    {
      label: "Total de Usuarios",
      value: "1,542",
      icon: "",
      color: "from-purple-500 to-purple-600",
      change: "+84 este mes",
    },
    {
      label: "Pedidos Pendientes",
      value: "34",
      icon: "",
      color: "from-yellow-500 to-yellow-600",
      change: "13 en proceso",
    },
    {
      label: "Ingresos Totales",
      value: "$12,450",
      icon: "",
      color: "from-green-500 to-green-600",
      change: "+8.5% vs mes anterior",
    },
  ];

  const recentOrders = [
    {
      id: "ORD001",
      client: "Juan García",
      date: "2026-05-20",
      total: "$45.99",
      status: "Entregado",
    },
    {
      id: "ORD002",
      client: "María López",
      date: "2026-05-20",
      total: "$32.50",
      status: "Listo para recogida",
    },
    {
      id: "ORD003",
      client: "Carlos Martínez",
      date: "2026-05-19",
      total: "$78.00",
      status: "Procesando",
    },
    {
      id: "ORD004",
      client: "Ana Rodríguez",
      date: "2026-05-19",
      total: "$56.75",
      status: "Entregado",
    },
  ];

  const lowStockBooks = [
    {
      id: 1,
      title: "El Quijote",
      stock: 3,
      minStock: 5,
    },
    {
      id: 2,
      title: "1984",
      stock: 2,
      minStock: 5,
    },
    {
      id: 3,
      title: "Orgullo y Prejuicio",
      stock: 4,
      minStock: 10,
    },
  ];

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-amber-600 to-red-600 text-white rounded-2xl p-5 sm:p-8 shadow-lg">
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-2">Panel de Administración</h1>
        <p className="text-amber-100 text-base sm:text-lg">
          Bienvenido. Gestiona tu tienda de libros digitales desde aquí.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="bg-white rounded-xl shadow-md p-6 border border-gray-100 hover:shadow-lg transition-shadow"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="text-3xl">{stat.icon}</div>
              <div
                className={`w-10 h-10 rounded-lg bg-gradient-to-br ${stat.color} flex items-center justify-center text-white font-bold`}
              >
                {stat.value.charAt(0)}
              </div>
            </div>
            <p className="text-gray-600 text-sm mb-2">{stat.label}</p>
            <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
            <p className="text-xs text-gray-500 mt-2">{stat.change}</p>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        <Link
          to="/admin/books"
          className="bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-xl p-4 shadow-md hover:shadow-lg transition-all text-center hover:scale-105 transform"
        >
          <div className="text-3xl mb-2">+</div>
          <span className="font-semibold">Añadir Libro</span>
        </Link>

        

        <Link
          to="/admin/orders"
          className="bg-gradient-to-br from-yellow-500 to-yellow-600 text-white rounded-xl p-4 shadow-md hover:shadow-lg transition-all text-center hover:scale-105 transform"
        >
          <div className="text-3xl mb-2"></div>
          <span className="font-semibold">Ver Pedidos</span>
        </Link>

        <Link
          to="/admin/reports"
          className="bg-gradient-to-br from-green-500 to-green-600 text-white rounded-xl p-4 shadow-md hover:shadow-lg transition-all text-center hover:scale-105 transform"
        >
          <div className="text-3xl mb-2"></div>
          <span className="font-semibold">Ver Reportes</span>
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Orders */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-md overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-xl font-bold text-gray-900">Pedidos Recientes</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">
                    Pedido
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">
                    Cliente
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">
                    Fecha
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">
                    Total
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">
                    Estado
                  </th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.map((order) => (
                  <tr
                    key={order.id}
                    className="border-b border-gray-200 hover:bg-gray-50 transition-colors"
                  >
                    <td className="px-6 py-4 font-semibold text-amber-600">
                      {order.id}
                    </td>
                    <td className="px-6 py-4 text-gray-700">{order.client}</td>
                    <td className="px-6 py-4 text-gray-700">{order.date}</td>
                    <td className="px-6 py-4 font-semibold text-gray-900">
                      {order.total}
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          order.status === "Entregado"
                            ? "bg-green-100 text-green-700"
                            : order.status === "Listo para recogida"
                              ? "bg-blue-100 text-blue-700"
                            : "bg-yellow-100 text-yellow-700"
                        }`}
                      >
                        {order.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Low Stock Alert */}
        <div className="bg-white rounded-xl shadow-md overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-xl font-bold text-gray-900">Stock Bajo</h2>
          </div>
          <div className="p-6 space-y-4">
            {lowStockBooks.map((book) => (
              <div key={book.id} className="border border-red-200 rounded-lg p-3 bg-red-50">
                <p className="font-semibold text-gray-900">{book.title}</p>
                <div className="flex items-center justify-between mt-2">
                  <span className="text-sm text-gray-600">
                    Stock: <strong>{book.stock}</strong>
                  </span>
                  <span className="text-xs text-red-700 font-semibold">
                    Mín: {book.minStock}
                  </span>
                </div>
                <button className="w-full mt-2 px-2 py-1 bg-amber-600 text-white rounded text-xs font-semibold hover:bg-amber-700 transition-colors">
                  Reabastecer
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useCart } from "../../context/CartContext";

export default function ClientDashboard() {
  const { user } = useAuth();
  const { totalItems, cartTotal } = useCart();

  const recentOrders = [
    {
      id: "ORD001",
      date: "2026-05-20",
      status: "Entregado",
      total: "$45.99",
      books: 3,
    },
    {
      id: "ORD002",
      date: "2026-05-15",
      status: "Listo para recogida",
      total: "$32.50",
      books: 2,
    },
    {
      id: "ORD003",
      date: "2026-05-10",
      status: "Procesando",
      total: "$78.00",
      books: 5,
    },
  ];

  const stats = [
    {
      label: "Total de Compras",
      value: "12",
      icon: "",
      color: "from-blue-500 to-blue-600",
    },
    {
      label: "Libros en Carrito",
      value: totalItems,
      icon: "",
      color: "from-purple-500 to-purple-600",
    },
    {
      label: "Libros Favoritos",
      value: "8",
      icon: "",
      color: "from-red-500 to-red-600",
    },
    {
      label: "Dinero Gastado",
      value: `$${(Math.random() * 500 + 100).toFixed(2)}`,
      icon: "",
      color: "from-green-500 to-green-600",
    },
  ];

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-2xl p-5 sm:p-8 shadow-lg">
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-2">
          ¡Bienvenido, {user?.name}!
        </h1>
        <p className="text-indigo-100 text-base sm:text-lg">
          Accede a tu panel de cliente y gestiona tus compras y cuenta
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
                {stat.value.toString().charAt(0)}
              </div>
            </div>
            <p className="text-gray-600 text-sm mb-2">{stat.label}</p>
            <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <Link
          to="/libros"
          className="bg-gradient-to-br from-indigo-500 to-indigo-600 text-white rounded-xl p-6 shadow-md hover:shadow-lg transition-all transform hover:scale-105 text-center"
        >
          <div className="text-4xl mb-3"></div>
          <h3 className="font-bold text-lg mb-1">Explorar Libros</h3>
          <p className="text-indigo-100 text-sm">
            Descubre nuevos títulos en nuestra colección
          </p>
        </Link>

        <Link
          to="/client/favorites"
          className="bg-gradient-to-br from-pink-500 to-red-600 text-white rounded-xl p-6 shadow-md hover:shadow-lg transition-all transform hover:scale-105 text-center"
        >
          <div className="text-4xl mb-3"></div>
          <h3 className="font-bold text-lg mb-1">Mis Favoritos</h3>
          <p className="text-pink-100 text-sm">
            Accede a tus libros guardados
          </p>
        </Link>

        <Link
          to="/client/orders"
          className="bg-gradient-to-br from-green-500 to-emerald-600 text-white rounded-xl p-6 shadow-md hover:shadow-lg transition-all transform hover:scale-105 text-center"
        >
          <div className="text-4xl mb-3"></div>
          <h3 className="font-bold text-lg mb-1">Mis Compras</h3>
          <p className="text-green-100 text-sm">
            Ver historial de compras
          </p>
        </Link>
      </div>

      {/* Recent Orders */}
      <div className="bg-white rounded-xl shadow-md overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
            Pedidos Recientes
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">
                  Número de Pedido
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">
                  Fecha
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">
                  Libros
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
                  <td className="px-6 py-4">
                    <Link
                      to={`/client/order-status/${order.id}`}
                      className="font-semibold text-indigo-600 hover:text-indigo-700"
                    >
                      {order.id}
                    </Link>
                  </td>
                  <td className="px-6 py-4 text-gray-700">{order.date}</td>
                  <td className="px-6 py-4 text-gray-700">
                    {order.books} {order.books === 1 ? "libro" : "libros"}
                  </td>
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
        <div className="px-6 py-4 bg-gray-50">
          <Link
            to="/client/orders"
            className="text-indigo-600 hover:text-indigo-700 font-semibold"
          >
            Ver todos los pedidos →
          </Link>
        </div>
      </div>
    </div>
  );
}

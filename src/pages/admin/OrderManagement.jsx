import { useState } from "react";

export default function OrderManagement() {
  const initialOrders = [
    {
      id: "ORD001",
      client: "Juan García",
      date: "2026-05-20",
      total: "$45.99",
      status: "Entregado",
      books: 2,
      payment: "Tarjeta",
    },
    {
      id: "ORD002",
      client: "María López",
      date: "2026-05-20",
      total: "$32.50",
      status: "Listo para recogida",
      books: 1,
      payment: "PayPal",
    },
    {
      id: "ORD003",
      client: "Carlos Martínez",
      date: "2026-05-19",
      total: "$78.00",
      status: "Procesando",
      books: 5,
      payment: "Tarjeta",
    },
    {
      id: "ORD004",
      client: "Ana Rodríguez",
      date: "2026-05-19",
      total: "$56.75",
      status: "Entregado",
      books: 3,
      payment: "Tarjeta",
    },
    {
      id: "ORD005",
      client: "Roberto Sánchez",
      date: "2026-05-18",
      total: "$123.45",
      status: "Cancelado",
      books: 7,
      payment: "Tarjeta",
    },
  ];

  const [orders, setOrders] = useState(initialOrders);

  const updateStatus = (orderId, newStatus) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status: newStatus } : o))
    );
  };

  return (
    <div className="space-y-8">
      <div className="bg-gradient-to-r from-yellow-600 to-orange-600 text-white rounded-2xl p-8 shadow-lg">
        <h1 className="text-3xl font-bold">Gestión de Pedidos</h1>
        <p className="text-yellow-100 mt-2">
          {orders.length} pedidos en el sistema
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-md p-6">
          <p className="text-gray-600 text-sm mb-2">Total de Pedidos</p>
          <p className="text-3xl font-bold text-gray-900">{orders.length}</p>
        </div>
        <div className="bg-white rounded-xl shadow-md p-6">
          <p className="text-gray-600 text-sm mb-2">En Proceso</p>
          <p className="text-3xl font-bold text-yellow-600">
            {orders.filter((o) => o.status === "Procesando").length}
          </p>
        </div>
        <div className="bg-white rounded-xl shadow-md p-6">
          <p className="text-gray-600 text-sm mb-2">Para Recoger</p>
          <p className="text-3xl font-bold text-blue-600">
            {orders.filter((o) => o.status === "Listo para recogida").length}
          </p>
        </div>
        <div className="bg-white rounded-xl shadow-md p-6">
          <p className="text-gray-600 text-sm mb-2">Entregados</p>
          <p className="text-3xl font-bold text-green-600">
            {orders.filter((o) => o.status === "Entregado").length}
          </p>
        </div>
      </div>

      {/* Orders Table */}
      <div className="bg-white rounded-xl shadow-md overflow-hidden">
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
                  Libros
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">
                  Pago
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">
                  Total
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
              {orders.map((order) => (
                <tr
                  key={order.id}
                  className="border-b border-gray-200 hover:bg-gray-50 transition-colors"
                >
                  <td className="px-6 py-4 font-semibold text-yellow-600">
                    {order.id}
                  </td>
                  <td className="px-6 py-4 text-gray-700">{order.client}</td>
                  <td className="px-6 py-4 text-gray-700">{order.date}</td>
                  <td className="px-6 py-4 text-gray-700">{order.books}</td>
                  <td className="px-6 py-4 text-gray-700">{order.payment}</td>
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
                          : order.status === "Procesando"
                          ? "bg-yellow-100 text-yellow-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {order.status}
                    </span>
                  </td>
                    <td className="px-6 py-4">
                      <div className="flex gap-2">
                        {order.status === "Procesando" && (
                          <button
                            onClick={() => updateStatus(order.id, "Listo para recogida")}
                            className="px-3 py-1 bg-blue-100 text-blue-700 rounded hover:bg-blue-200 transition-colors text-sm font-semibold"
                          >
                            Marcar listo
                          </button>
                        )}

                        {order.status === "Listo para recogida" && (
                          <button
                            onClick={() => updateStatus(order.id, "Recogido")}
                            className="px-3 py-1 bg-green-100 text-green-700 rounded hover:bg-green-200 transition-colors text-sm font-semibold"
                          >
                            Marcar recogido
                          </button>
                        )}

                        {(order.status === "Recogido" || order.status === "Entregado") && (
                          <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded text-sm font-semibold">Completado</span>
                        )}

                        {order.status !== "Cancelado" && (
                          <button
                            onClick={() => updateStatus(order.id, "Cancelado")}
                            className="px-3 py-1 bg-red-100 text-red-700 rounded hover:bg-red-200 transition-colors text-sm font-semibold"
                          >
                            Cancelar
                          </button>
                        )}
                      </div>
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

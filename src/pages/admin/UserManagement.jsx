import { useState } from "react";

export default function UserManagement() {
  const [users] = useState([
    {
      id: 1,
      name: "Juan García",
      email: "juan@example.com",
      role: "Cliente",
      joinDate: "2026-01-15",
      orders: 12,
      status: "Activo",
    },
    {
      id: 2,
      name: "María López",
      email: "maria@example.com",
      role: "Cliente",
      joinDate: "2026-02-20",
      orders: 8,
      status: "Activo",
    },
    {
      id: 3,
      name: "Carlos Martínez",
      email: "carlos@example.com",
      role: "Cliente",
      joinDate: "2026-03-10",
      orders: 5,
      status: "Activo",
    },
    {
      id: 4,
      name: "Ana Rodríguez",
      email: "ana@example.com",
      role: "Cliente",
      joinDate: "2026-04-05",
      orders: 0,
      status: "Inactivo",
    },
    {
      id: 5,
      name: "Roberto Sánchez",
      email: "roberto@example.com",
      role: "Cliente",
      joinDate: "2026-05-01",
      orders: 3,
      status: "Activo",
    },
  ]);

  const [filterStatus, setFilterStatus] = useState("Todos");

  const filteredUsers = users.filter(
    (user) => (filterStatus === "Todos" || user.status === filterStatus)
  );

  return (
    <div className="space-y-8">
      <div className="bg-gradient-to-r from-cyan-600 to-blue-600 text-white rounded-2xl p-8 shadow-lg">
        <h1 className="text-3xl font-bold">Gestión de Usuarios</h1>
        <p className="text-cyan-100 mt-2">
          {users.length} usuarios registrados
        </p>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <h3 className="text-lg font-bold mb-4 text-gray-900">Filtros</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Estado
            </label>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
            >
              <option>Todos</option>
              <option>Activo</option>
              <option>Inactivo</option>
            </select>
          </div>

          <div className="flex items-end">
            <button
              onClick={() => {
                setFilterStatus("Todos");
              }}
              className="w-full px-4 py-2 bg-gray-300 text-gray-800 rounded-lg hover:bg-gray-400 transition-colors font-semibold"
            >
              Limpiar Filtros
            </button>
          </div>
        </div>
      </div>

      {/* Users Table */}
      <div className="bg-white rounded-xl shadow-md overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">
                  Nombre
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">
                  Email
                </th>
                
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">
                  Fecha de Unión
                </th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">
                  Pedidos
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
              {filteredUsers.map((user) => (
                <tr
                  key={user.id}
                  className="border-b border-gray-200 hover:bg-gray-50 transition-colors"
                >
                  <td className="px-6 py-4 font-semibold text-gray-900">
                    {user.name}
                  </td>
                  <td className="px-6 py-4 text-gray-700">{user.email}</td>
                  <td className="px-6 py-4 text-gray-700">{user.joinDate}</td>
                  <td className="px-6 py-4 font-semibold text-gray-900">
                    {user.orders}
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        user.status === "Activo"
                          ? "bg-green-100 text-green-700"
                          : "bg-gray-100 text-gray-700"
                      }`}
                    >
                      {user.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex gap-2">
                      <button className="px-3 py-1 bg-cyan-100 text-cyan-700 rounded hover:bg-cyan-200 transition-colors text-sm font-semibold">
                        Ver
                      </button>
                      <button className="px-3 py-1 bg-red-100 text-red-700 rounded hover:bg-red-200 transition-colors text-sm font-semibold">
                        Eliminar
                      </button>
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

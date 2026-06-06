export default function Reports() {
  const reports = [
    {
      id: 1,
      name: "Reporte de Ventas Mensuales",
      description: "Ventas totales, ingresos y tendencias del mes",
      lastGenerated: "2026-05-20",
      data: {
        totalSales: 245,
        revenue: "$12,450.50",
        avgOrder: "$50.82",
      },
    },
    {
      id: 2,
      name: "Top Libros Vendidos",
      description: "Los 10 libros más vendidos este mes",
      lastGenerated: "2026-05-20",
      data: {
        topBook: "El Quijote",
        unitsSold: 45,
        revenue: "$899.55",
      },
    },
    {
      id: 3,
      name: "Reporte de Usuarios",
      description: "Nuevos usuarios, usuarios activos e inactivos",
      lastGenerated: "2026-05-19",
      data: {
        newUsers: 12,
        activeUsers: 1400,
        inactiveUsers: 142,
      },
    },
    {
      id: 4,
      name: "Análisis de Inventario",
      description: "Stock actual, movimientos y predicciones",
      lastGenerated: "2026-05-18",
      data: {
        totalItems: 609,
        lowStock: 3,
        outOfStock: 0,
      },
    },
  ];

  const monthlyData = [
    { month: "Enero", sales: 120, revenue: "$4,500" },
    { month: "Febrero", sales: 145, revenue: "$5,200" },
    { month: "Marzo", sales: 180, revenue: "$7,800" },
    { month: "Abril", sales: 210, revenue: "$9,500" },
    { month: "Mayo", sales: 245, revenue: "$12,450" },
  ];

  return (
    <div className="space-y-8">
      <div className="bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white rounded-2xl p-8 shadow-lg">
        <h1 className="text-3xl font-bold">Reportes y Estadísticas</h1>
        <p className="text-violet-100 mt-2">
          Analiza el desempeño de tu tienda
        </p>
      </div>

      {/* Reports Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {reports.map((report) => (
          <div
            key={report.id}
            className="bg-white rounded-xl shadow-md p-6 border-l-4 border-violet-600"
          >
            <h3 className="text-lg font-bold text-gray-900 mb-2">
              {report.name}
            </h3>
            <p className="text-gray-600 text-sm mb-4">{report.description}</p>

            <div className="bg-gray-50 rounded-lg p-4 mb-4 space-y-2">
              {Object.entries(report.data).map(([key, value]) => (
                <div key={key} className="flex justify-between">
                  <span className="text-gray-600 text-sm capitalize">
                    {key.replace(/([A-Z])/g, " $1")}:
                  </span>
                  <span className="font-semibold text-gray-900">{value}</span>
                </div>
              ))}
            </div>

            <p className="text-xs text-gray-500 mb-4">
              Última generación: {report.lastGenerated}
            </p>

            <div className="flex gap-2">
              <button className="flex-1 px-3 py-2 bg-violet-100 text-violet-700 rounded hover:bg-violet-200 transition-colors text-sm font-semibold">
                Ver Detalle
              </button>
              <button className="flex-1 px-3 py-2 bg-gray-200 text-gray-800 rounded hover:bg-gray-300 transition-colors text-sm font-semibold">
                📥 Descargar
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Monthly Chart */}
      <div className="bg-white rounded-xl shadow-md p-8">
        <h2 className="text-2xl font-bold mb-6 text-gray-900">
          Tendencia de Ventas Mensuales
        </h2>

        <div className="space-y-6">
          {monthlyData.map((data, index) => {
            const maxSales = Math.max(...monthlyData.map((d) => d.sales));
            const percentage = (data.sales / maxSales) * 100;

            return (
              <div key={index}>
                <div className="flex justify-between items-center mb-2">
                  <span className="font-semibold text-gray-900">
                    {data.month}
                  </span>
                  <div className="text-right">
                    <p className="font-semibold text-gray-900">
                      {data.sales} pedidos
                    </p>
                    <p className="text-sm text-gray-600">{data.revenue}</p>
                  </div>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-gradient-to-r from-violet-500 to-fuchsia-500 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${percentage}%` }}
                  ></div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Export Options */}
      <div className="bg-gradient-to-r from-violet-100 to-fuchsia-100 rounded-xl p-8 border border-violet-200">
        <h3 className="text-xl font-bold text-gray-900 mb-4">
          Exportar Reportes
        </h3>
        <p className="text-gray-700 mb-6">
          Descarga tus reportes en diferentes formatos
        </p>
        <div className="flex flex-wrap gap-3">
          <button className="px-4 py-2 bg-violet-600 text-white rounded-lg hover:bg-violet-700 transition-colors font-semibold">
            Exportar a Excel
          </button>
          <button className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-semibold">
            📄 Exportar a PDF
          </button>
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold">
            Generar Gráfico
          </button>
        </div>
      </div>
    </div>
  );
}

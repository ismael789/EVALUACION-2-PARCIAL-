import { useParams } from "react-router-dom";

export default function OrderStatus() {
  const { orderId } = useParams();

  const orderDetails = {
    id: orderId || "ORD001",
    date: "2026-05-20",
    status: "Entregado",
    total: "$45.99",
    items: [
      {
        id: 1,
        title: "El Quijote",
        author: "Miguel de Cervantes",
        quantity: 1,
        price: "$19.99",
      },
      {
        id: 2,
        title: "La Casa de Espíritus",
        author: "Isabel Allende",
        quantity: 1,
        price: "$25.99",
      },
    ],
    timeline: [
      {
        date: "2026-05-15",
        status: "Confirmado",
        description: "Tu pedido fue confirmado",
        icon: "",
      },
      {
        date: "2026-05-15",
        status: "Procesado",
        description: "Tu pedido fue procesado",
        icon: "",
      },
      {
        date: "2026-05-19",
        status: "Listo para recogida",
        description: "Tu pedido está listo para recogida en tienda",
        icon: "",
      },
      {
        date: "2026-05-20",
        status: "Recogido",
        description: "Has recogido tu pedido",
        icon: "",
      },
    ],
  };

  return (
    <div className="space-y-8">
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-2xl p-8 shadow-lg">
        <h1 className="text-3xl font-bold">Seguimiento de Pedido</h1>
        <p className="text-indigo-100 mt-2">Pedido {orderDetails.id}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Order Summary */}
        <div className="lg:col-span-2 space-y-6">
          {/* Order Header */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">
                  {orderDetails.id}
                </h2>
                <p className="text-gray-600 text-sm">{orderDetails.date}</p>
              </div>
              <span className="px-4 py-2 bg-green-100 text-green-700 rounded-full font-semibold">
                {orderDetails.status}
              </span>
            </div>
          </div>

          {/* Timeline */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <h3 className="text-lg font-bold mb-6 text-gray-900">
              Estado del Pedido
            </h3>
            <div className="space-y-4">
              {orderDetails.timeline.map((event, index) => (
                <div key={index} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-lg">
                      {event.icon}
                    </div>
                    {index < orderDetails.timeline.length - 1 && (
                      <div className="w-1 h-12 bg-indigo-200 my-1"></div>
                    )}
                  </div>
                  <div className="pt-2">
                    <p className="font-semibold text-gray-900">
                      {event.status}
                    </p>
                    <p className="text-sm text-gray-600">
                      {event.description}
                    </p>
                    <p className="text-xs text-gray-500 mt-1">{event.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Items */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <h3 className="text-lg font-bold mb-4 text-gray-900">
              Artículos del Pedido
            </h3>
            <div className="space-y-4">
              {orderDetails.items.map((item) => (
                <div
                  key={item.id}
                  className="flex justify-between items-center pb-4 border-b border-gray-200 last:border-b-0 last:pb-0"
                >
                  <div>
                    <p className="font-semibold text-gray-900">
                      {item.title}
                    </p>
                    <p className="text-sm text-gray-600">{item.author}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-gray-900">
                      x{item.quantity}
                    </p>
                    <p className="text-gray-600">{item.price}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Pickup Info */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <h3 className="text-lg font-bold mb-4 text-gray-900">
              Recogida en Tienda
            </h3>
            <p className="text-gray-700 font-semibold">Tienda Librería Digital</p>
            <p className="text-gray-600">Av. Ficción 123, Col. Literatura</p>
            <p className="text-sm text-gray-500 mt-2">Presenta tu número de pedido en caja para recoger tu compra.</p>
          </div>

          {/* Order Total */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <h3 className="text-lg font-bold mb-4 text-gray-900">
              Resumen del Pedido
            </h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-700">Subtotal</span>
                <span className="font-semibold text-gray-900">$40.00</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-700">Recogida en tienda</span>
                <span className="font-semibold text-gray-900">Gratis</span>
              </div>
              <div className="border-t border-gray-200 pt-3 flex justify-between">
                <span className="font-bold text-gray-900">Total</span>
                <span className="text-2xl font-bold text-indigo-600">
                  {orderDetails.total}
                </span>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="space-y-3">
            <button className="w-full px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors font-semibold">
              Descargar Factura
            </button>
            <button className="w-full px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition-colors font-semibold">
              Contactar Soporte
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

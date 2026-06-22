import { useCart } from "../context/CartContext";
import { FaTimes, FaShoppingCart, FaMinus, FaPlus } from 'react-icons/fa';

export default function Carrito() {
  const {
    isCartOpen,
    toggleCart,
    cartItems,
    removeFromCart,
    updateQuantity,
    cartTotal,
  } = useCart();

  if (!isCartOpen) return null;

  return (
    <>
      {/* Backdrop overlay */}
      <div
        className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 transition-opacity"
        onClick={toggleCart}
      />

      {/* Drawer */}
      <div className="fixed inset-y-0 right-0 z-50 w-full max-w-md bg-surface shadow-2xl flex flex-col animate-slide-in">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
          <h2 className="text-xl font-semibold text-slate-900">Tu Carrito</h2>
          <button
            onClick={toggleCart}
            className="p-2 text-slate-400 hover:text-slate-900 transition-colors rounded-full hover:bg-slate-100"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              className="w-5 h-5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {cartItems.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                  <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center text-slate-400">
                    <FaShoppingCart className="w-10 h-10" />
                  </div>
              <p className="text-slate-500">Tu carrito está vacío</p>
              <button
                onClick={toggleCart}
                className="text-sm font-semibold text-slate-900 underline underline-offset-4"
              >
                Seguir explorando
              </button>
            <button
              onClick={toggleCart}
              className="p-2 text-slate-400 hover:text-slate-900 transition-colors rounded-full hover:bg-slate-100"
            >
              <FaTimes className="w-5 h-5" />
            </button>
                          {item.price}
                        </p>
                      </div>
                      <p className="mt-1 text-xs text-slate-500">
                        {item.authors}
                      </p>
                    </div>
                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center border border-slate-200 rounded-full">
                        <button
                          onClick={() => updateQuantity(item.id, -1)}
                          className="px-2 py-1 text-slate-500 hover:text-slate-900"
                        >
                          <FaMinus />
                        </button>
                        <span className="text-sm font-medium px-2 min-w-[2ch] text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, 1)}
                          className="px-2 py-1 text-slate-500 hover:text-slate-900"
                        >
                          <FaPlus />
                        </button>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-xs text-red-500 font-medium hover:text-red-700 hover:underline"
                      >
                        Eliminar
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {cartItems.length > 0 && (
          <div className="border-t border-slate-100 p-6 bg-slate-50">
            <div className="flex items-center justify-between mb-4">
              <span className="text-base font-semibold text-slate-900">
                Subtotal
              </span>
              <span className="text-lg font-bold text-slate-900">
                ${cartTotal.toFixed(2)}
              </span>
            </div>
            <p className="text-xs text-slate-500 mb-4">
              Los impuestos se calcularán en el checkout. Recogida en tienda disponible.
            </p>
            <button className="w-full rounded-full bg-slate-900 px-4 py-3.5 text-sm font-semibold text-white shadow-md transition hover:bg-slate-800 active:scale-[0.98] btn-primary">
              Proceder al pago
            </button>
          </div>
        )}
      </div>
      
      <style>{`
        @keyframes slide-in {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }
        .animate-slide-in {
          animation: slide-in 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>
    </>
  );
}

import { useState } from "react";

export default function AccountSettings() {
  const [tabs, setTabs] = useState("preferences");

  return (
    <div className="space-y-8">
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-2xl p-8 shadow-lg">
        <h1 className="text-3xl font-bold">Configuración de Cuenta</h1>
        <p className="text-indigo-100 mt-2">
          Personaliza tu experiencia en Librería Digital
        </p>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-xl shadow-md">
        <div className="flex border-b border-gray-200">
          <button
            onClick={() => setTabs("preferences")}
            className={`flex-1 py-4 px-6 font-semibold transition-colors ${
              tabs === "preferences"
                ? "border-b-2 border-indigo-600 text-indigo-600"
                : "text-gray-600 hover:text-gray-800"
            }`}
          >
            Preferencias
          </button>
          <button
            onClick={() => setTabs("privacy")}
            className={`flex-1 py-4 px-6 font-semibold transition-colors ${
              tabs === "privacy"
                ? "border-b-2 border-indigo-600 text-indigo-600"
                : "text-gray-600 hover:text-gray-800"
            }`}
          >
            Privacidad
          </button>
          <button
            onClick={() => setTabs("notifications")}
            className={`flex-1 py-4 px-6 font-semibold transition-colors ${
              tabs === "notifications"
                ? "border-b-2 border-indigo-600 text-indigo-600"
                : "text-gray-600 hover:text-gray-800"
            }`}
          >
            Notificaciones
          </button>
          <button
            onClick={() => setTabs("security")}
            className={`flex-1 py-4 px-6 font-semibold transition-colors ${
              tabs === "security"
                ? "border-b-2 border-indigo-600 text-indigo-600"
                : "text-gray-600 hover:text-gray-800"
            }`}
          >
            Seguridad
          </button>
        </div>

        <div className="p-8">
          {/* Preferences Tab */}
          {tabs === "preferences" && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-gray-900">Preferencias</h2>

              <div>
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    defaultChecked
                    className="w-5 h-5 rounded"
                  />
                  <span className="text-gray-900 font-medium">
                    Mostrar ofertas y promociones especiales
                  </span>
                </label>
              </div>

              <div>
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    defaultChecked
                    className="w-5 h-5 rounded"
                  />
                  <span className="text-gray-900 font-medium">
                    Recomendaciones basadas en mis compras
                  </span>
                </label>
              </div>

              <div>
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    className="w-5 h-5 rounded"
                  />
                  <span className="text-gray-900 font-medium">
                    Compartir mis reseñas en redes sociales
                  </span>
                </label>
              </div>

              <div>
                <label className="block text-gray-900 font-medium mb-2">
                  Idioma preferido
                </label>
                <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500">
                  <option>Español</option>
                  <option>Inglés</option>
                  <option>Francés</option>
                  <option>Alemán</option>
                </select>
              </div>

              <div>
                <label className="block text-gray-900 font-medium mb-2">
                  Tema
                </label>
                <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500">
                  <option>Claro (actual)</option>
                  <option>Oscuro</option>
                  <option>Automático</option>
                </select>
              </div>
            </div>
          )}

          {/* Privacy Tab */}
          {tabs === "privacy" && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-gray-900">Privacidad</h2>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <p className="text-blue-900 text-sm">
                  Controla quién puede ver tu información y actividad en la
                  plataforma.
                </p>
              </div>

              <div>
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    defaultChecked
                    className="w-5 h-5 rounded"
                  />
                  <span className="text-gray-900 font-medium">
                    Mostrar mi perfil públicamente
                  </span>
                </label>
              </div>

              <div>
                <label className="flex items-center gap-3 cursor-pointer">
                  <input type="checkbox" className="w-5 h-5 rounded" />
                  <span className="text-gray-900 font-medium">
                    Permitir que otros vean mis reseñas
                  </span>
                </label>
              </div>

              <div>
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    defaultChecked
                    className="w-5 h-5 rounded"
                  />
                  <span className="text-gray-900 font-medium">
                    Permitir que otros contacten con mi correo
                  </span>
                </label>
              </div>

              <button className="w-full px-4 py-2 border border-red-300 text-red-600 rounded-lg hover:bg-red-50 transition-colors font-semibold mt-6">
                Descargar mis datos
              </button>
            </div>
          )}

          {/* Notifications Tab */}
          {tabs === "notifications" && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-gray-900">
                Notificaciones
              </h2>

              <div className="space-y-4">
                <div className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-semibold text-gray-900">
                      📧 Correo Electrónico
                    </span>
                    <label className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        defaultChecked
                        className="w-4 h-4 rounded"
                      />
                    </label>
                  </div>
                  <p className="text-sm text-gray-600">
                    Recibe notificaciones por correo
                  </p>
                </div>

                <div className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-semibold text-gray-900">
                      🔔 Notificaciones del Sistema
                    </span>
                    <label className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        defaultChecked
                        className="w-4 h-4 rounded"
                      />
                    </label>
                  </div>
                  <p className="text-sm text-gray-600">
                    Recibe notificaciones en la plataforma
                  </p>
                </div>

                <div className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-semibold text-gray-900">
                      📱 SMS
                    </span>
                    <label className="flex items-center gap-2">
                      <input type="checkbox" className="w-4 h-4 rounded" />
                    </label>
                  </div>
                  <p className="text-sm text-gray-600">
                    Recibe notificaciones por SMS (requiere verificación)
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Security Tab */}
          {tabs === "security" && (
            <div className="space-y-6">
              <h2 className="text-xl font-bold text-gray-900">Seguridad</h2>

              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <p className="text-green-900 text-sm">
                  ✓ Tu cuenta es segura. Última verificación hace 2 horas.
                </p>
              </div>

              <div className="border border-gray-200 rounded-lg p-4">
                <h3 className="font-semibold text-gray-900 mb-2">
                  Cambiar Contraseña
                </h3>
                <p className="text-sm text-gray-600 mb-4">
                  Actualiza tu contraseña regularmente para mantener tu cuenta
                  segura
                </p>
                <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors font-semibold">
                  Cambiar Contraseña
                </button>
              </div>

              <div className="border border-gray-200 rounded-lg p-4">
                <h3 className="font-semibold text-gray-900 mb-2">
                  Verificación de Dos Factores
                </h3>
                <p className="text-sm text-gray-600 mb-4">
                  Añade una capa extra de seguridad a tu cuenta
                </p>
                <button className="px-4 py-2 border border-indigo-600 text-indigo-600 rounded-lg hover:bg-indigo-50 transition-colors font-semibold">
                  Configurar 2FA
                </button>
              </div>

              <div className="border border-gray-200 rounded-lg p-4">
                <h3 className="font-semibold text-gray-900 mb-2">
                  Sesiones Activas
                </h3>
                <p className="text-sm text-gray-600 mb-4">
                  1 sesión activa actualmente
                </p>
                <button className="px-4 py-2 border border-red-300 text-red-600 rounded-lg hover:bg-red-50 transition-colors font-semibold">
                  Cerrar Todas las Sesiones
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

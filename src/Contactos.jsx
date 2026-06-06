import Breadcrumbs from "./components/Breadcrumbs.jsx";

export default function Contactos() {
  return (
    <div className="min-h-screen bg-white text-slate-900 pb-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-6">
        <Breadcrumbs />
        <div className="mt-12 text-center max-w-2xl mx-auto mb-16">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif font-semibold tracking-tight text-slate-950 mb-4">
            Ponte en contacto
          </h1>
          <p className="text-lg text-slate-600">
            ¿Tienes alguna pregunta, sugerencia o comentario? Nos encantaría escucharte. Completa el formulario y te responderemos lo antes posible.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12 bg-white rounded-[2.5rem] shadow-xl p-4 sm:p-8 md:p-12 border border-slate-100">
          <div className="lg:col-span-2 space-y-8">
            <div>
              <h3 className="text-sm uppercase tracking-widest font-semibold text-slate-500 mb-2">
                Ubicación
              </h3>
              <p className="text-slate-900 font-medium text-lg">
                Ciudad de México, México
              </p>
              <p className="text-slate-600 mt-1">Av. Ficción 123, Col. Literatura</p>
            </div>
            <div>
              <h3 className="text-sm uppercase tracking-widest font-semibold text-slate-500 mb-2">
                Email
              </h3>
              <a href="mailto:hola@libreriadigital.com" className="text-slate-900 font-medium text-lg hover:underline">
                hola@libreriadigital.com
              </a>
            </div>
            <div>
              <h3 className="text-sm uppercase tracking-widest font-semibold text-slate-500 mb-2">
                Teléfono
              </h3>
              <p className="text-slate-900 font-medium text-lg">
                +52 55 1234 5678
              </p>
            </div>
          </div>

          <div className="lg:col-span-3">
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium text-slate-700">Nombre completo</label>
                  <input 
                    type="text" 
                    id="name" 
                    className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 focus:outline-none focus:ring-2 focus:ring-slate-900 focus:bg-white transition-colors"
                    placeholder="Juan Pérez"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium text-slate-700">Correo electrónico</label>
                  <input 
                    type="email" 
                    id="email" 
                    className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 focus:outline-none focus:ring-2 focus:ring-slate-900 focus:bg-white transition-colors"
                    placeholder="juan@ejemplo.com"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label htmlFor="subject" className="text-sm font-medium text-slate-700">Asunto</label>
                <input 
                  type="text" 
                  id="subject" 
                  className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 focus:outline-none focus:ring-2 focus:ring-slate-900 focus:bg-white transition-colors"
                  placeholder="Duda sobre una compra o recogida"
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium text-slate-700">Mensaje</label>
                <textarea 
                  id="message" 
                  rows="5"
                  className="w-full px-4 py-3 rounded-xl bg-white border border-slate-200 focus:outline-none focus:ring-2 focus:ring-slate-900 focus:bg-white transition-colors resize-none"
                  placeholder="Escribe tu mensaje aquí..."
                ></textarea>
              </div>
              <button className="w-full md:w-auto px-8 py-3.5 bg-slate-900 text-white font-semibold rounded-full hover:bg-slate-800 transition-transform active:scale-95 shadow-md">
                Enviar Mensaje
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
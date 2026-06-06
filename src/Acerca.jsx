import Breadcrumbs from "./components/Breadcrumbs.jsx";

export default function Acerca() {
  return (
    <div className="min-h-screen bg-white text-slate-900 pb-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-6">
        <Breadcrumbs />
        <div className="mt-12 text-center max-w-3xl mx-auto">
          <p className="text-sm uppercase tracking-[0.3em] text-slate-500 mb-4 font-semibold">
            Nuestra Historia
          </p>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif font-semibold tracking-tight text-slate-950 mb-6">
            Apasionados por la lectura y las buenas historias
          </h1>
          <p className="text-lg text-slate-600 leading-relaxed">
            Fundada con el objetivo de llevar la literatura a cada rincón, nuestra librería digital ofrece una selección curada de las mejores obras de ficción, clásicos y novedades. Creemos que un libro tiene el poder de transformar perspectivas y conectar mundos.
          </p>
        </div>

        <div className="mt-20 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="rounded-[2.5rem] overflow-hidden shadow-xl">
            <img 
              src="https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?q=80&w=2070&auto=format&fit=crop" 
              alt="Librería" 
              className="w-full h-auto object-cover aspect-video md:aspect-square"
            />
          </div>
          <div className="space-y-8">
            <div>
              <h2 className="text-3xl font-serif font-semibold text-slate-900 mb-3">Misión</h2>
              <p className="text-slate-600 leading-relaxed">
                Democratizar el acceso a la lectura mediante una plataforma intuitiva y accesible, donde lectores de todas las edades puedan descubrir, explorar y adquirir sus próximos libros favoritos con facilidad.
              </p>
            </div>
            <div>
              <h2 className="text-3xl font-serif font-semibold text-slate-900 mb-3">Visión</h2>
              <p className="text-slate-600 leading-relaxed">
                Convertirnos en el punto de encuentro virtual de la comunidad hispanohablante apasionada por la literatura, fomentando el hábito de la lectura y el apoyo a autores emergentes y consolidados.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
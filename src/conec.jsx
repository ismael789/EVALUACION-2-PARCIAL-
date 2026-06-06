import { Link } from "react-router-dom";
import SlashImg from "./assets/slash.png";

export default function Breadcrumb() {
  return (
    <div className="w-full" style={{
      background: "linear-gradient(135deg, #1e1b4b 0%, #312e81 40%, #4338ca 100%)"
    }}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <ul className="flex flex-wrap justify-center gap-4 py-3 text-base items-center">
          <li className="group cursor-pointer">
            <Link 
              to="/home"
              className="text-white/80 hover:text-amber-300 px-3 py-2 rounded-lg transition-all duration-300 group-hover:bg-white/10 flex items-center gap-2"
            >
              <span>Inicio</span>
            </Link>
          </li>
          <div className="text-white/40">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </div>
          <li className="group cursor-pointer">
            <Link 
              to="/libros"
              className="text-white/80 hover:text-amber-300 px-3 py-2 rounded-lg transition-all duration-300 group-hover:bg-white/10 flex items-center gap-2"
            >
              <span>Libros</span>
            </Link>
          </li>
          <div className="text-white/40">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </div>
          <li className="group cursor-pointer">
            <Link 
              to="/acerca"
              className="text-white/80 hover:text-amber-300 px-3 py-2 rounded-lg transition-all duration-300 group-hover:bg-white/10 flex items-center gap-2"
            >
              <span>Acerca</span>
            </Link>
          </li>
          <div className="text-white/40">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </div>
          <li className="group cursor-pointer">
            <Link 
              to="/contactos"
              className="text-white/80 hover:text-amber-300 px-3 py-2 rounded-lg transition-all duration-300 group-hover:bg-white/10 flex items-center gap-2"
            >
              <span>Contactos</span>
            </Link>
          </li>
        </ul>
      </div>
    </div>
  );
}
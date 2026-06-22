import { Link } from 'react-router-dom';
import logo from '../assets/logo.png';
import { FaTwitter, FaInstagram } from 'react-icons/fa';

export default function Footer() {
  return (
    <footer className="w-full" style={{ background: "linear-gradient(90deg,#0ea5a4 0%, #06b6d4 50%, #10b981 100%)" }}>
      <div className="w-full px-0 py-8 text-white">
        {/* Main footer content - Minimalista */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-6">
          
          {/* Brand Section */}
          <div className="flex items-center gap-3">
            <img
              src={logo}
              alt="Librería Digital"
              style={{ width: "40px", height: "40px", objectFit: "contain", flexShrink: 0 }}
            />
            <div>
              <p className="font-bold text-white">Librería Digital</p>
              <p className="text-xs text-white/90">Tu plataforma de lectura digital</p>
            </div>
          </div>

          {/* Legal Links - Compacto */}
          <div className="flex items-center gap-4 text-sm">
            <a href="#" className="text-white/90 hover:text-amber-200 transition-colors">
              Términos
            </a>
            <span className="text-white/40">•</span>
            <a href="#" className="text-white/90 hover:text-amber-200 transition-colors">
              Privacidad
            </a>
            <span className="text-white/40">•</span>
            <a href="#" className="text-white/90 hover:text-amber-200 transition-colors">
              Cookies
            </a>
          </div>

          {/* Social Media - Derecha */}
          <div className="flex gap-3">
            <a 
              href="#" 
              className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors text-white"
              aria-label="Twitter"
            >
              <FaTwitter className="w-4 h-4" />
            </a>
            <a 
              href="#" 
              className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors text-white"
              aria-label="Instagram"
            >
              <FaInstagram className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Divider minimalista */}
        <div className="border-t border-white/20 mt-6 pt-6">
          <p className="text-xs text-center text-white/90">
            &copy; {new Date().getFullYear()} Librería Digital. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}

import React from "react";
import { FaHeart, FaRegHeart, FaCartPlus, FaInfoCircle } from 'react-icons/fa';

export default function BookCard({ book, onOpen, onAddToCart, favorites = [], onToggleFavorite }) {
  const isFav = favorites.includes(book.id);

  return (
    <article className="group relative flex flex-col items-stretch overflow-hidden bg-white rounded-lg shadow-sm hover:shadow-lg transition-transform duration-300 hover:-translate-y-1">
      <div className="relative w-full flex items-center justify-center bg-slate-50 p-4 cursor-pointer" onClick={() => onOpen(book)}>
        <img src={book.thumbnail} alt={book.title} loading="lazy" className="w-[220px] h-[320px] object-cover rounded-md" onError={(e)=>e.currentTarget.src='https://via.placeholder.com/220x320?text=Portada'} />
        {book.badge && (
          <span className="absolute top-3 left-3 bg-[#ff5a00] text-white text-xs font-semibold px-2 py-1 rounded">{book.badge}</span>
        )}
        <span className="absolute top-3 right-3 bg-white/80 text-xs px-2 py-1 rounded text-slate-700">{book.category || book.publisher || 'General'}</span>

        <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-200 rounded-md">
          <div className="flex gap-2">
            <button onClick={(e)=>{ e.stopPropagation(); onOpen(book); }} className="bg-white px-3 py-2 rounded-md text-sm font-medium flex items-center gap-2">
              <FaInfoCircle className="w-4 h-4" /> Ver detalles
            </button>
            <button onClick={(e)=>{ e.stopPropagation(); onAddToCart(book); }} className="bg-gradient-to-r from-sky-600 to-teal-400 hover:from-sky-700 hover:to-teal-500 text-white px-3 py-2 rounded-md text-sm font-medium flex items-center gap-2">
              <FaCartPlus className="w-4 h-4" /> Agregar
            </button>
            <button onClick={(e)=>{ e.stopPropagation(); onToggleFavorite(book.id); }} className="bg-white px-3 py-2 rounded-md text-sm font-medium flex items-center">
              {isFav ? <FaHeart className="text-red-500 w-4 h-4" /> : <FaRegHeart className="w-4 h-4 text-slate-700" />}
            </button>
          </div>
        </div>
      </div>

      <div className="flex flex-col flex-1 p-4 gap-2">
        <h3 className="text-sm font-semibold text-slate-900 line-clamp-2">{book.title}</h3>
        <p className="text-xs text-slate-500">{book.authors}</p>
        <div className="mt-2 flex items-center justify-between">
          <div>
            <div className="text-lg font-bold text-slate-900">{book.price}</div>
            {typeof book.availabilityCount !== 'undefined' && (
              <div className={`text-sm mt-1 ${book.availabilityCount>5?'text-emerald-600':'text-amber-600'}`}>
                {book.availabilityCount === 0 ? 'Agotado' : book.availabilityCount <= 3 ? `Solo quedan ${book.availabilityCount} unidades` : '✓ Disponible'}
              </div>
            )}
          </div>
          <div>
            <button onClick={()=>onAddToCart(book)} className="px-3 py-2 bg-gradient-to-r from-sky-600 to-teal-400 hover:from-sky-700 hover:to-teal-500 text-white rounded-md shadow-md flex items-center gap-2">
              <FaCartPlus className="w-4 h-4" /> Comprar
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

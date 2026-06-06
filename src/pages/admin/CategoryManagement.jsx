import { useState } from "react";

export default function CategoryManagement() {
  const [showForm, setShowForm] = useState(false);
  const [categories, setCategories] = useState([
    { id: 1, name: "Clásicos", books: 45, description: "Literatura clásica mundial" },
    { id: 2, name: "Distopía", books: 23, description: "Novelas distópicas" },
    { id: 3, name: "Realismo Mágico", books: 18, description: "Realismo mágico" },
    { id: 4, name: "Romance", books: 67, description: "Novelas románticas" },
    { id: 5, name: "Ciencia Ficción", books: 34, description: "Literatura de ciencia ficción" },
  ]);

  const [formData, setFormData] = useState({
    name: "",
    description: "",
  });

  const handleAddCategory = (e) => {
    e.preventDefault();
    if (formData.name) {
      const newCategory = {
        id: Math.max(...categories.map((c) => c.id), 0) + 1,
        ...formData,
        books: 0,
      };
      setCategories([...categories, newCategory]);
      setFormData({ name: "", description: "" });
      setShowForm(false);
    }
  };

  const handleDeleteCategory = (id) => {
    setCategories(categories.filter((c) => c.id !== id));
  };

  return (
    <div className="space-y-8">
      <div className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-2xl p-8 shadow-lg">
        <h1 className="text-3xl font-bold">Gestión de Categorías</h1>
        <p className="text-emerald-100 mt-2">
          {categories.length} categorías disponibles
        </p>
      </div>

      {/* Add Category Form */}
      {showForm && (
        <div className="bg-white rounded-xl shadow-md p-6">
          <h2 className="text-2xl font-bold mb-6">Agregar Nueva Categoría</h2>
          <form onSubmit={handleAddCategory} className="space-y-4">
            <input
              type="text"
              placeholder="Nombre de la Categoría"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
            <textarea
              placeholder="Descripción"
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
              rows="3"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
            ></textarea>
            <div className="flex gap-4 mt-6">
              <button
                type="submit"
                className="px-6 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors font-semibold"
              >
                Agregar Categoría
              </button>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="px-6 py-2 bg-gray-300 text-gray-800 rounded-lg hover:bg-gray-400 transition-colors font-semibold"
              >
                Cancelar
              </button>
            </div>
          </form>
        </div>
      )}

      {!showForm && (
        <button
          onClick={() => setShowForm(true)}
          className="px-6 py-3 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition-colors font-semibold flex items-center gap-2"
        >
          <span>+</span> Agregar Nueva Categoría
        </button>
      )}

      {/* Categories Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((category) => (
          <div
            key={category.id}
            className="bg-white rounded-xl shadow-md p-6 border-l-4 border-emerald-600 hover:shadow-lg transition-shadow"
          >
            <h3 className="text-lg font-bold text-gray-900 mb-2">
              {category.name}
            </h3>
            <p className="text-gray-600 text-sm mb-4">{category.description}</p>
            <div className="flex items-center justify-between mb-4">
              <span className="text-2xl font-bold text-emerald-600">
                {category.books}
              </span>
              <span className="text-xs text-gray-500">
                {category.books === 1 ? "libro" : "libros"}
              </span>
            </div>
            <div className="flex gap-2">
              <button className="flex-1 px-3 py-2 bg-emerald-100 text-emerald-700 rounded hover:bg-emerald-200 transition-colors text-sm font-semibold">
                Editar
              </button>
              <button
                onClick={() => handleDeleteCategory(category.id)}
                className="flex-1 px-3 py-2 bg-red-100 text-red-700 rounded hover:bg-red-200 transition-colors text-sm font-semibold"
              >
                Eliminar
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

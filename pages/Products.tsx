
import React, { useState, useEffect } from 'react';
import ProductCard from '../components/ProductCard';
import { Product } from '../types';
import { Filter, ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react';
import { products as initialProducts } from '../data/products';
import { trackViewItemList } from '../utils/analytics';

const ITEMS_PER_PAGE = 12;

const Products: React.FC = () => {
  const [products] = useState<Product[]>(initialProducts);
  const [selectedMaterial, setSelectedMaterial] = useState<string>('All');
  const [selectedShape, setSelectedShape] = useState<string>('All');
  const [currentPage, setCurrentPage] = useState<number>(1);

  useEffect(() => {
    trackViewItemList(initialProducts);
  }, []);

  // Reset page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [selectedMaterial, selectedShape]);

  // Filtering Logic
  const filteredProducts = products.filter(p => {
    if (selectedMaterial !== 'All' && p.material !== selectedMaterial) return false;
    if (selectedShape !== 'All' && p.shape !== selectedShape) return false;
    return true;
  });

  // Pagination Logic
  const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE);
  const indexOfLastItem = currentPage * ITEMS_PER_PAGE;
  const indexOfFirstItem = indexOfLastItem - ITEMS_PER_PAGE;
  const currentItems = filteredProducts.slice(indexOfFirstItem, indexOfLastItem);

  const handlePageChange = (page: number) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="bg-light min-h-screen pb-12">
      <div className="bg-white shadow-sm py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-heading font-bold text-primary mb-4">Colección Completa</h1>
          <p className="text-gray-500 max-w-2xl mx-auto">Explora nuestra selección premium de lentes de sol. Encuentra tu par perfecto.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6">
        {/* Banner Destacado con la imagen proporcionada */}
        <div className="relative mb-12 rounded-3xl overflow-hidden h-[300px] md:h-[450px] shadow-2xl group border-4 border-white">
          <img 
            src="https://lh3.googleusercontent.com/d/1e61rf1fa5w7FeYazS-DLA6l_TDHnaI6w" 
            alt="Banner Colección Valdespino" 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/40 to-transparent flex items-center px-8 md:px-16">
            <div className="text-white max-w-lg">
              <span className="inline-block bg-accent text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest mb-4">
                Modelo Destacado
              </span>
              <h2 className="text-3xl md:text-5xl font-heading font-bold mb-4 leading-tight">Aviador Premium Gold</h2>
              <p className="text-gray-200 mb-8 font-light text-sm md:text-lg">
                El equilibrio perfecto entre elegancia clásica y protección moderna. Nuestro modelo más solicitado de la temporada.
              </p>
              <div className="flex gap-4">
                <button 
                   onClick={() => {
                     const el = document.getElementById('product-grid');
                     el?.scrollIntoView({ behavior: 'smooth' });
                   }}
                   className="bg-white text-primary px-8 py-3 rounded-xl font-bold hover:bg-accent hover:text-white transition-all shadow-lg flex items-center gap-2"
                >
                  Comprar Ahora
                </button>
              </div>
            </div>
          </div>
        </div>
        
        {/* Filters Bar & Results Count */}
        <div id="product-grid" className="flex flex-col sm:flex-row justify-between items-center mb-8 gap-4 bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <div className="flex items-center gap-2 text-gray-600">
                <span className="font-bold text-primary">{filteredProducts.length}</span> resultados
            </div>

            <div className="flex flex-wrap items-center gap-4 w-full sm:w-auto">
                <div className="relative w-full sm:w-48">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Filter size={16} className="text-gray-400" />
                    </div>
                    <select 
                        value={selectedMaterial}
                        onChange={(e) => setSelectedMaterial(e.target.value)}
                        className="w-full pl-10 pr-8 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-accent focus:border-accent text-sm text-gray-700 appearance-none bg-white cursor-pointer"
                    >
                        <option value="All">Todos los Materiales</option>
                        {['Acetato', 'Titanio', 'Metal', 'Madera'].map(m => (
                            <option key={m} value={m}>{m}</option>
                        ))}
                    </select>
                    <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                        <ChevronDown size={14} className="text-gray-400" />
                    </div>
                </div>

                <div className="relative w-full sm:w-48">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Filter size={16} className="text-gray-400" />
                    </div>
                    <select 
                        value={selectedShape}
                        onChange={(e) => setSelectedShape(e.target.value)}
                        className="w-full pl-10 pr-8 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-accent focus:border-accent text-sm text-gray-700 appearance-none bg-white cursor-pointer"
                    >
                        <option value="All">Todas las Formas</option>
                        {['Aviador', 'Redondo', 'Cuadrado', 'Cat Eye'].map(s => (
                            <option key={s} value={s}>{s}</option>
                        ))}
                    </select>
                    <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                        <ChevronDown size={14} className="text-gray-400" />
                    </div>
                </div>
            </div>
        </div>

        {/* Product Grid */}
        <main>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {currentItems.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="text-center py-20 bg-white rounded-lg border border-dashed border-gray-300">
              <p className="text-gray-500 text-lg">No se encontraron productos con estos filtros.</p>
              <button 
                onClick={() => { setSelectedMaterial('All'); setSelectedShape('All'); }}
                className="mt-4 text-accent font-medium hover:underline"
              >
                Limpiar filtros
              </button>
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="mt-12 flex justify-center">
              <nav className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px" aria-label="Pagination">
                <button 
                    onClick={() => handlePageChange(currentPage - 1)}
                    disabled={currentPage === 1}
                    className={`relative inline-flex items-center px-2 py-2 rounded-l-md border border-gray-300 bg-white text-sm font-medium ${currentPage === 1 ? 'text-gray-300 cursor-not-allowed' : 'text-gray-500 hover:bg-gray-50'}`}
                >
                  <ChevronLeft size={20} /> <span className="sr-only">Anterior</span>
                </button>
                
                {Array.from({ length: totalPages }).map((_, idx) => {
                    const pageNum = idx + 1;
                    return (
                        <button
                            key={pageNum}
                            onClick={() => handlePageChange(pageNum)}
                            className={`relative inline-flex items-center px-4 py-2 border text-sm font-medium ${
                                currentPage === pageNum 
                                    ? 'z-10 bg-indigo-50 border-accent text-accent' 
                                    : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'
                            }`}
                        >
                            {pageNum}
                        </button>
                    );
                })}

                <button 
                    onClick={() => handlePageChange(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    className={`relative inline-flex items-center px-2 py-2 rounded-r-md border border-gray-300 bg-white text-sm font-medium ${currentPage === totalPages ? 'text-gray-300 cursor-not-allowed' : 'text-gray-500 hover:bg-gray-50'}`}
                >
                  <span className="sr-only">Siguiente</span> <ChevronRight size={20} />
                </button>
              </nav>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default Products;

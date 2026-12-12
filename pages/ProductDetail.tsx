
import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { products } from '../data/products';
import { useCart } from '../App';
import { ShoppingBag, Shield, Activity, ArrowLeft, Star } from 'lucide-react';
import { trackViewItem } from '../utils/analytics';

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { addToCart } = useCart();
  const [activeFrameColor, setActiveFrameColor] = useState(0);
  const [activeLensColor, setActiveLensColor] = useState(0);
  const [currentImage, setCurrentImage] = useState<string>('');

  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  const product = products.find(p => p.id === Number(id));

  useEffect(() => {
    if (product) {
      trackViewItem(product);
    }
  }, [product]);

  // Initialize image and handle variants
  useEffect(() => {
    if (product) {
        const frame = product.frameColors?.[activeFrameColor];
        const lens = product.lensColors?.[activeLensColor];
        
        if (product.variants && frame && lens) {
            const variant = product.variants.find(v => v.frame === frame && v.lens === lens);
            if (variant) {
                setCurrentImage(variant.image);
            } else {
                setCurrentImage(product.image);
            }
        } else {
            setCurrentImage(product.image);
        }
    }
  }, [product, activeFrameColor, activeLensColor]);

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Producto no encontrado</h2>
        <Link to="/products" className="text-accent hover:underline flex items-center gap-2">
          <ArrowLeft size={16} /> Volver a la colección
        </Link>
      </div>
    );
  }

  // Generate color previews (mock visuals)
  const getTailwindColor = (colorName: string) => {
    const map: Record<string, string> = {
      'Negro': 'bg-black', 'Negro Mate': 'bg-gray-900', 'Negro Total': 'bg-black',
      'Dorado': 'bg-yellow-400', 'Plateado': 'bg-gray-300', 'Plata': 'bg-gray-300',
      'Havana': 'bg-amber-800', 'Tortoise': 'bg-amber-900',
      'Rojo': 'bg-red-600', 'Azul': 'bg-blue-600', 'Azul Marino': 'bg-blue-900',
      'Titanio': 'bg-gray-400', 'Titanio Natural': 'bg-gray-400',
      'Gris': 'bg-gray-500', 'Verde': 'bg-green-700', 'Verde Clásico': 'bg-green-800',
      'Café': 'bg-amber-700', 'Café Degradado': 'bg-amber-600',
    };
    // Default fallback
    return map[colorName.split(' ')[0]] || 'bg-gray-400';
  };

  return (
    <div className="bg-white min-h-screen animate-fade-in">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-16">
        
        {/* Breadcrumb */}
        <nav className="flex items-center text-sm text-gray-500 mb-8">
          <Link to="/" className="hover:text-primary transition-colors">Home</Link>
          <span className="mx-2">/</span>
          <Link to="/products" className="hover:text-primary transition-colors">Colección</Link>
          <span className="mx-2">/</span>
          <span className="text-primary font-medium">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16">
          
          {/* Left: Image Gallery */}
          <div className="space-y-4">
            <div className="aspect-square bg-gray-100 rounded-xl overflow-hidden shadow-sm border border-gray-200 relative">
              <img 
                key={currentImage} // Key forces re-render for animation
                src={currentImage} 
                alt={product.name} 
                className={`w-full h-full object-cover object-center transition-transform duration-700 animate-fade-in ${product.imageScale ? '' : 'transform hover:scale-105'}`}
                style={product.imageScale ? { transform: `scale(${product.imageScale})` } : undefined}
              />
            </div>
            {/* Thumbnails (Mock) */}
            <div className="grid grid-cols-4 gap-4">
               {[1,2,3,4].map((i) => (
                   <div 
                      key={i} 
                      className={`aspect-square rounded-lg overflow-hidden border cursor-pointer ${i === 1 ? 'border-accent' : 'border-gray-200 hover:border-gray-400'}`}
                    >
                        <img
                          src={product.image}
                          className="w-full h-full object-cover"
                          alt="thumbnail"
                          style={product.imageScale ? { transform: `scale(${product.imageScale})` } : undefined}
                        />
                   </div>
               ))}
            </div>
          </div>

          {/* Right: Product Details */}
          <div className="flex flex-col">
            <div className="mb-2">
                <span className="inline-block px-3 py-1 text-xs font-bold tracking-wide uppercase bg-gray-100 text-gray-600 rounded-full mb-2">
                    {product.material}
                </span>
                <span className="ml-2 inline-block px-3 py-1 text-xs font-bold tracking-wide uppercase bg-orange-100 text-orange-700 rounded-full mb-2">
                    {product.shape}
                </span>
            </div>

            <h1 className="text-4xl font-heading font-bold text-primary mb-2">{product.name}</h1>
            
            <div className="flex items-center gap-4 mb-6">
                <p className="text-3xl font-medium text-primary">${product.price}</p>
                <div className="flex items-center gap-1 text-yellow-400 text-sm">
                    <Star size={16} fill="currentColor" />
                    <Star size={16} fill="currentColor" />
                    <Star size={16} fill="currentColor" />
                    <Star size={16} fill="currentColor" />
                    <Star size={16} fill="currentColor" className="text-gray-300" />
                    <span className="text-gray-500 ml-1">(24 reviews)</span>
                </div>
            </div>

            <p className="text-gray-600 leading-relaxed mb-8">
              {product.description || "Lentes de sol premium diseñados para ofrecer la mejor protección contra rayos UV sin sacrificar el estilo. Materiales duraderos y ajuste cómodo para uso diario."}
            </p>

            {/* Selectors */}
            <div className="space-y-6 border-t border-b border-gray-100 py-6 mb-8">
              
              {/* Frame Color */}
              <div>
                <h3 className="text-sm font-bold text-gray-900 mb-3">Color de Armazón: <span className="font-normal text-gray-500">{product.frameColors?.[activeFrameColor] || 'Estándar'}</span></h3>
                <div className="flex items-center gap-3">
                  {product.frameColors?.map((color, idx) => (
                    <button 
                        key={color} 
                        onClick={() => setActiveFrameColor(idx)}
                        className={`w-10 h-10 rounded-full border-2 focus:outline-none flex items-center justify-center ${activeFrameColor === idx ? 'border-accent ring-2 ring-accent/20' : 'border-transparent hover:border-gray-300'}`}
                        title={color}
                    >
                        <span className={`w-8 h-8 rounded-full border border-gray-200 shadow-sm ${getTailwindColor(color)}`}></span>
                    </button>
                  )) || <span className="text-sm text-gray-400">Único color disponible</span>}
                </div>
              </div>

              {/* Lens Color */}
              <div>
                <h3 className="text-sm font-bold text-gray-900 mb-3">Color de Micas: <span className="font-normal text-gray-500">{product.lensColors?.[activeLensColor] || 'Estándar'}</span></h3>
                <div className="flex items-center gap-3">
                  {product.lensColors?.map((color, idx) => (
                     <button 
                        key={color} 
                        onClick={() => setActiveLensColor(idx)}
                        className={`w-10 h-10 rounded-full border-2 focus:outline-none flex items-center justify-center ${activeLensColor === idx ? 'border-accent ring-2 ring-accent/20' : 'border-transparent hover:border-gray-300'}`}
                        title={color}
                    >
                        <span className={`w-8 h-8 rounded-full border border-gray-200 shadow-sm opacity-80 ${getTailwindColor(color)}`}></span>
                    </button>
                  )) || <span className="text-sm text-gray-400">Único color disponible</span>}
                </div>
              </div>

            </div>

            {/* Actions */}
            <div className="flex gap-4">
               <button 
                 onClick={() => addToCart(product)}
                 className="w-full bg-accent text-white py-4 rounded-lg font-bold hover:bg-orange-600 transition-all shadow-lg transform active:scale-95 flex items-center justify-center gap-2"
               >
                 <ShoppingBag size={20} /> Añadir al Carrito
               </button>
            </div>

            {/* Features */}
            <div className="mt-12 grid grid-cols-2 gap-4">
                <div className="flex items-start gap-3">
                    <Shield className="text-primary mt-1" size={20} />
                    <div>
                        <h4 className="font-bold text-sm">Protección UV400</h4>
                        <p className="text-xs text-gray-500">Bloquea 100% de rayos dañinos.</p>
                    </div>
                </div>
                <div className="flex items-start gap-3">
                    <Activity className="text-primary mt-1" size={20} />
                    <div>
                        <h4 className="font-bold text-sm">Alta Durabilidad</h4>
                        <p className="text-xs text-gray-500">Material resistente a impactos.</p>
                    </div>
                </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;


import React, { useState } from 'react';
import { Product } from '../types';
import { useCart } from '../App';
import { ShoppingCart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { trackSelectItem } from '../utils/analytics';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="group relative bg-white border border-gray-200 rounded-lg overflow-hidden flex flex-col h-full"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Link
        to={`/product/${product.id}`}
        onClick={() => trackSelectItem(product)}
        className="aspect-square bg-gray-100 overflow-hidden relative block cursor-pointer"
        onFocus={() => setIsHovered(true)}
        onBlur={() => setIsHovered(false)}
      >
        <img
          src={isHovered && product.hoverImage ? product.hoverImage : product.image}
          alt={product.name}
          className={`w-full h-full object-cover object-center transition-transform duration-500 ${product.imageScale ? '' : 'group-hover:scale-105'}`}
          style={product.imageScale ? { transform: `scale(${product.imageScale})` } : undefined}
        />
      </Link>
      
      <div className="p-4 flex flex-col flex-1">
        <p className="text-xs text-accent font-bold uppercase tracking-wide mb-1">{product.material}</p>
        <h3 className="text-sm font-heading font-bold text-gray-900 flex-1">
          <Link to={`/product/${product.id}`} onClick={() => trackSelectItem(product)}>
            <span aria-hidden="true" className="absolute inset-0" />
            {product.name}
          </Link>
        </h3>
        <p className="mt-1 text-xs text-gray-500">{product.category}</p>
        <div className="mt-4 flex items-center justify-between">
          <p className="text-lg font-medium text-primary">${product.price}</p>
          <button
            onClick={(e) => {
              e.preventDefault(); // Prevent navigating to detail
              e.stopPropagation();
              addToCart(product);
            }}
            className="relative z-10 bg-primary text-white px-3 py-1.5 rounded text-sm font-medium hover:bg-accent transition-colors flex items-center gap-2"
          >
            <ShoppingCart size={16} /> Añadir
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;

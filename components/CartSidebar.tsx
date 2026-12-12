
import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { X, Trash2, ArrowRight } from 'lucide-react';
import { useCart } from '../App';
import { trackViewCart } from '../utils/analytics';

const CartSidebar: React.FC = () => {
  const { isCartOpen, toggleCart, items, removeFromCart, total } = useCart();

  useEffect(() => {
    if (isCartOpen) {
      trackViewCart(items, total);
    }
  }, [isCartOpen, items, total]);

  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] overflow-hidden">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity" onClick={toggleCart}></div>
      
      <div className="absolute inset-y-0 right-0 max-w-full flex">
        <div className="w-screen max-w-md bg-white shadow-xl flex flex-col h-full transform transition-transform duration-300 ease-in-out">
          
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-6 bg-light border-b border-gray-200">
            <h2 className="text-lg font-heading font-bold text-primary">Tu Carrito</h2>
            <button onClick={toggleCart} className="text-gray-400 hover:text-gray-500">
              <span className="sr-only">Cerrar panel</span>
              <X className="h-6 w-6" />
            </button>
          </div>

          {/* Items */}
          <div className="flex-1 py-6 px-4 overflow-y-auto">
            {items.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-gray-500 space-y-4">
                <ShoppingIcon />
                <p>Tu carrito está vacío.</p>
                <Link 
                  to="/products" 
                  onClick={toggleCart} 
                  className="text-accent hover:underline font-medium"
                >
                  Ir a comprar
                </Link>
              </div>
            ) : (
              <ul className="space-y-6">
                {items.map((item) => (
                  <li key={item.id} className="flex py-2">
                    <div className="h-24 w-24 flex-shrink-0 overflow-hidden rounded-md border border-gray-200">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-full w-full object-cover object-center"
                      />
                    </div>
                    <div className="ml-4 flex flex-1 flex-col">
                      <div>
                        <div className="flex justify-between text-base font-medium text-gray-900">
                          <h3>{item.name}</h3>
                          <p className="ml-4 text-primary">${item.price}</p>
                        </div>
                        <p className="mt-1 text-sm text-gray-500">{item.material}</p>
                      </div>
                      <div className="flex flex-1 items-end justify-between text-sm">
                        <p className="text-gray-500">Cant: {item.quantity}</p>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.id)}
                          className="font-medium text-accent hover:text-orange-700 flex items-center gap-1"
                        >
                          <Trash2 size={16} /> Eliminar
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Footer / Checkout */}
          {items.length > 0 && (
            <div className="border-t border-gray-200 py-6 px-4 bg-light">
              <div className="flex justify-between text-base font-medium text-primary mb-4">
                <p>Subtotal</p>
                <p>${total.toFixed(2)}</p>
              </div>
              <p className="mt-0.5 text-sm text-gray-500 mb-6">
                Envío calculado al finalizar la compra.
              </p>
              <div className="mt-6">
                <a
                  href="#"
                  className="flex items-center justify-center rounded-md border border-transparent bg-primary px-6 py-3 text-base font-medium text-white shadow-sm hover:bg-blue-900 transition-colors"
                >
                  Finalizar Compra <ArrowRight className="ml-2 h-5 w-5" />
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// Simple Icon component for empty state
const ShoppingIcon = () => (
  <svg className="w-12 h-12 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
  </svg>
);

export default CartSidebar;

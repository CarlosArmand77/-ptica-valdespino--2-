import React, { useCallback, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { CalendarDays, ShoppingBag, Menu, X } from 'lucide-react';
import { useCart } from '../App';
import AppointmentModal from './AppointmentModal';
import { trackAppointmentStart } from '../utils/analytics';

const Navbar: React.FC = () => {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isAppointmentOpen, setIsAppointmentOpen] = useState(false);
  const { toggleCart, items } = useCart();
  const location = useLocation();

  const itemCount = items.reduce((acc, item) => acc + item.quantity, 0);

  const isActive = (path: string) => location.pathname === path ? 'text-accent font-medium' : 'text-white hover:text-accent transition-colors';
  const mobileLinkClass = "block px-3 py-2 rounded-md text-base font-medium text-white hover:bg-white/10 hover:text-accent";
  const closeAppointment = useCallback(() => setIsAppointmentOpen(false), []);
  const openAppointment = () => {
    trackAppointmentStart();
    setIsAppointmentOpen(true);
  };

  return (
    <nav className="bg-primary text-white sticky top-0 z-50 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center cursor-pointer">
            <Link to="/" className="font-heading font-bold text-2xl tracking-wide flex items-center gap-2">
              <span className="text-3xl">👓</span>
              <span>VALDESPINO</span>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <Link to="/" className={isActive('/')}>Home</Link>
              <Link to="/products" className={isActive('/products')}>Colección</Link>
              <button
                type="button"
                onClick={openAppointment}
                className="flex items-center gap-1 text-white transition-colors hover:text-accent"
              >
                <CalendarDays size={16} />
                Agendar cita
              </button>
              <Link to="/contact" className={isActive('/contact')}>Contacto</Link>
            </div>
          </div>

          {/* Cart & Mobile Toggle */}
          <div className="flex items-center gap-4">
            <button 
              onClick={toggleCart} 
              className="relative p-2 hover:bg-white/10 rounded-full transition-colors"
              aria-label="Carrito de compras"
            >
              <ShoppingBag className="w-6 h-6" />
              {itemCount > 0 && (
                <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1/4 -translate-y-1/4 bg-accent rounded-full">
                  {itemCount}
                </span>
              )}
            </button>
            
            <div className="-mr-2 flex md:hidden">
              <button
                onClick={() => setIsMobileOpen(!isMobileOpen)}
                className="bg-primary inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-700 focus:outline-none"
              >
                <span className="sr-only">Open main menu</span>
                {isMobileOpen ? <X className="block h-6 w-6" /> : <Menu className="block h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileOpen && (
        <div className="md:hidden bg-primary border-t border-gray-700">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <Link to="/" onClick={() => setIsMobileOpen(false)} className={mobileLinkClass}>Home</Link>
            <Link to="/products" onClick={() => setIsMobileOpen(false)} className={mobileLinkClass}>Colección</Link>
            <button
              type="button"
              onClick={() => {
                setIsMobileOpen(false);
                openAppointment();
              }}
              className={`${mobileLinkClass} w-full text-left`}
            >
              <span className="flex items-center gap-2"><CalendarDays size={16} /> Agendar cita</span>
            </button>
            <Link to="/contact" onClick={() => setIsMobileOpen(false)} className={mobileLinkClass}>Contacto</Link>
          </div>
        </div>
      )}
      {isAppointmentOpen && <AppointmentModal onClose={closeAppointment} />}
    </nav>
  );
};

export default Navbar;
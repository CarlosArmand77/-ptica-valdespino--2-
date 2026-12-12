import React from 'react';
import { Facebook, Instagram, Twitter, MapPin, Mail, Phone } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-primary text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          <div className="col-span-1 md:col-span-1">
            <h3 className="text-white text-lg font-bold font-heading mb-4">ÓPTICA VALDESPINO</h3>
            <p className="text-sm leading-relaxed mb-4">
              Estilo y protección para tus ojos. Envíos seguros y garantía de satisfacción.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-accent"><Facebook size={20} /></a>
              <a href="#" className="hover:text-accent"><Instagram size={20} /></a>
              <a href="#" className="hover:text-accent"><Twitter size={20} /></a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4">Tienda</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Hombre</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Mujer</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Niños</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Novedades</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4">Soporte</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Estado del pedido</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Envíos y Devoluciones</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Preguntas Frecuentes</a></li>
              <li><a href="/contact" className="hover:text-white transition-colors">Contacto</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4">Contacto</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-accent flex-shrink-0" />
                <span>Av Colonia del valle 321 local b Col. Del Valle, Alcaldia Benito Juarez</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-accent flex-shrink-0" />
                <span>5532858306</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-accent flex-shrink-0" />
                <span>contacto@valdespino.com</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-700 mt-12 pt-8 text-sm text-center">
          <p>&copy; {new Date().getFullYear()} Óptica Valdespino. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
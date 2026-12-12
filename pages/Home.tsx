
import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Truck, CreditCard, ArrowRight } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';

const Home: React.FC = () => {
  // Use first 4 products as bestsellers
  const bestSellers = products.slice(0, 4);

  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="relative bg-primary text-white overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1511499767150-a48a237f0083?q=80&w=1920&auto=format&fit=crop" 
            alt="Fondo lentes" 
            className="w-full h-full object-cover opacity-20"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32 flex flex-col items-center text-center">
          <h1 className="text-4xl md:text-6xl font-heading font-bold mb-6 tracking-tight">
            Estilo y Protección UV <br/> <span className="text-accent">Garantizada.</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-300 max-w-2xl mb-10">
            Compra online con Valdespino. La mejor selección de lentes de sol con tecnología de punta y diseño exclusivo.
          </p>
          <Link 
            to="/products" 
            className="bg-accent text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-orange-600 transition-all transform hover:scale-105 shadow-lg flex items-center gap-2"
          >
            Comprar Ahora <ArrowRight />
          </Link>
        </div>
      </section>

      {/* Value Propositions */}
      <section className="py-12 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="flex flex-col items-center p-6 bg-light rounded-xl">
              <div className="bg-white p-4 rounded-full shadow-sm mb-4 text-primary">
                <ShieldCheck size={32} />
              </div>
              <h3 className="text-lg font-bold mb-2">30 Días de Devolución</h3>
              <p className="text-gray-500 text-sm">Si no te quedan, cámbialos sin costo.</p>
            </div>
            <div className="flex flex-col items-center p-6 bg-light rounded-xl">
              <div className="bg-white p-4 rounded-full shadow-sm mb-4 text-primary">
                <Truck size={32} />
              </div>
              <h3 className="text-lg font-bold mb-2">Envío Gratis</h3>
              <p className="text-gray-500 text-sm">En compras superiores a $999 MXN.</p>
            </div>
            <div className="flex flex-col items-center p-6 bg-light rounded-xl">
              <div className="bg-white p-4 rounded-full shadow-sm mb-4 text-primary">
                <CreditCard size={32} />
              </div>
              <h3 className="text-lg font-bold mb-2">Pago Seguro</h3>
              <p className="text-gray-500 text-sm">Tarjetas, PayPal y Mercado Pago.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Bestsellers */}
      <section className="py-16 bg-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-heading font-bold text-primary mb-4">Los Más Vendidos</h2>
            <p className="text-gray-600">Descubre los modelos favoritos de la temporada.</p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {bestSellers.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;

import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { ProductCard } from './ProductCard';
import { products } from '../data/mockData';
import { Product } from '../types';

interface BestsellersProps {
  onViewDetails: (product: Product) => void;
}

export function Bestsellers({ onViewDetails }: BestsellersProps) {
  const { ref, isVisible } = useScrollAnimation(0.2);
  const bestsellers = products.filter((p) => p.bestseller).slice(0, 4);

  return (
    <section ref={ref} className="py-24 bg-black relative overflow-hidden">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#0AB6BC]/20 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`text-center mb-16 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0 blur-0' : 'opacity-0 translate-y-10 blur-sm'
          }`}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-[#F6F6F6] mb-4">
            Best <span className="bg-gradient-to-r from-[#0AB6BC] to-[#045C43] bg-clip-text text-transparent">Sellers</span>
          </h2>
          <p className="text-lg text-[#F6F6F6]/60 max-w-2xl mx-auto">
            Most popular products trusted by professionals
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {bestsellers.map((product, idx) => (
            <ProductCard
              key={product.id}
              product={product}
              onViewDetails={onViewDetails}
              delay={idx * 100}
              isVisible={isVisible}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

import { categories } from '../data/mockData';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { Drill, Wrench, Hammer, Zap, Droplet, Shield } from 'lucide-react';

const iconMap: Record<string, any> = {
  drill: Drill,
  wrench: Wrench,
  hammer: Hammer,
  zap: Zap,
  droplet: Droplet,
  shield: Shield,
};

interface CategoriesPageProps {
  onCategoryClick: (category: string) => void;
}

export function CategoriesPage({ onCategoryClick }: CategoriesPageProps) {
  const { ref, isVisible } = useScrollAnimation(0.1);

  return (
    <div className="min-h-screen bg-black pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          ref={ref}
          className={`text-center mb-16 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0 blur-0' : 'opacity-0 translate-y-10 blur-sm'
          }`}
        >
          <h1 className="text-5xl md:text-6xl font-bold text-[#F6F6F6] mb-6">
            Our <span className="bg-gradient-to-r from-[#0AB6BC] to-[#045C43] bg-clip-text text-transparent">Categories</span>
          </h1>
          <p className="text-xl text-[#F6F6F6]/70 max-w-3xl mx-auto leading-relaxed">
            Explore our comprehensive range of hardware categories
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((category, idx) => {
            const Icon = iconMap[category.icon];
            return (
              <button
                key={category.id}
                onClick={() => onCategoryClick(category.name)}
                className={`group relative overflow-hidden rounded-2xl transition-all duration-700 hover:scale-105 bg-[#021B23] border border-[#0AB6BC]/20 hover:border-[#0AB6BC] ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: `${idx * 100}ms` }}
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#021B23] via-[#021B23]/70 to-transparent"></div>
                </div>

                <div className="absolute inset-0 flex flex-col items-center justify-end p-8">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-r from-[#0AB6BC] to-[#045C43] flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-[#0AB6BC]/50">
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-[#F6F6F6] mb-2">
                    {category.name}
                  </h3>
                  <p className="text-[#F6F6F6]/60 text-sm">View Products</p>
                </div>

                <div className="absolute inset-0 bg-gradient-to-r from-[#0AB6BC]/0 via-[#0AB6BC]/0 to-[#0AB6BC]/0 group-hover:from-[#0AB6BC]/10 group-hover:via-[#045C43]/10 group-hover:to-[#0AB6BC]/10 transition-all duration-500 pointer-events-none"></div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

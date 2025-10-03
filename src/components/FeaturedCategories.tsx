import { Drill, Wrench, Hammer, Zap, Droplet, Shield } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { categories } from '../data/mockData';

const iconMap: Record<string, any> = {
  drill: Drill,
  wrench: Wrench,
  hammer: Hammer,
  zap: Zap,
  droplet: Droplet,
  shield: Shield,
};

interface FeaturedCategoriesProps {
  onCategoryClick: (category: string) => void;
}

export function FeaturedCategories({ onCategoryClick }: FeaturedCategoriesProps) {
  const { ref, isVisible } = useScrollAnimation(0.2);

  return (
    <section ref={ref} className="py-24 bg-gradient-to-b from-black to-[#021B23] relative overflow-hidden">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 left-1/3 w-96 h-96 bg-[#045C43]/20 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`text-center mb-16 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0 blur-0' : 'opacity-0 translate-y-10 blur-sm'
          }`}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-[#F6F6F6] mb-4">
            Shop by <span className="bg-gradient-to-r from-[#0AB6BC] to-[#045C43] bg-clip-text text-transparent">Category</span>
          </h2>
          <p className="text-lg text-[#F6F6F6]/60 max-w-2xl mx-auto">
            Explore our extensive range of hardware tools and equipment
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {categories.map((category, idx) => {
            const Icon = iconMap[category.icon];
            return (
              <button
                key={category.id}
                onClick={() => onCategoryClick(category.name)}
                className={`group relative overflow-hidden rounded-2xl transition-all duration-700 hover:scale-105 transform ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: `${idx * 100}ms` }}
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#021B23] via-[#021B23]/50 to-transparent"></div>
                </div>

                <div className="absolute inset-0 flex flex-col items-center justify-end p-4 pb-6">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-r from-[#0AB6BC] to-[#045C43] flex items-center justify-center mb-3 group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-[#0AB6BC]/50">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-[#F6F6F6] font-semibold text-sm text-center">
                    {category.name}
                  </h3>
                </div>

                <div className="absolute inset-0 border-2 border-transparent group-hover:border-[#0AB6BC] rounded-2xl transition-colors duration-300"></div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#0AB6BC]/0 to-transparent opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

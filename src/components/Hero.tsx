import { ArrowRight, Wrench } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

interface HeroProps {
  onShopNow: () => void;
  onViewCategories?: () => void;
}

export function Hero({ onShopNow, onViewCategories }: HeroProps) {
  const { ref, isVisible } = useScrollAnimation(0.2);

  return (
    <div ref={ref} className="relative min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-[#021B23] via-black to-[#021B23]">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#0AB6BC]/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#045C43]/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div
            className={`space-y-8 transition-all duration-1000 delay-300 ${
              isVisible
                ? 'opacity-100 translate-x-0 blur-0'
                : 'opacity-0 -translate-x-20 blur-sm'
            }`}
          >
            <div className="inline-flex items-center space-x-2 px-4 py-2 bg-[#0AB6BC]/10 border border-[#0AB6BC]/30 rounded-full">
              <Wrench className="w-4 h-4 text-[#0AB6BC]" />
              <span className="text-sm text-[#0AB6BC] font-medium">Professional Hardware Solutions</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold text-[#F6F6F6] leading-tight">
              Build Your
              <span className="block bg-gradient-to-r from-[#0AB6BC] via-[#045C43] to-[#0AB6BC] bg-clip-text text-transparent animate-gradient">
                Dream Projects
              </span>
            </h1>

            <p className="text-lg md:text-xl text-[#F6F6F6]/70 leading-relaxed max-w-xl">
              Premium quality tools and hardware for professionals and DIY enthusiasts.
              From power tools to fasteners, we've got everything you need.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={onShopNow}
                className="group px-8 py-4 bg-gradient-to-r from-[#0AB6BC] to-[#045C43] text-white rounded-lg font-semibold hover:shadow-2xl hover:shadow-[#0AB6BC]/30 transition-all duration-300 hover:scale-105 transform flex items-center justify-center space-x-2"
              >
                <span>Shop Now</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-200" />
              </button>

              <button onClick={onViewCategories} className="px-8 py-4 bg-transparent border-2 border-[#0AB6BC]/50 text-[#0AB6BC] rounded-lg font-semibold hover:bg-[#0AB6BC]/10 hover:border-[#0AB6BC] transition-all duration-300 hover:scale-105 transform">
                View Categories
              </button>
            </div>

            <div className="flex items-center space-x-8 pt-8">
              {[
                { label: '10K+', desc: 'Products' },
                { label: '50K+', desc: 'Happy Customers' },
                { label: '4.9/5', desc: 'Rating' },
              ].map((stat, idx) => (
                <div key={idx} className="text-center">
                  <div className="text-2xl md:text-3xl font-bold text-[#0AB6BC]">{stat.label}</div>
                  <div className="text-sm text-[#F6F6F6]/60">{stat.desc}</div>
                </div>
              ))}
            </div>
          </div>

          <div
            className={`relative transition-all duration-1000 delay-500 ${
              isVisible
                ? 'opacity-100 translate-x-0 blur-0'
                : 'opacity-0 translate-x-20 blur-sm'
            }`}
          >
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-[#0AB6BC]/30 to-[#045C43]/30 rounded-3xl blur-2xl"></div>
              <img
                src="https://images.pexels.com/photos/5691622/pexels-photo-5691622.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Professional Tools"
                className="relative rounded-3xl shadow-2xl shadow-[#0AB6BC]/20 border border-[#0AB6BC]/20"
              />

              <div className="absolute -bottom-6 -right-6 bg-gradient-to-r from-[#0AB6BC] to-[#045C43] p-6 rounded-2xl shadow-xl">
                <div className="text-white text-center">
                  <div className="text-3xl font-bold">25%</div>
                  <div className="text-sm">OFF Today</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-[#0AB6BC]/50 rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-3 bg-[#0AB6BC] rounded-full animate-pulse"></div>
        </div>
      </div>
    </div>
  );
}

import { useState, useMemo } from 'react';
import { Search, SlidersHorizontal } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { ProductCard } from '../components/ProductCard';
import { products, categories } from '../data/mockData';
import { Product } from '../types';

interface ProductsPageProps {
  searchQuery?: string;
  selectedCategory?: string;
  onViewDetails: (product: Product) => void;
}

export function ProductsPage({ searchQuery = '', selectedCategory = '', onViewDetails }: ProductsPageProps) {
  const { ref, isVisible } = useScrollAnimation(0.1);
  const [localSearch, setLocalSearch] = useState(searchQuery);
  const [category, setCategory] = useState(selectedCategory);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 200]);
  const [sortBy, setSortBy] = useState('featured');

  const filteredProducts = useMemo(() => {
    let filtered = [...products];

    if (localSearch) {
      const query = localSearch.toLowerCase();
      filtered = filtered.filter((p) => {
        const keywords = [p.name, p.description, p.category]
          .filter(Boolean)
          .join(' ')
          .toLowerCase();
        return keywords.includes(query);
      });
    }

    if (category && category !== 'All') {
      filtered = filtered.filter((p) => p.category === category);
    }

    filtered = filtered.filter(
      (p) => p.price >= priceRange[0] && p.price <= priceRange[1]
    );

    switch (sortBy) {
      case 'price-low':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case 'featured':
      default:
        filtered.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
    }

    return filtered;
  }, [localSearch, category, priceRange, sortBy]);

  return (
    <div className="min-h-screen bg-black pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          ref={ref}
          className={`mb-8 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0 blur-0' : 'opacity-0 translate-y-10 blur-sm'
          }`}
        >
          <h1 className="text-4xl md:text-5xl font-bold text-[#F6F6F6] mb-4">
            Our <span className="bg-gradient-to-r from-[#0AB6BC] to-[#045C43] bg-clip-text text-transparent">Products</span>
          </h1>
          <p className="text-lg text-[#F6F6F6]/60">
            Browse our complete range of professional hardware tools
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-1">
            <div className="bg-[#021B23] rounded-2xl p-6 border border-[#0AB6BC]/20 sticky top-24 space-y-6">
              <div className="flex items-center space-x-2 pb-4 border-b border-[#0AB6BC]/20">
                <SlidersHorizontal className="w-5 h-5 text-[#0AB6BC]" />
                <h2 className="text-lg font-semibold text-[#F6F6F6]">Filters</h2>
              </div>

              <div>
                <label className="block text-sm font-medium text-[#F6F6F6]/80 mb-3">
                  Search
                </label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-[#0AB6BC]/60" />
                  <input
                    type="text"
                    value={localSearch}
                    onChange={(e) => setLocalSearch(e.target.value)}
                    placeholder="Search products..."
                    className="w-full bg-black/50 border border-[#0AB6BC]/20 rounded-lg pl-10 pr-4 py-2 text-sm text-[#F6F6F6] placeholder-[#F6F6F6]/40 focus:outline-none focus:border-[#0AB6BC]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-[#F6F6F6]/80 mb-3">
                  Category
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full bg-black/50 border border-[#0AB6BC]/20 rounded-lg px-4 py-2 text-sm text-[#F6F6F6] focus:outline-none focus:border-[#0AB6BC]"
                >
                  <option value="">All Categories</option>
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.name}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-[#F6F6F6]/80 mb-3">
                  Price Range: ${priceRange[0]} - ${priceRange[1]}
                </label>
                <input
                  type="range"
                  min="0"
                  max="200"
                  value={priceRange[1]}
                  onChange={(e) => setPriceRange([0, parseInt(e.target.value)])}
                  className="w-full h-2 bg-[#0AB6BC]/20 rounded-lg appearance-none cursor-pointer accent-[#0AB6BC]"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#F6F6F6]/80 mb-3">
                  Sort By
                </label>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full bg-black/50 border border-[#0AB6BC]/20 rounded-lg px-4 py-2 text-sm text-[#F6F6F6] focus:outline-none focus:border-[#0AB6BC]"
                >
                  <option value="featured">Featured</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Highest Rated</option>
                </select>
              </div>

              <button
                onClick={() => {
                  setLocalSearch('');
                  setCategory('');
                  setPriceRange([0, 200]);
                  setSortBy('featured');
                }}
                className="w-full py-2 bg-[#0AB6BC]/20 text-[#0AB6BC] rounded-lg hover:bg-[#0AB6BC]/30 transition-colors duration-200"
              >
                Reset Filters
              </button>
            </div>
          </div>

          <div className="lg:col-span-3">
            <div className="mb-6 flex items-center justify-between">
              <p className="text-[#F6F6F6]/60">
                Showing {filteredProducts.length} products
              </p>
            </div>

            {filteredProducts.length === 0 ? (
              <div className="text-center py-20">
                <p className="text-[#F6F6F6]/60 text-lg">No products found</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredProducts.map((product, idx) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onViewDetails={onViewDetails}
                    delay={idx * 50}
                    isVisible={isVisible}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

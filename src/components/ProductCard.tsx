import { ShoppingCart, Star } from 'lucide-react';
import { Product } from '../types';
import { useCart } from '../contexts/CartContext';

interface ProductCardProps {
  product: Product;
  onViewDetails: (product: Product) => void;
  delay?: number;
  isVisible?: boolean;
}

export function ProductCard({ product, onViewDetails, delay = 0, isVisible = true }: ProductCardProps) {
  const { addToCart } = useCart();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(product);
  };

  return (
    <div
      className={`group relative bg-[#021B23] rounded-2xl overflow-hidden border border-[#0AB6BC]/20 hover:border-[#0AB6BC] transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:shadow-[#0AB6BC]/20 cursor-pointer ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
      style={{ transitionDelay: `${delay}ms` }}
      onClick={() => onViewDetails(product)}
    >
      {product.bestseller && (
        <div className="absolute top-4 left-4 z-10 px-3 py-1 bg-gradient-to-r from-[#0AB6BC] to-[#045C43] text-white text-xs font-bold rounded-full shadow-lg">
          BESTSELLER
        </div>
      )}

      <div className="relative h-64 overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#021B23] via-transparent to-transparent opacity-60"></div>

        <div className="absolute inset-0 bg-gradient-to-r from-[#0AB6BC]/0 via-[#0AB6BC]/0 to-[#0AB6BC]/0 group-hover:from-[#0AB6BC]/10 group-hover:via-[#045C43]/10 group-hover:to-[#0AB6BC]/10 transition-all duration-500"></div>
      </div>

      <div className="p-6 space-y-4">
        <div>
          <p className="text-xs text-[#0AB6BC] font-medium mb-2">{product.category}</p>
          <h3 className="text-lg font-semibold text-[#F6F6F6] group-hover:text-[#0AB6BC] transition-colors duration-300 line-clamp-2">
            {product.name}
          </h3>
        </div>

        <p className="text-sm text-[#F6F6F6]/60 line-clamp-2">
          {product.description}
        </p>

        <div className="flex items-center space-x-2">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-4 h-4 ${
                  i < Math.floor(product.rating)
                    ? 'text-[#0AB6BC] fill-current'
                    : 'text-[#F6F6F6]/20'
                }`}
              />
            ))}
          </div>
          <span className="text-sm text-[#F6F6F6]/60">({product.reviewCount})</span>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-[#0AB6BC]/20">
          <div>
            <span className="text-2xl font-bold text-[#0AB6BC]">
              ${product.price.toFixed(2)}
            </span>
            <p className="text-xs text-[#F6F6F6]/40">
              {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
            </p>
          </div>

          <button
            onClick={handleAddToCart}
            disabled={product.stock === 0}
            className="p-3 bg-gradient-to-r from-[#0AB6BC] to-[#045C43] text-white rounded-lg hover:shadow-lg hover:shadow-[#0AB6BC]/30 transition-all duration-300 hover:scale-110 transform disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
          >
            <ShoppingCart className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="absolute inset-0 border-2 border-transparent group-hover:border-[#0AB6BC]/30 rounded-2xl pointer-events-none transition-colors duration-300"></div>
    </div>
  );
}

import { useState } from 'react';
import { Star, ShoppingCart, Minus, Plus, ArrowLeft, Truck, Shield, RefreshCw } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { Product } from '../types';
import { useCart } from '../contexts/CartContext';

interface ProductDetailPageProps {
  product: Product;
  onBack: () => void;
  onBuyNow?: () => void;
}

export function ProductDetailPage({ product, onBack, onBuyNow }: ProductDetailPageProps) {
  const { ref, isVisible } = useScrollAnimation(0.1);
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(product.image);

  const images = product.images || [product.image];

  const handleAddToCart = () => {
    addToCart(product, quantity);
  };

  const handleBuyNow = () => {
    if (onBuyNow) {
      onBuyNow();
    }
  };

  return (
    <div className="min-h-screen bg-black pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <button
          onClick={onBack}
          className="flex items-center space-x-2 text-[#0AB6BC] hover:text-[#045C43] transition-colors duration-200 mb-8"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back to Products</span>
        </button>

        <div
          ref={ref}
          className={`grid grid-cols-1 lg:grid-cols-2 gap-12 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0 blur-0' : 'opacity-0 translate-y-10 blur-sm'
          }`}
        >
          <div className="space-y-4">
            <div className={`relative rounded-2xl overflow-hidden border border-[#0AB6BC]/20 bg-[#021B23] ${
              product.name === 'Brushless Hammer Drill Kit' || product.name === 'Impact Driver Set' || product.name === 'Adjustable Wrench Set' || product.name === 'Circular Saw' || product.name === 'Hex Bolt Assortment' || product.name === 'PVC Pipe Cutter' || product.name === 'Angle Grinder' || product.name === 'Measuring Tape Set' || product.name === 'Cordless Jigsaw' || product.name === 'Professional Pliers Set' || product.name === 'Chisel Set' || product.name === 'Stainless Wood Screws Assortment' || product.name === 'Assorted Washers Kit' || product.name === 'Cable Ties Bulk Pack' || product.name === 'Pipe Wrench 18"' || product.name === 'PTFE Thread Seal Tape (10 pack)' || product.name === 'Hard Hat with Face Shield' || product.name === 'Cut Resistant Gloves (6 pairs)' ? 'my-6 mx-4 md:mx-6' : ''
            }`}>
              <img
                src={selectedImage}
                alt={product.name}
                className={`w-full h-[500px] object-cover transition-transform duration-500 ${
                  product.name === 'Brushless Hammer Drill Kit' || product.name === 'Impact Driver Set' || product.name === 'Adjustable Wrench Set' || product.name === 'Circular Saw' || product.name === 'Hex Bolt Assortment' || product.name === 'PVC Pipe Cutter' || product.name === 'Angle Grinder' || product.name === 'Measuring Tape Set' || product.name === 'Cordless Jigsaw' || product.name === 'Professional Pliers Set' || product.name === 'Chisel Set' || product.name === 'Stainless Wood Screws Assortment' || product.name === 'Assorted Washers Kit' || product.name === 'Cable Ties Bulk Pack' || product.name === 'Pipe Wrench 18"' || product.name === 'PTFE Thread Seal Tape (10 pack)' || product.name === 'Hard Hat with Face Shield' || product.name === 'Cut Resistant Gloves (6 pairs)' ? 'md:object-contain p-6' : ''
                }`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#021B23]/50 to-transparent pointer-events-none"></div>
            </div>

            {images.length > 1 && (
              <div className="grid grid-cols-4 gap-4">
                {images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImage(img)}
                    className={`rounded-lg overflow-hidden border-2 transition-all duration-300 hover:scale-105 ${
                      selectedImage === img
                        ? 'border-[#0AB6BC] shadow-lg shadow-[#0AB6BC]/30'
                        : 'border-[#0AB6BC]/20'
                    }`}
                  >
                    <img src={img} alt={`${product.name} ${idx + 1}`} className="w-full h-24 object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="space-y-6">
            <div>
              <p className="text-[#0AB6BC] font-medium mb-2">{product.category}</p>
              <h1 className="text-4xl font-bold text-[#F6F6F6] mb-4">{product.name}</h1>

              <div className="flex items-center space-x-4 mb-4">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 ${
                        i < Math.floor(product.rating)
                          ? 'text-[#0AB6BC] fill-current'
                          : 'text-[#F6F6F6]/20'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-[#F6F6F6]/60">
                  {product.rating} ({product.reviewCount} reviews)
                </span>
              </div>

              <div className="flex items-baseline space-x-4 mb-6">
                <span className="text-5xl font-bold bg-gradient-to-r from-[#0AB6BC] to-[#045C43] bg-clip-text text-transparent">
                  ${product.price.toFixed(2)}
                </span>
                {product.stock > 0 ? (
                  <span className="text-sm text-green-400">In Stock ({product.stock} available)</span>
                ) : (
                  <span className="text-sm text-red-400">Out of Stock</span>
                )}
              </div>
            </div>

            <div className="border-t border-[#0AB6BC]/20 pt-6">
              <h3 className="text-lg font-semibold text-[#F6F6F6] mb-3">Description</h3>
              <p className="text-[#F6F6F6]/70 leading-relaxed">{product.description}</p>
            </div>

            <div className="border-t border-[#0AB6BC]/20 pt-6 space-y-4">
              <div className="flex items-center space-x-4">
                <label className="text-[#F6F6F6] font-medium">Quantity:</label>
                <div className="flex items-center space-x-3">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-10 h-10 rounded-lg bg-[#0AB6BC]/20 hover:bg-[#0AB6BC]/30 text-[#0AB6BC] flex items-center justify-center transition-colors duration-200"
                  >
                    <Minus className="w-5 h-5" />
                  </button>
                  <span className="w-16 text-center text-xl font-semibold text-[#F6F6F6]">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                    disabled={quantity >= product.stock}
                    className="w-10 h-10 rounded-lg bg-[#0AB6BC]/20 hover:bg-[#0AB6BC]/30 text-[#0AB6BC] flex items-center justify-center transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Plus className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <button
                onClick={handleBuyNow}
                disabled={product.stock === 0}
                className="w-full py-4 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-lg font-semibold hover:shadow-xl hover:shadow-orange-500/30 transition-all duration-300 hover:scale-105 transform flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 mb-4"
              >
                <span>Buy Now</span>
              </button>

              <button
                onClick={handleAddToCart}
                disabled={product.stock === 0}
                className="w-full py-4 bg-gradient-to-r from-[#0AB6BC] to-[#045C43] text-white rounded-lg font-semibold hover:shadow-xl hover:shadow-[#0AB6BC]/30 transition-all duration-300 hover:scale-105 transform flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
              >
                <ShoppingCart className="w-5 h-5" />
                <span>Add to Cart</span>
              </button>
            </div>

            <div className="grid grid-cols-3 gap-4 border-t border-[#0AB6BC]/20 pt-6">
              <div className="text-center p-4 bg-[#021B23] rounded-lg border border-[#0AB6BC]/20">
                <Truck className="w-8 h-8 text-[#0AB6BC] mx-auto mb-2" />
                <p className="text-xs text-[#F6F6F6]/80 font-medium">Free Shipping</p>
                <p className="text-xs text-[#F6F6F6]/50">On orders over $50</p>
              </div>
              <div className="text-center p-4 bg-[#021B23] rounded-lg border border-[#0AB6BC]/20">
                <Shield className="w-8 h-8 text-[#0AB6BC] mx-auto mb-2" />
                <p className="text-xs text-[#F6F6F6]/80 font-medium">Warranty</p>
                <p className="text-xs text-[#F6F6F6]/50">1 Year Coverage</p>
              </div>
              <div className="text-center p-4 bg-[#021B23] rounded-lg border border-[#0AB6BC]/20">
                <RefreshCw className="w-8 h-8 text-[#0AB6BC] mx-auto mb-2" />
                <p className="text-xs text-[#F6F6F6]/80 font-medium">Easy Returns</p>
                <p className="text-xs text-[#F6F6F6]/50">30 Day Policy</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

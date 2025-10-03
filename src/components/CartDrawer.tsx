import { X, Plus, Minus, Trash2, ShoppingBag } from 'lucide-react';
import { useCart } from '../contexts/CartContext';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onCheckout: () => void;
}

export function CartDrawer({ isOpen, onClose, onCheckout }: CartDrawerProps) {
  const { items, updateQuantity, removeFromCart, total } = useCart();

  if (!isOpen) return null;

  return (
    <>
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 transition-opacity duration-300"
        onClick={onClose}
      ></div>

      <div
        className={`fixed right-0 top-0 h-full w-full md:w-96 bg-[#021B23] border-l border-[#0AB6BC]/20 z-50 shadow-2xl shadow-[#0AB6BC]/10 transition-transform duration-500 ease-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        style={{
          animation: isOpen ? 'slideInRight 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)' : 'none',
        }}
      >
        <div className="flex flex-col h-full">
          <div className="flex items-center justify-between p-6 border-b border-[#0AB6BC]/20">
            <div className="flex items-center space-x-3">
              <ShoppingBag className="w-6 h-6 text-[#0AB6BC]" />
              <h2 className="text-xl font-bold text-[#F6F6F6]">Shopping Cart</h2>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-[#0AB6BC]/10 rounded-lg transition-colors duration-200"
            >
              <X className="w-6 h-6 text-[#F6F6F6]" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {items.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full space-y-4">
                <ShoppingBag className="w-16 h-16 text-[#0AB6BC]/30" />
                <p className="text-[#F6F6F6]/60">Your cart is empty</p>
              </div>
            ) : (
              items.map((item) => (
                <div
                  key={item.product.id}
                  className="bg-black/50 rounded-xl p-4 border border-[#0AB6BC]/20 hover:border-[#0AB6BC]/40 transition-colors duration-300"
                >
                  <div className="flex space-x-4">
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="w-20 h-20 object-cover rounded-lg"
                    />
                    <div className="flex-1 space-y-2">
                      <h3 className="text-[#F6F6F6] font-medium text-sm line-clamp-2">
                        {item.product.name}
                      </h3>
                      <p className="text-[#0AB6BC] font-bold">
                        ${item.product.price.toFixed(2)}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between mt-4">
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                        className="w-8 h-8 rounded-lg bg-[#0AB6BC]/20 hover:bg-[#0AB6BC]/30 text-[#0AB6BC] flex items-center justify-center transition-colors duration-200"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="w-12 text-center text-[#F6F6F6] font-medium">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                        disabled={item.quantity >= item.product.stock}
                        className="w-8 h-8 rounded-lg bg-[#0AB6BC]/20 hover:bg-[#0AB6BC]/30 text-[#0AB6BC] flex items-center justify-center transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>

                    <button
                      onClick={() => removeFromCart(item.product.id)}
                      className="p-2 hover:bg-red-500/20 text-red-400 rounded-lg transition-colors duration-200"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          {items.length > 0 && (
            <div className="p-6 border-t border-[#0AB6BC]/20 space-y-4">
              <div className="flex items-center justify-between text-lg">
                <span className="text-[#F6F6F6]/80">Subtotal</span>
                <span className="text-[#F6F6F6] font-bold">${total.toFixed(2)}</span>
              </div>

              <div className="flex items-center justify-between text-sm">
                <span className="text-[#F6F6F6]/60">Shipping</span>
                <span className="text-[#0AB6BC]">Calculated at checkout</span>
              </div>

              <div className="flex items-center justify-between text-xl font-bold pt-4 border-t border-[#0AB6BC]/20">
                <span className="text-[#F6F6F6]">Total</span>
                <span className="bg-gradient-to-r from-[#0AB6BC] to-[#045C43] bg-clip-text text-transparent">
                  ${total.toFixed(2)}
                </span>
              </div>

              <button
                onClick={onCheckout}
                className="w-full py-4 bg-gradient-to-r from-[#0AB6BC] to-[#045C43] text-white rounded-lg font-semibold hover:shadow-xl hover:shadow-[#0AB6BC]/30 transition-all duration-300 hover:scale-105 transform"
              >
                Proceed to Checkout
              </button>
            </div>
          )}
        </div>
      </div>

      <style>{`
        @keyframes slideInRight {
          from {
            transform: translateX(100%);
          }
          to {
            transform: translateX(0);
          }
        }
      `}</style>
    </>
  );
}

import { useState } from 'react';
import { CreditCard, MapPin, User, Mail, Phone, ArrowLeft, Smartphone, Building2, Banknote } from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import { useAuth } from '../contexts/AuthContext';

interface CheckoutPageProps {
  onBack: () => void;
  onComplete: (orderData?: any) => void;
}

export function CheckoutPage({ onBack, onComplete }: CheckoutPageProps) {
  const { items, total, clearCart } = useCart();
  const { user } = useAuth();
  const [step, setStep] = useState(1);

  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    country: '',
    paymentMethod: 'card',
    cardNumber: '',
    cardName: '',
    expiryDate: '',
    cvv: '',
    upiId: '',
    bankName: '',
    accountNumber: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePaymentMethodChange = (method: string) => {
    setFormData({ ...formData, paymentMethod: method });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 3) {
      setStep(step + 1);
    } else {
      const orderData = {
        orderId: `ORD-${Date.now()}`,
        items: items,
        total: finalTotal,
        paymentMethod: formData.paymentMethod,
        shippingAddress: {
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          address: formData.address,
          city: formData.city,
          state: formData.state,
          zipCode: formData.zipCode,
          country: formData.country,
        },
        orderDate: new Date().toISOString(),
        status: 'confirmed',
      };
      clearCart();
      onComplete(orderData);
    }
  };

  const shipping = total > 50 ? 0 : 9.99;
  const tax = total * 0.08;
  const finalTotal = total + shipping + tax;

  return (
    <div className="min-h-screen bg-black pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <button
          onClick={onBack}
          className="flex items-center space-x-2 text-[#0AB6BC] hover:text-[#045C43] transition-colors duration-200 mb-8"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back to Cart</span>
        </button>

        <h1 className="text-4xl font-bold text-[#F6F6F6] mb-8">
          <span className="bg-gradient-to-r from-[#0AB6BC] to-[#045C43] bg-clip-text text-transparent">
            Checkout
          </span>
        </h1>

        <div className="flex items-center justify-center mb-12">
          {[1, 2, 3].map((s) => (
            <div key={s} className="flex items-center">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all duration-300 ${
                  s <= step
                    ? 'bg-gradient-to-r from-[#0AB6BC] to-[#045C43] text-white'
                    : 'bg-[#021B23] text-[#F6F6F6]/40 border border-[#0AB6BC]/20'
                }`}
              >
                {s}
              </div>
              {s < 3 && (
                <div
                  className={`w-24 h-1 mx-2 transition-all duration-300 ${
                    s < step ? 'bg-gradient-to-r from-[#0AB6BC] to-[#045C43]' : 'bg-[#0AB6BC]/20'
                  }`}
                ></div>
              )}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="space-y-6">
              {step === 1 && (
                <div className="bg-[#021B23] rounded-2xl p-6 border border-[#0AB6BC]/20 space-y-6 animate-fadeIn">
                  <h2 className="text-2xl font-bold text-[#F6F6F6] flex items-center space-x-2">
                    <User className="w-6 h-6 text-[#0AB6BC]" />
                    <span>Contact Information</span>
                  </h2>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-[#F6F6F6]/80 mb-2">
                        Full Name
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full bg-black/50 border border-[#0AB6BC]/20 rounded-lg px-4 py-3 text-[#F6F6F6] focus:outline-none focus:border-[#0AB6BC]"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#F6F6F6]/80 mb-2">
                        Email
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full bg-black/50 border border-[#0AB6BC]/20 rounded-lg px-4 py-3 text-[#F6F6F6] focus:outline-none focus:border-[#0AB6BC]"
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-sm font-medium text-[#F6F6F6]/80 mb-2">
                        Phone
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        className="w-full bg-black/50 border border-[#0AB6BC]/20 rounded-lg px-4 py-3 text-[#F6F6F6] focus:outline-none focus:border-[#0AB6BC]"
                      />
                    </div>
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="bg-[#021B23] rounded-2xl p-6 border border-[#0AB6BC]/20 space-y-6 animate-fadeIn">
                  <h2 className="text-2xl font-bold text-[#F6F6F6] flex items-center space-x-2">
                    <MapPin className="w-6 h-6 text-[#0AB6BC]" />
                    <span>Shipping Address</span>
                  </h2>

                  <div className="grid grid-cols-1 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-[#F6F6F6]/80 mb-2">
                        Street Address
                      </label>
                      <input
                        type="text"
                        name="address"
                        value={formData.address}
                        onChange={handleChange}
                        required
                        className="w-full bg-black/50 border border-[#0AB6BC]/20 rounded-lg px-4 py-3 text-[#F6F6F6] focus:outline-none focus:border-[#0AB6BC]"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-[#F6F6F6]/80 mb-2">
                          City
                        </label>
                        <input
                          type="text"
                          name="city"
                          value={formData.city}
                          onChange={handleChange}
                          required
                          className="w-full bg-black/50 border border-[#0AB6BC]/20 rounded-lg px-4 py-3 text-[#F6F6F6] focus:outline-none focus:border-[#0AB6BC]"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-[#F6F6F6]/80 mb-2">
                          State
                        </label>
                        <input
                          type="text"
                          name="state"
                          value={formData.state}
                          onChange={handleChange}
                          required
                          className="w-full bg-black/50 border border-[#0AB6BC]/20 rounded-lg px-4 py-3 text-[#F6F6F6] focus:outline-none focus:border-[#0AB6BC]"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-[#F6F6F6]/80 mb-2">
                          ZIP Code
                        </label>
                        <input
                          type="text"
                          name="zipCode"
                          value={formData.zipCode}
                          onChange={handleChange}
                          required
                          className="w-full bg-black/50 border border-[#0AB6BC]/20 rounded-lg px-4 py-3 text-[#F6F6F6] focus:outline-none focus:border-[#0AB6BC]"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-[#F6F6F6]/80 mb-2">
                          Country
                        </label>
                        <input
                          type="text"
                          name="country"
                          value={formData.country}
                          onChange={handleChange}
                          required
                          className="w-full bg-black/50 border border-[#0AB6BC]/20 rounded-lg px-4 py-3 text-[#F6F6F6] focus:outline-none focus:border-[#0AB6BC]"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="bg-[#021B23] rounded-2xl p-6 border border-[#0AB6BC]/20 space-y-6 animate-fadeIn">
                  <h2 className="text-2xl font-bold text-[#F6F6F6] flex items-center space-x-2">
                    <CreditCard className="w-6 h-6 text-[#0AB6BC]" />
                    <span>Payment Information</span>
                  </h2>

                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-[#F6F6F6]">Choose Payment Method</h3>
                    
                    <div className="space-y-3">
                      <label className="flex items-center space-x-3 p-4 bg-black/30 rounded-lg border border-[#0AB6BC]/20 hover:border-[#0AB6BC]/40 cursor-pointer transition-all duration-200">
                        <input
                          type="radio"
                          name="paymentMethod"
                          value="card"
                          checked={formData.paymentMethod === 'card'}
                          onChange={() => handlePaymentMethodChange('card')}
                          className="w-4 h-4 text-[#0AB6BC] bg-transparent border-[#0AB6BC] focus:ring-[#0AB6BC]"
                        />
                        <CreditCard className="w-5 h-5 text-[#0AB6BC]" />
                        <span className="text-[#F6F6F6] font-medium">Credit/Debit Card</span>
                      </label>

                      <label className="flex items-center space-x-3 p-4 bg-black/30 rounded-lg border border-[#0AB6BC]/20 hover:border-[#0AB6BC]/40 cursor-pointer transition-all duration-200">
                        <input
                          type="radio"
                          name="paymentMethod"
                          value="upi"
                          checked={formData.paymentMethod === 'upi'}
                          onChange={() => handlePaymentMethodChange('upi')}
                          className="w-4 h-4 text-[#0AB6BC] bg-transparent border-[#0AB6BC] focus:ring-[#0AB6BC]"
                        />
                        <Smartphone className="w-5 h-5 text-[#0AB6BC]" />
                        <span className="text-[#F6F6F6] font-medium">UPI Payment</span>
                      </label>

                      <label className="flex items-center space-x-3 p-4 bg-black/30 rounded-lg border border-[#0AB6BC]/20 hover:border-[#0AB6BC]/40 cursor-pointer transition-all duration-200">
                        <input
                          type="radio"
                          name="paymentMethod"
                          value="netbanking"
                          checked={formData.paymentMethod === 'netbanking'}
                          onChange={() => handlePaymentMethodChange('netbanking')}
                          className="w-4 h-4 text-[#0AB6BC] bg-transparent border-[#0AB6BC] focus:ring-[#0AB6BC]"
                        />
                        <Building2 className="w-5 h-5 text-[#0AB6BC]" />
                        <span className="text-[#F6F6F6] font-medium">Net Banking</span>
                      </label>

                      <label className="flex items-center space-x-3 p-4 bg-black/30 rounded-lg border border-[#0AB6BC]/20 hover:border-[#0AB6BC]/40 cursor-pointer transition-all duration-200">
                        <input
                          type="radio"
                          name="paymentMethod"
                          value="cod"
                          checked={formData.paymentMethod === 'cod'}
                          onChange={() => handlePaymentMethodChange('cod')}
                          className="w-4 h-4 text-[#0AB6BC] bg-transparent border-[#0AB6BC] focus:ring-[#0AB6BC]"
                        />
                        <Banknote className="w-5 h-5 text-[#0AB6BC]" />
                        <span className="text-[#F6F6F6] font-medium">Cash on Delivery</span>
                      </label>
                    </div>
                  </div>

                  {formData.paymentMethod === 'card' && (
                    <div className="grid grid-cols-1 gap-4 pt-4 border-t border-[#0AB6BC]/20">
                      <div>
                        <label className="block text-sm font-medium text-[#F6F6F6]/80 mb-2">
                          Card Number
                        </label>
                        <input
                          type="text"
                          name="cardNumber"
                          value={formData.cardNumber}
                          onChange={handleChange}
                          required
                          placeholder="1234 5678 9012 3456"
                          maxLength={19}
                          className="w-full bg-black/50 border border-[#0AB6BC]/20 rounded-lg px-4 py-3 text-[#F6F6F6] focus:outline-none focus:border-[#0AB6BC]"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-[#F6F6F6]/80 mb-2">
                          Cardholder Name
                        </label>
                        <input
                          type="text"
                          name="cardName"
                          value={formData.cardName}
                          onChange={handleChange}
                          required
                          className="w-full bg-black/50 border border-[#0AB6BC]/20 rounded-lg px-4 py-3 text-[#F6F6F6] focus:outline-none focus:border-[#0AB6BC]"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-[#F6F6F6]/80 mb-2">
                            Expiry Date
                          </label>
                          <input
                            type="text"
                            name="expiryDate"
                            value={formData.expiryDate}
                            onChange={handleChange}
                            required
                            placeholder="MM/YY"
                            maxLength={5}
                            className="w-full bg-black/50 border border-[#0AB6BC]/20 rounded-lg px-4 py-3 text-[#F6F6F6] focus:outline-none focus:border-[#0AB6BC]"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-[#F6F6F6]/80 mb-2">
                            CVV
                          </label>
                          <input
                            type="text"
                            name="cvv"
                            value={formData.cvv}
                            onChange={handleChange}
                            required
                            placeholder="123"
                            maxLength={3}
                            className="w-full bg-black/50 border border-[#0AB6BC]/20 rounded-lg px-4 py-3 text-[#F6F6F6] focus:outline-none focus:border-[#0AB6BC]"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {formData.paymentMethod === 'upi' && (
                    <div className="pt-4 border-t border-[#0AB6BC]/20">
                      <div>
                        <label className="block text-sm font-medium text-[#F6F6F6]/80 mb-2">
                          UPI ID
                        </label>
                        <input
                          type="text"
                          name="upiId"
                          value={formData.upiId}
                          onChange={handleChange}
                          required
                          placeholder="yourname@paytm"
                          className="w-full bg-black/50 border border-[#0AB6BC]/20 rounded-lg px-4 py-3 text-[#F6F6F6] focus:outline-none focus:border-[#0AB6BC]"
                        />
                      </div>
                    </div>
                  )}

                  {formData.paymentMethod === 'netbanking' && (
                    <div className="grid grid-cols-1 gap-4 pt-4 border-t border-[#0AB6BC]/20">
                      <div>
                        <label className="block text-sm font-medium text-[#F6F6F6]/80 mb-2">
                          Bank Name
                        </label>
                        <input
                          type="text"
                          name="bankName"
                          value={formData.bankName}
                          onChange={handleChange}
                          required
                          placeholder="State Bank of India"
                          className="w-full bg-black/50 border border-[#0AB6BC]/20 rounded-lg px-4 py-3 text-[#F6F6F6] focus:outline-none focus:border-[#0AB6BC]"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-[#F6F6F6]/80 mb-2">
                          Account Number
                        </label>
                        <input
                          type="text"
                          name="accountNumber"
                          value={formData.accountNumber}
                          onChange={handleChange}
                          required
                          placeholder="1234567890"
                          className="w-full bg-black/50 border border-[#0AB6BC]/20 rounded-lg px-4 py-3 text-[#F6F6F6] focus:outline-none focus:border-[#0AB6BC]"
                        />
                      </div>
                    </div>
                  )}

                  {formData.paymentMethod === 'cod' && (
                    <div className="pt-4 border-t border-[#0AB6BC]/20">
                      <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-4">
                        <p className="text-green-400 font-medium">Cash on Delivery Selected</p>
                        <p className="text-green-400/70 text-sm mt-1">
                          You will pay the amount when your order is delivered.
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              )}

              <div className="flex space-x-4">
                {step > 1 && (
                  <button
                    type="button"
                    onClick={() => setStep(step - 1)}
                    className="flex-1 py-3 bg-transparent border border-[#0AB6BC]/50 text-[#0AB6BC] rounded-lg font-semibold hover:bg-[#0AB6BC]/10 transition-all duration-300"
                  >
                    Previous
                  </button>
                )}
                <button
                  type="submit"
                  className="flex-1 py-3 bg-gradient-to-r from-[#0AB6BC] to-[#045C43] text-white rounded-lg font-semibold hover:shadow-xl hover:shadow-[#0AB6BC]/30 transition-all duration-300 hover:scale-105 transform"
                >
                  {step === 3 ? 'Complete Order' : 'Continue'}
                </button>
              </div>
            </form>
          </div>

          <div className="lg:col-span-1">
            <div className="bg-[#021B23] rounded-2xl p-6 border border-[#0AB6BC]/20 sticky top-24 space-y-6">
              <h3 className="text-xl font-bold text-[#F6F6F6]">Order Summary</h3>

              <div className="space-y-4 max-h-64 overflow-y-auto">
                {items.map((item) => (
                  <div key={item.product.id} className="flex space-x-3">
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="w-16 h-16 rounded-lg object-cover"
                    />
                    <div className="flex-1">
                      <h4 className="text-sm text-[#F6F6F6] font-medium line-clamp-1">
                        {item.product.name}
                      </h4>
                      <p className="text-xs text-[#F6F6F6]/60">Qty: {item.quantity}</p>
                      <p className="text-sm text-[#0AB6BC] font-bold">
                        ${(item.product.price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-t border-[#0AB6BC]/20 pt-4 space-y-2">
                <div className="flex justify-between text-[#F6F6F6]/60">
                  <span>Subtotal</span>
                  <span>${total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-[#F6F6F6]/60">
                  <span>Shipping</span>
                  <span>{shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}</span>
                </div>
                <div className="flex justify-between text-[#F6F6F6]/60">
                  <span>Tax</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-xl font-bold text-[#F6F6F6] pt-2 border-t border-[#0AB6BC]/20">
                  <span>Total</span>
                  <span className="bg-gradient-to-r from-[#0AB6BC] to-[#045C43] bg-clip-text text-transparent">
                    ${finalTotal.toFixed(2)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

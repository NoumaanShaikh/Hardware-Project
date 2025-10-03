import { CheckCircle, Package, MapPin, CreditCard, ArrowLeft, Home } from 'lucide-react';

interface OrderConfirmationPageProps {
  orderData: {
    orderId: string;
    items: Array<{
      product: {
        id: string;
        name: string;
        price: number;
        image: string;
      };
      quantity: number;
    }>;
    total: number;
    paymentMethod: string;
    shippingAddress: {
      name: string;
      email: string;
      phone: string;
      address: string;
      city: string;
      state: string;
      zipCode: string;
      country: string;
    };
    orderDate: string;
    status: string;
  };
  onBack: () => void;
  onGoHome: () => void;
}

export function OrderConfirmationPage({ orderData, onBack, onGoHome }: OrderConfirmationPageProps) {
  const formatPaymentMethod = (method: string) => {
    switch (method) {
      case 'card':
        return 'Credit/Debit Card';
      case 'upi':
        return 'UPI Payment';
      case 'netbanking':
        return 'Net Banking';
      case 'cod':
        return 'Cash on Delivery';
      default:
        return method;
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="min-h-screen bg-black pt-24 pb-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-green-500/20 rounded-full mb-6">
            <CheckCircle className="w-10 h-10 text-green-400" />
          </div>
          <h1 className="text-4xl font-bold text-[#F6F6F6] mb-4">
            <span className="bg-gradient-to-r from-green-400 to-[#0AB6BC] bg-clip-text text-transparent">
              Order Confirmed!
            </span>
          </h1>
          <p className="text-lg text-[#F6F6F6]/70">
            Thank you for your purchase. Your order has been successfully placed.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Order Details */}
          <div className="bg-[#021B23] rounded-2xl p-6 border border-[#0AB6BC]/20">
            <h2 className="text-2xl font-bold text-[#F6F6F6] flex items-center space-x-2 mb-6">
              <Package className="w-6 h-6 text-[#0AB6BC]" />
              <span>Order Details</span>
            </h2>

            <div className="space-y-4">
              <div className="flex justify-between">
                <span className="text-[#F6F6F6]/70">Order ID:</span>
                <span className="text-[#0AB6BC] font-mono font-bold">{orderData.orderId}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#F6F6F6]/70">Order Date:</span>
                <span className="text-[#F6F6F6]">{formatDate(orderData.orderDate)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#F6F6F6]/70">Status:</span>
                <span className="text-green-400 font-medium capitalize">{orderData.status}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#F6F6F6]/70">Payment Method:</span>
                <span className="text-[#F6F6F6]">{formatPaymentMethod(orderData.paymentMethod)}</span>
              </div>
            </div>

            <div className="border-t border-[#0AB6BC]/20 pt-6 mt-6">
              <h3 className="text-lg font-semibold text-[#F6F6F6] mb-4">Order Items</h3>
              <div className="space-y-3 max-h-64 overflow-y-auto">
                {orderData.items.map((item) => (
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
            </div>

            <div className="border-t border-[#0AB6BC]/20 pt-4 mt-6">
              <div className="flex justify-between text-xl font-bold text-[#F6F6F6]">
                <span>Total Amount:</span>
                <span className="bg-gradient-to-r from-[#0AB6BC] to-[#045C43] bg-clip-text text-transparent">
                  ${orderData.total.toFixed(2)}
                </span>
              </div>
            </div>
          </div>

          {/* Shipping Address */}
          <div className="bg-[#021B23] rounded-2xl p-6 border border-[#0AB6BC]/20">
            <h2 className="text-2xl font-bold text-[#F6F6F6] flex items-center space-x-2 mb-6">
              <MapPin className="w-6 h-6 text-[#0AB6BC]" />
              <span>Shipping Address</span>
            </h2>

            <div className="space-y-3">
              <div>
                <span className="text-[#F6F6F6]/70">Name:</span>
                <p className="text-[#F6F6F6] font-medium">{orderData.shippingAddress.name}</p>
              </div>
              <div>
                <span className="text-[#F6F6F6]/70">Email:</span>
                <p className="text-[#F6F6F6]">{orderData.shippingAddress.email}</p>
              </div>
              <div>
                <span className="text-[#F6F6F6]/70">Phone:</span>
                <p className="text-[#F6F6F6]">{orderData.shippingAddress.phone}</p>
              </div>
              <div>
                <span className="text-[#F6F6F6]/70">Address:</span>
                <p className="text-[#F6F6F6]">
                  {orderData.shippingAddress.address}, {orderData.shippingAddress.city}, {orderData.shippingAddress.state} {orderData.shippingAddress.zipCode}, {orderData.shippingAddress.country}
                </p>
              </div>
            </div>

            <div className="border-t border-[#0AB6BC]/20 pt-6 mt-6">
              <h3 className="text-lg font-semibold text-[#F6F6F6] mb-4">What's Next?</h3>
              <div className="space-y-3">
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-[#0AB6BC]/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-xs text-[#0AB6BC] font-bold">1</span>
                  </div>
                  <div>
                    <p className="text-[#F6F6F6] font-medium">Order Processing</p>
                    <p className="text-[#F6F6F6]/60 text-sm">We'll prepare your order for shipment</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-[#0AB6BC]/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-xs text-[#0AB6BC] font-bold">2</span>
                  </div>
                  <div>
                    <p className="text-[#F6F6F6] font-medium">Shipping</p>
                    <p className="text-[#F6F6F6]/60 text-sm">Your order will be dispatched within 1-2 business days</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-[#0AB6BC]/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                    <span className="text-xs text-[#0AB6BC] font-bold">3</span>
                  </div>
                  <div>
                    <p className="text-[#F6F6F6] font-medium">Delivery</p>
                    <p className="text-[#F6F6F6]/60 text-sm">Expected delivery in 3-5 business days</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={onBack}
            className="flex items-center justify-center space-x-2 py-3 px-6 bg-transparent border border-[#0AB6BC]/50 text-[#0AB6BC] rounded-lg font-semibold hover:bg-[#0AB6BC]/10 transition-all duration-300"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back to Products</span>
          </button>
          <button
            onClick={onGoHome}
            className="flex items-center justify-center space-x-2 py-3 px-6 bg-gradient-to-r from-[#0AB6BC] to-[#045C43] text-white rounded-lg font-semibold hover:shadow-xl hover:shadow-[#0AB6BC]/30 transition-all duration-300 hover:scale-105 transform"
          >
            <Home className="w-5 h-5" />
            <span>Go to Home</span>
          </button>
        </div>
      </div>
    </div>
  );
}

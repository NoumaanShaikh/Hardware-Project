import { Package, User, MapPin, Settings, X } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { useAuth } from '../contexts/AuthContext';
import { useOrders } from '../contexts/OrderContext';
import { useState, useMemo } from 'react';

export function AccountPage() {
  const { ref, isVisible } = useScrollAnimation(0.1);
  const { user } = useAuth();
  const { getOrdersByUser } = useOrders();
  const [activeTab, setActiveTab] = useState<'Orders' | 'Profile' | 'Addresses' | 'Settings'>('Orders');
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);

  // Get orders for the current user
  const userOrders = useMemo(() => {
    if (!user?.email) return [];
    return getOrdersByUser(user.email);
  }, [user?.email, getOrdersByUser]);

  // Calculate statistics
  const stats = useMemo(() => {
    const totalOrders = userOrders.length;
    const totalSpent = userOrders.reduce((sum, order) => sum + order.total, 0);
    const totalItems = userOrders.reduce((sum, order) => 
      sum + order.items.reduce((itemSum, item) => itemSum + item.quantity, 0), 0
    );
    
    return {
      totalOrders,
      totalSpent,
      totalItems,
    };
  }, [userOrders]);

  const statusColors: Record<string, string> = {
    confirmed: 'text-blue-400 bg-blue-400/10 border-blue-400/20',
    processing: 'text-yellow-400 bg-yellow-400/10 border-yellow-400/20',
    shipped: 'text-purple-400 bg-purple-400/10 border-purple-400/20',
    delivered: 'text-green-400 bg-green-400/10 border-green-400/20',
    cancelled: 'text-red-400 bg-red-400/10 border-red-400/20',
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const formatStatus = (status: string) => {
    return status.charAt(0).toUpperCase() + status.slice(1);
  };

  return (
    <>
      <div className="min-h-screen bg-black pt-24 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            ref={ref}
            className={`mb-8 transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-y-0 blur-0' : 'opacity-0 translate-y-10 blur-sm'
            }`}
          >
            <h1 className="text-4xl md:text-5xl font-bold text-[#F6F6F6] mb-4">
              My <span className="bg-gradient-to-r from-[#0AB6BC] to-[#045C43] bg-clip-text text-transparent">Account</span>
            </h1>
            <p className="text-lg text-[#F6F6F6]/60">
              Manage your profile and orders
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            <div className="lg:col-span-1">
              <div className="bg-[#021B23] rounded-2xl p-6 border border-[#0AB6BC]/20 space-y-4">
                <div className="flex items-center space-x-4 pb-4 border-b border-[#0AB6BC]/20">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-r from-[#0AB6BC] to-[#045C43] flex items-center justify-center">
                    <User className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-[#F6F6F6]">{user?.name}</h3>
                    <p className="text-sm text-[#F6F6F6]/60">{user?.email}</p>
                  </div>
                </div>

                <nav className="space-y-2">
                  {[
                    { icon: Package, label: 'Orders' as const },
                    { icon: User, label: 'Profile' as const },
                    { icon: MapPin, label: 'Addresses' as const },
                    { icon: Settings, label: 'Settings' as const },
                  ].map((item) => (
                    <button
                      key={item.label}
                      onClick={() => setActiveTab(item.label)}
                      className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                        activeTab === item.label
                          ? 'bg-[#0AB6BC]/20 text-[#0AB6BC] border border-[#0AB6BC]/30'
                          : 'text-[#F6F6F6]/60 hover:bg-[#0AB6BC]/10 hover:text-[#0AB6BC]'
                      }`}
                    >
                      <item.icon className="w-5 h-5" />
                      <span className="font-medium">{item.label}</span>
                    </button>
                  ))}
                </nav>
              </div>
            </div>

            <div className="lg:col-span-3 space-y-6">
              {activeTab === 'Orders' && (
                <div className="bg-[#021B23] rounded-2xl p-6 border border-[#0AB6BC]/20">
                  <h2 className="text-2xl font-bold text-[#F6F6F6] mb-6">Order History</h2>

                  <div className="space-y-4">
                    {userOrders.length === 0 ? (
                      <div className="text-center py-12">
                        <Package className="w-16 h-16 text-[#F6F6F6]/20 mx-auto mb-4" />
                        <h3 className="text-xl font-semibold text-[#F6F6F6] mb-2">No Orders Yet</h3>
                        <p className="text-[#F6F6F6]/60">Your order history will appear here once you make your first purchase.</p>
                      </div>
                    ) : (
                      userOrders.map((order, idx) => (
                        <div
                          key={order.orderId}
                          className={`bg-black/50 rounded-xl p-6 border border-[#0AB6BC]/20 hover:border-[#0AB6BC]/40 transition-all duration-500 hover:scale-[1.02] ${
                            isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
                          }`}
                          style={{ transitionDelay: `${idx * 100}ms` }}
                        >
                          <div className="flex items-center justify-between mb-4">
                            <div>
                              <h3 className="text-lg font-semibold text-[#F6F6F6]">{order.orderId}</h3>
                              <p className="text-sm text-[#F6F6F6]/60">{formatDate(order.orderDate)}</p>
                            </div>
                            <span
                              className={`px-3 py-1 rounded-full text-sm font-medium border ${
                                statusColors[order.status]
                              }`}
                            >
                              {formatStatus(order.status)}
                            </span>
                          </div>

                          <div className="flex items-center justify-between pt-4 border-t border-[#0AB6BC]/20">
                            <div className="flex items-center space-x-6">
                              <div>
                                <p className="text-xs text-[#F6F6F6]/60">Items</p>
                                <p className="text-lg font-semibold text-[#F6F6F6]">
                                  {order.items.reduce((sum, item) => sum + item.quantity, 0)}
                                </p>
                              </div>
                              <div>
                                <p className="text-xs text-[#F6F6F6]/60">Total</p>
                                <p className="text-lg font-semibold text-[#0AB6BC]">
                                  ${order.total.toFixed(2)}
                                </p>
                              </div>
                              <div>
                                <p className="text-xs text-[#F6F6F6]/60">Payment</p>
                                <p className="text-sm font-medium text-[#F6F6F6]">
                                  {order.paymentMethod === 'card' ? 'Card' : 
                                   order.paymentMethod === 'upi' ? 'UPI' :
                                   order.paymentMethod === 'netbanking' ? 'Net Banking' :
                                   order.paymentMethod === 'cod' ? 'COD' : order.paymentMethod}
                                </p>
                              </div>
                            </div>
                            <button 
                              onClick={() => setSelectedOrderId(order.orderId)} 
                              className="px-6 py-2 bg-gradient-to-r from-[#0AB6BC] to-[#045C43] text-white rounded-lg hover:shadow-lg hover:shadow-[#0AB6BC]/30 transition-all duration-300 hover:scale-105 transform"
                            >
                              View Details
                            </button>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}

              {activeTab === 'Profile' && (
                <div className="bg-[#021B23] rounded-2xl p-6 border border-[#0AB6BC]/20">
                  <h2 className="text-2xl font-bold text-[#F6F6F6] mb-6">Profile</h2>
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <input defaultValue={user?.name || ''} placeholder="Name" className="bg-black/50 border border-[#0AB6BC]/20 rounded-lg px-4 py-2 text-sm text-[#F6F6F6]" />
                      <input defaultValue={user?.email || ''} placeholder="Email" className="bg-black/50 border border-[#0AB6BC]/20 rounded-lg px-4 py-2 text-sm text-[#F6F6F6]" />
                    </div>
                    <button className="px-6 py-2 bg-gradient-to-r from-[#0AB6BC] to-[#045C43] text-white rounded-lg">Save Changes</button>
                  </div>
                </div>
              )}

              {activeTab === 'Addresses' && (
                <div className="bg-[#021B23] rounded-2xl p-6 border border-[#0AB6BC]/20">
                  <h2 className="text-2xl font-bold text-[#F6F6F6] mb-6">Addresses</h2>
                  <div className="space-y-4">
                    <input placeholder="Street" className="w-full bg-black/50 border border-[#0AB6BC]/20 rounded-lg px-4 py-2 text-sm text-[#F6F6F6]" />
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <input placeholder="City" className="bg-black/50 border border-[#0AB6BC]/20 rounded-lg px-4 py-2 text-sm text-[#F6F6F6]" />
                      <input placeholder="State" className="bg-black/50 border border-[#0AB6BC]/20 rounded-lg px-4 py-2 text-sm text-[#F6F6F6]" />
                      <input placeholder="ZIP Code" className="bg-black/50 border border-[#0AB6BC]/20 rounded-lg px-4 py-2 text-sm text-[#F6F6F6]" />
                    </div>
                    <button className="px-6 py-2 bg-gradient-to-r from-[#0AB6BC] to-[#045C43] text-white rounded-lg">Save Address</button>
                  </div>
                </div>
              )}

              {activeTab === 'Settings' && (
                <div className="bg-[#021B23] rounded-2xl p-6 border border-[#0AB6BC]/20">
                  <h2 className="text-2xl font-bold text-[#F6F6F6] mb-6">Settings</h2>
                  <div className="space-y-4">
                    <label className="flex items-center space-x-3 text-[#F6F6F6]">
                      <input type="checkbox" className="accent-[#0AB6BC]" />
                      <span>Enable order notifications</span>
                    </label>
                    <label className="flex items-center space-x-3 text-[#F6F6F6]">
                      <input type="checkbox" className="accent-[#0AB6BC]" />
                      <span>Subscribe to newsletter</span>
                    </label>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  { label: 'Total Orders', value: stats.totalOrders.toString(), color: 'from-[#0AB6BC] to-[#045C43]' },
                  { label: 'Total Spent', value: `$${stats.totalSpent.toFixed(2)}`, color: 'from-[#045C43] to-[#0AB6BC]' },
                  { label: 'Total Items', value: stats.totalItems.toString(), color: 'from-[#0AB6BC] to-[#045C43]' },
                ].map((stat, idx) => (
                  <div
                    key={stat.label}
                    className={`bg-[#021B23] rounded-xl p-6 border border-[#0AB6BC]/20 text-center transition-all duration-700 hover:scale-105 ${
                      isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                    }`}
                    style={{ transitionDelay: `${idx * 100}ms` }}
                  >
                    <div className={`text-3xl font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent mb-2`}>
                      {stat.value}
                    </div>
                    <div className="text-sm text-[#F6F6F6]/60">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      {selectedOrderId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70">
          <div className="w-full max-w-2xl bg-[#021B23] rounded-2xl p-6 border border-[#0AB6BC]/20 relative max-h-[90vh] overflow-y-auto">
            <button 
              aria-label="Close" 
              onClick={() => setSelectedOrderId(null)} 
              className="absolute top-3 right-3 p-2 rounded-lg hover:bg-[#0AB6BC]/10 text-[#F6F6F6]/80"
            >
              <X className="w-5 h-5" />
            </button>
            <h3 className="text-2xl font-bold text-[#F6F6F6] mb-6">Order Details</h3>
            {(() => {
              const order = userOrders.find(o => o.orderId === selectedOrderId);
              if (!order) return null;
              return (
                <div className="space-y-6">
                  {/* Order Summary */}
                  <div className="grid grid-cols-2 gap-4 p-4 bg-black/30 rounded-lg">
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-[#F6F6F6]/60">Order ID</span>
                        <span className="font-semibold text-[#F6F6F6]">{order.orderId}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#F6F6F6]/60">Date</span>
                        <span className="text-[#F6F6F6]">{formatDate(order.orderDate)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#F6F6F6]/60">Status</span>
                        <span className={`px-2 py-1 rounded-full text-sm border ${statusColors[order.status]}`}>
                          {formatStatus(order.status)}
                        </span>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-[#F6F6F6]/60">Payment Method</span>
                        <span className="text-[#F6F6F6]">
                          {order.paymentMethod === 'card' ? 'Credit/Debit Card' : 
                           order.paymentMethod === 'upi' ? 'UPI Payment' :
                           order.paymentMethod === 'netbanking' ? 'Net Banking' :
                           order.paymentMethod === 'cod' ? 'Cash on Delivery' : order.paymentMethod}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#F6F6F6]/60">Total Items</span>
                        <span className="text-[#F6F6F6]">
                          {order.items.reduce((sum, item) => sum + item.quantity, 0)}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#F6F6F6]/60">Total Amount</span>
                        <span className="text-[#0AB6BC] font-semibold">${order.total.toFixed(2)}</span>
                      </div>
                    </div>
                  </div>

                  {/* Order Items */}
                  <div>
                    <h4 className="text-lg font-semibold text-[#F6F6F6] mb-4">Order Items</h4>
                    <div className="space-y-3">
                      {order.items.map((item, idx) => (
                        <div key={idx} className="flex items-center space-x-4 p-3 bg-black/30 rounded-lg">
                          <img
                            src={item.product.image}
                            alt={item.product.name}
                            className="w-16 h-16 rounded-lg object-cover"
                          />
                          <div className="flex-1">
                            <h5 className="font-medium text-[#F6F6F6]">{item.product.name}</h5>
                            <p className="text-sm text-[#F6F6F6]/60">{item.product.category}</p>
                            <p className="text-sm text-[#F6F6F6]/60">Quantity: {item.quantity}</p>
                          </div>
                          <div className="text-right">
                            <p className="font-semibold text-[#0AB6BC]">
                              ${(item.product.price * item.quantity).toFixed(2)}
                            </p>
                            <p className="text-sm text-[#F6F6F6]/60">
                              ${item.product.price.toFixed(2)} each
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Shipping Address */}
                  <div>
                    <h4 className="text-lg font-semibold text-[#F6F6F6] mb-4">Shipping Address</h4>
                    <div className="p-4 bg-black/30 rounded-lg">
                      <p className="text-[#F6F6F6] font-medium">{order.shippingAddress.name}</p>
                      <p className="text-[#F6F6F6]">{order.shippingAddress.email}</p>
                      <p className="text-[#F6F6F6]">{order.shippingAddress.phone}</p>
                      <p className="text-[#F6F6F6]">
                        {order.shippingAddress.address}, {order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.zipCode}, {order.shippingAddress.country}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })()}
            <div className="mt-6 flex justify-end">
              <button 
                onClick={() => setSelectedOrderId(null)} 
                className="px-6 py-2 bg-gradient-to-r from-[#0AB6BC] to-[#045C43] text-white rounded-lg hover:shadow-lg hover:shadow-[#0AB6BC]/30 transition-all duration-300"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

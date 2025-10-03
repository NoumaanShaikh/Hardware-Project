import { useState, useEffect } from 'react';
import { AuthProvider } from './contexts/AuthContext';
import { CartProvider } from './contexts/CartContext';
import { OrderProvider } from './contexts/OrderContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { AuthModal } from './components/AuthModal';
import { HomePage } from './pages/HomePage';
import { ProductsPage } from './pages/ProductsPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { OrderConfirmationPage } from './pages/OrderConfirmationPage';
import { AccountPage } from './pages/AccountPage';
import { AboutPage } from './pages/AboutPage';
import { CategoriesPage } from './pages/CategoriesPage';
import { Product } from './types';
import { ContactPage } from './pages/ContactPage';
import { useCart } from './contexts/CartContext';
import { useOrders } from './contexts/OrderContext';

function AppContent() {
  const getPageFromHash = (): string => {
    const hash = window.location.hash.replace(/^#\/?/, '');
    const validPages = new Set([
      'home',
      'products',
      'product-detail',
      'checkout',
      'order-confirmation',
      'account',
      'about',
      'categories',
      'contact',
    ]);
    return validPages.has(hash) ? hash : 'home';
  };

  const [currentPage, setCurrentPage] = useState(getPageFromHash());
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  const [orderData, setOrderData] = useState<any>(null);
  const { setBuyNowItem } = useCart();
  const { addOrder } = useOrders();

  useEffect(() => {
    const onHashChange = () => {
      const page = getPageFromHash();
      // Avoid switching to product-detail without a selected product
      if (page === 'product-detail' && !selectedProduct) return;
      // Avoid switching to order-confirmation without order data
      if (page === 'order-confirmation' && !orderData) return;
      setCurrentPage(page);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, [selectedProduct, orderData]);

  const handleNavigate = (page: string) => {
    setCurrentPage(page);
    if (page) {
      window.location.hash = `#/${page}`;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleViewDetails = (product: Product) => {
    setSelectedProduct(product);
    setCurrentPage('product-detail');
    window.location.hash = '#/product-detail';
  };

  const handleCategoryClick = (category: string) => {
    setSelectedCategory(category);
    setCurrentPage('products');
    window.location.hash = '#/products';
  };

  const handleCheckoutComplete = (orderData?: any) => {
    if (orderData) {
      // Save the order to the order context
      addOrder(orderData);
      setOrderData(orderData);
      setCurrentPage('order-confirmation');
      window.location.hash = '#/order-confirmation';
    } else {
      setShowSuccessMessage(true);
      setCurrentPage('home');
      window.location.hash = '#/home';
      setTimeout(() => setShowSuccessMessage(false), 5000);
    }
  };

  const handleBuyNow = (product: Product, quantity: number) => {
    setBuyNowItem(product, quantity);
    setCurrentPage('checkout');
    window.location.hash = '#/checkout';
  };

  return (
    <div className="min-h-screen bg-black">
          <Navbar
            onCartOpen={() => setIsCartOpen(true)}
            onAuthOpen={() => setIsAuthOpen(true)}
            onSearch={setSearchQuery}
            currentPage={currentPage}
            onNavigate={handleNavigate}
          />

          {showSuccessMessage && (
            <div className="fixed top-24 right-4 z-50 bg-gradient-to-r from-[#0AB6BC] to-[#045C43] text-white px-6 py-4 rounded-lg shadow-xl shadow-[#0AB6BC]/30 animate-fadeIn">
              <p className="font-semibold">Order placed successfully!</p>
              <p className="text-sm opacity-90">Thank you for your purchase.</p>
            </div>
          )}

          {currentPage === 'home' && (
            <HomePage
              onNavigate={handleNavigate}
              onCategoryClick={handleCategoryClick}
              onViewDetails={handleViewDetails}
            />
          )}

          {currentPage === 'products' && (
            <ProductsPage
              searchQuery={searchQuery}
              selectedCategory={selectedCategory}
              onViewDetails={handleViewDetails}
            />
          )}

          {currentPage === 'product-detail' && selectedProduct && (
            <ProductDetailPage
              product={selectedProduct}
              onBack={() => handleNavigate('products')}
              onBuyNow={() => {
                const quantity = 1; // Default quantity for Buy Now
                handleBuyNow(selectedProduct, quantity);
              }}
            />
          )}

          {currentPage === 'checkout' && (
            <CheckoutPage
              onBack={() => setIsCartOpen(true)}
              onComplete={handleCheckoutComplete}
            />
          )}

          {currentPage === 'order-confirmation' && orderData && (
            <OrderConfirmationPage
              orderData={orderData}
              onBack={() => handleNavigate('products')}
              onGoHome={() => {
                setOrderData(null);
                handleNavigate('home');
              }}
            />
          )}

          {currentPage === 'account' && <AccountPage />}

          {currentPage === 'about' && <AboutPage />}

          {currentPage === 'contact' && <ContactPage />}

          {currentPage === 'categories' && (
            <CategoriesPage onCategoryClick={handleCategoryClick} />
          )}

          <Footer />

          <CartDrawer
            isOpen={isCartOpen}
            onClose={() => setIsCartOpen(false)}
            onCheckout={() => {
              setIsCartOpen(false);
              setCurrentPage('checkout');
              window.location.hash = '#/checkout';
            }}
          />

          <AuthModal isOpen={isAuthOpen} onClose={() => setIsAuthOpen(false)} />
        </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <OrderProvider>
          <AppContent />
        </OrderProvider>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;

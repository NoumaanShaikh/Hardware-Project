import { useState, useEffect } from 'react';
import { ShoppingCart, User, Menu, X, Search } from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import { useAuth } from '../contexts/AuthContext';
import { Sidebar } from './Sidebar';

interface NavbarProps {
  onCartOpen: () => void;
  onAuthOpen: () => void;
  onSearch: (query: string) => void;
  currentPage: string;
  onNavigate: (page: string) => void;
}

export function Navbar({ onCartOpen, onAuthOpen, onSearch, currentPage, onNavigate }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const { itemCount } = useCart();
  const { user, signOut } = useAuth();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(searchQuery);
    onNavigate('products');
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#021B23]/95 backdrop-blur-md shadow-lg shadow-[#0AB6BC]/10'
          : 'bg-transparent'
      }`}
      style={{
        transform: isScrolled ? 'translateY(0)' : 'translateY(0)',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-3 md:space-x-8">
            <button
              onClick={() => setIsSidebarOpen(true)}
              aria-label="Open menu"
              className="p-2 text-[#F6F6F6] hover:text-[#0AB6BC] transition-colors duration-200"
            >
              <Menu className="w-6 h-6" />
            </button>
            <button
              onClick={() => onNavigate('home')}
              className="text-2xl font-bold bg-gradient-to-r from-[#0AB6BC] to-[#045C43] bg-clip-text text-transparent hover:opacity-80 transition-opacity"
            >
              HardwareHub
            </button>

            <div className="hidden md:flex space-x-6">
              {['home', 'products', 'categories', 'about', 'contact'].map((page) => (
                <button
                  key={page}
                  onClick={() => onNavigate(page)}
                  className={`capitalize text-sm font-medium transition-all duration-200 hover:text-[#0AB6BC] ${
                    currentPage === page
                      ? 'text-[#0AB6BC]'
                      : 'text-[#F6F6F6]/80'
                  }`}
                >
                  {page === 'contact' ? 'Contact Us' : page}
                </button>
              ))}
            </div>
          </div>

          <form onSubmit={handleSearchSubmit} className="hidden md:flex flex-1 max-w-md mx-8">
            <div className="relative w-full group">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-[#0AB6BC]/60" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products..."
                className="w-full bg-[#021B23]/50 border border-[#0AB6BC]/20 rounded-lg pl-10 pr-4 py-2 text-sm text-[#F6F6F6] placeholder-[#F6F6F6]/40 focus:outline-none focus:border-[#0AB6BC] focus:ring-1 focus:ring-[#0AB6BC] transition-all duration-200 group-hover:border-[#0AB6BC]/40"
              />
            </div>
          </form>

          <div className="flex items-center space-x-4">
            <button
              onClick={onCartOpen}
              className="relative p-2 text-[#F6F6F6] hover:text-[#0AB6BC] transition-colors duration-200 hover:scale-110 transform"
            >
              <ShoppingCart className="w-6 h-6" />
              {itemCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-gradient-to-r from-[#0AB6BC] to-[#045C43] text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold animate-pulse">
                  {itemCount}
                </span>
              )}
            </button>

            {user ? (
              <div className="flex items-center space-x-3">
                <button
                  onClick={() => onNavigate('account')}
                  className="hidden md:flex items-center space-x-2 text-[#F6F6F6] hover:text-[#0AB6BC] transition-colors duration-200"
                >
                  <User className="w-5 h-5" />
                  <span className="text-sm">{user.name}</span>
                </button>
                <button
                  onClick={signOut}
                  className="hidden md:block text-sm text-[#F6F6F6]/80 hover:text-[#0AB6BC] transition-colors duration-200"
                >
                  Sign Out
                </button>
              </div>
            ) : (
              <button
                onClick={onAuthOpen}
                className="hidden md:flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-[#0AB6BC] to-[#045C43] text-white rounded-lg hover:opacity-90 transition-all duration-200 hover:scale-105 transform"
              >
                <User className="w-4 h-4" />
                <span className="text-sm font-medium">Sign In</span>
              </button>
            )}

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 text-[#F6F6F6] hover:text-[#0AB6BC] transition-colors duration-200"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="md:hidden bg-[#021B23]/98 backdrop-blur-lg border-t border-[#0AB6BC]/20">
          <div className="px-4 py-4 space-y-3">
            <form onSubmit={handleSearchSubmit} className="mb-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-[#0AB6BC]/60" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search products..."
                  className="w-full bg-[#021B23]/50 border border-[#0AB6BC]/20 rounded-lg pl-10 pr-4 py-2 text-sm text-[#F6F6F6] placeholder-[#F6F6F6]/40 focus:outline-none focus:border-[#0AB6BC]"
                />
              </div>
            </form>

            {['home', 'products', 'categories', 'about', 'contact'].map((page) => (
              <button
                key={page}
                onClick={() => {
                  onNavigate(page);
                  setIsMobileMenuOpen(false);
                }}
                className={`block w-full text-left px-4 py-2 rounded-lg capitalize ${
                  currentPage === page
                    ? 'bg-[#0AB6BC]/20 text-[#0AB6BC]'
                    : 'text-[#F6F6F6]/80 hover:bg-[#0AB6BC]/10'
                }`}
              >
                {page === 'contact' ? 'Contact Us' : page}
              </button>
            ))}

            {user ? (
              <>
                <button
                  onClick={() => {
                    onNavigate('account');
                    setIsMobileMenuOpen(false);
                  }}
                  className="block w-full text-left px-4 py-2 rounded-lg text-[#F6F6F6]/80 hover:bg-[#0AB6BC]/10"
                >
                  My Account
                </button>
                <button
                  onClick={() => {
                    signOut();
                    setIsMobileMenuOpen(false);
                  }}
                  className="block w-full text-left px-4 py-2 rounded-lg text-[#F6F6F6]/80 hover:bg-[#0AB6BC]/10"
                >
                  Sign Out
                </button>
              </>
            ) : (
              <button
                onClick={() => {
                  onAuthOpen();
                  setIsMobileMenuOpen(false);
                }}
                className="block w-full px-4 py-2 bg-gradient-to-r from-[#0AB6BC] to-[#045C43] text-white rounded-lg"
              >
                Sign In
              </button>
            )}
          </div>
        </div>
      )}

      <Sidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        onNavigate={onNavigate}
        onSignIn={onAuthOpen}
        onSignOut={signOut}
        currentPage={currentPage}
        isAuthenticated={!!user}
        userName={user?.name}
      />
    </nav>
  );
}

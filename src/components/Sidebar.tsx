import { Fragment, useEffect } from 'react';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (page: string) => void;
  onSignIn: () => void;
  onSignOut: () => void;
  currentPage: string;
  isAuthenticated: boolean;
  userName?: string;
}

export function Sidebar({
  isOpen,
  onClose,
  onNavigate,
  onSignIn,
  onSignOut,
  currentPage,
  isAuthenticated,
  userName,
}: SidebarProps) {
  // Prevent background scroll while sidebar is open
  useEffect(() => {
    if (isOpen) {
      const originalOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = originalOverflow;
      };
    }
  }, [isOpen]);

  const navItems = [
    { key: 'home', label: 'Home' },
    { key: 'products', label: 'Products' },
    { key: 'categories', label: 'Categories' },
    { key: 'about', label: 'About' },
    { key: 'contact', label: 'Contact Us' },
    { key: 'account', label: 'My Account' },
    { key: 'checkout', label: 'Checkout' },
  ];

  return (
    <Fragment>
      {/* Overlay */}
      <div
        className={`fixed inset-0 z-[60] bg-black/50 backdrop-blur-sm transition-opacity duration-300 ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
      />

      {/* Panel */}
      <aside
        className={`fixed inset-y-0 left-0 z-[70] h-screen w-[88vw] sm:w-80 md:w-96 bg-[#021B23] border-r border-[#0AB6BC]/20 shadow-2xl shadow-[#0AB6BC]/10 transform transition-transform duration-300 ease-out will-change-transform flex flex-col ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
        aria-hidden={!isOpen}
      >
        <div className="px-5 py-4 border-b border-[#0AB6BC]/20 flex items-start justify-between flex-none">
          <div>
            <div className="text-lg font-semibold text-[#F6F6F6]">Dashboard</div>
            {isAuthenticated && (
              <div className="text-xs text-[#F6F6F6]/60 mt-1">Signed in as {userName}</div>
            )}
          </div>
          <button
            onClick={onClose}
            aria-label="Close menu"
            className="px-2 py-1 text-[#F6F6F6]/80 hover:text-[#0AB6BC]"
          >
            ✕
          </button>
        </div>

        <nav className="p-4 space-y-1 overflow-y-auto flex-1">
          {navItems.map((item) => (
            <button
              key={item.key}
              onClick={() => {
                onNavigate(item.key);
                onClose();
              }}
              className={`w-full text-left px-4 py-2 rounded-md capitalize transition-colors ${
                currentPage === item.key
                  ? 'bg-[#0AB6BC]/20 text-[#0AB6BC]'
                  : 'text-[#F6F6F6]/85 hover:bg-[#0AB6BC]/10'
              }`}
            >
              {item.label}
            </button>
          ))}

          {!isAuthenticated ? (
            <button
              onClick={() => {
                onSignIn();
                onClose();
              }}
              className="w-full mt-2 px-4 py-2 rounded-md bg-gradient-to-r from-[#0AB6BC] to-[#045C43] text-white"
            >
              Sign In
            </button>
          ) : (
            <button
              onClick={() => {
                onSignOut();
                onClose();
              }}
              className="w-full mt-2 px-4 py-2 rounded-md text-[#F6F6F6]/85 hover:bg-[#0AB6BC]/10"
            >
              Sign Out
            </button>
          )}
        </nav>
      </aside>
    </Fragment>
  );
}



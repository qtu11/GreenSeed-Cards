import React, { useState } from 'react';
import { ShoppingCart, LogOut, Settings, Award, Menu, X, ArrowRight, Leaf } from 'lucide-react';
import { User } from '../types';

interface FloatingNavbarProps {
  currentTab: string;
  onTabChange: (tab: string) => void;
  cartCount: number;
}

export const FloatingNavbar: React.FC<FloatingNavbarProps> = ({
  currentTab,
  onTabChange,
  cartCount,
}) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  // Simulated authenticated user for full visual/functional CMS and personal designs access
  const [user, setUser] = useState<User | null>({
    id: 'user-1',
    name: 'An Bình',
    email: 'anbinh@greenseed.vn',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=256&auto=format&fit=crop',
    role: 'admin'
  });

  const navLinks = [
    { name: 'Trang chủ', path: 'home' },
    { name: 'Thiết kế AI', path: 'dashboard' },
    { name: 'Sáng tạo của tôi', path: 'mydesigns' },
    { name: 'Quản lý đơn', path: 'orders' }
  ];

  if (user && user.role === 'admin') {
    navLinks.push({ name: 'Admin CMS', path: 'admin' });
  }

  const handleLinkClick = (path: string) => {
    onTabChange(path);
    setIsMenuOpen(false);
    setIsProfileOpen(false);
  };

  const handleLogout = () => {
    setUser(null);
    setIsProfileOpen(false);
    onTabChange('home');
  };

  const handleLogin = () => {
    setUser({
      id: 'user-1',
      name: 'An Bình',
      email: 'anbinh@greenseed.vn',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=256&auto=format&fit=crop',
      role: 'admin'
    });
  };

  return (
    <nav id="floating-navbar" className="sticky top-4 z-50 w-full max-w-5xl mx-auto px-4 select-none">
      <div className="w-full h-16 bg-white/80 backdrop-blur-md rounded-full border border-warm-border shadow-lg flex items-center justify-between px-6 transition-all duration-300">
        {/* Brand Logo */}
        <div 
          onClick={() => handleLinkClick('home')}
          className="flex items-center gap-2 cursor-pointer group"
        >
          <div className="w-10 h-10 rounded-full bg-brand-green/5 flex items-center justify-center border border-brand-green/10 group-hover:scale-105 transition-transform">
            <Leaf className="w-5 h-5 text-brand-green fill-brand-green/10" />
          </div>
          <div className="flex flex-col">
            <span className="font-serif font-black tracking-tight text-brand-green text-base leading-none">
              Greenseed
            </span>
            <span className="font-mono text-[9px] text-warm-gold uppercase tracking-widest leading-none mt-1 font-bold">
              Cards
            </span>
          </div>
        </div>

        {/* Desktop Nav Links */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => {
            const isActive = currentTab === link.path;
            return (
              <button
                key={link.path}
                onClick={() => handleLinkClick(link.path)}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all relative ${
                  isActive 
                    ? 'text-brand-green bg-brand-green/10 border-b-2 border-brand-green' 
                    : 'text-dark-charcoal/80 hover:text-brand-green hover:bg-brand-green/5'
                }`}
              >
                {link.name}
                {isActive && (
                  <div className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-brand-green" />
                )}
              </button>
            );
          })}
        </div>

        {/* Action Panel (Right Side) */}
        <div className="flex items-center gap-3">
          {/* Shopping Cart Button */}
          <button
            onClick={() => handleLinkClick('cart')}
            className="p-2 text-dark-charcoal hover:text-brand-green hover:bg-warm-beige rounded-full transition-colors relative border border-transparent hover:border-warm-border"
            title="Giỏ hàng"
          >
            <ShoppingCart className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 min-w-4.5 h-4.5 bg-brand-green text-[9px] font-bold text-white rounded-full flex items-center justify-center px-1 animate-bounce shadow-md">
                {cartCount}
              </span>
            )}
          </button>

          {/* User Account State */}
          {user ? (
            <div className="relative">
              <button
                onClick={() => setIsProfileOpen(!isProfileOpen)}
                className="flex items-center gap-1.5 p-1 rounded-full border border-warm-border hover:bg-warm-beige transition-colors"
              >
                <img
                  src={user.avatar}
                  alt={user.name}
                  className="w-7 h-7 rounded-full object-cover border border-brand-green/20"
                />
                <span className="hidden lg:inline text-xs font-semibold text-dark-charcoal pr-2">
                  {user.name.split(' ')[0]}
                </span>
              </button>

              {/* Profile Dropdown */}
              {isProfileOpen && (
                <div className="absolute right-0 mt-2 w-52 bg-white rounded-2xl border border-warm-border shadow-xl p-2 flex flex-col gap-1 z-50">
                  <div className="px-3 py-2 border-b border-warm-border/50">
                    <p className="text-xs font-bold text-dark-charcoal">{user.name}</p>
                    <p className="text-[10px] text-dark-charcoal/60 truncate">{user.email}</p>
                    {user.role === 'admin' && (
                      <span className="inline-block mt-1 text-[8px] font-mono font-black bg-brand-green/10 text-brand-green px-2 py-0.5 rounded-full border border-brand-green/20 uppercase">
                        Admin CMS
                      </span>
                    )}
                  </div>

                  <button
                    onClick={() => handleLinkClick('mydesigns')}
                    className="w-full flex items-center gap-2 px-3 py-1.5 text-xs font-semibold text-dark-charcoal/85 hover:bg-warm-beige hover:text-brand-green rounded-lg transition-colors text-left"
                  >
                    <Settings className="w-4 h-4 text-dark-charcoal/40" />
                    Thiết kế của tôi
                  </button>

                  <button
                    onClick={() => handleLinkClick('orders')}
                    className="w-full flex items-center gap-2 px-3 py-1.5 text-xs font-semibold text-dark-charcoal/85 hover:bg-warm-beige hover:text-brand-green rounded-lg transition-colors text-left"
                  >
                    <Award className="w-4 h-4 text-dark-charcoal/40" />
                    Đơn đặt in thật
                  </button>

                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-2 px-3 py-1.5 text-xs font-semibold text-rose-600 hover:bg-rose-50 rounded-lg transition-colors text-left mt-1 border-t border-warm-border/50 pt-2"
                  >
                    <LogOut className="w-4 h-4 text-rose-400" />
                    Đăng xuất
                  </button>
                </div>
              )}
            </div>
          ) : (
            <button
              onClick={handleLogin}
              className="bg-brand-green text-white text-xs font-bold px-4 py-2.5 rounded-full hover:bg-hover-green transition-all shadow-md hover:shadow-lg flex items-center gap-1.5 cursor-pointer"
            >
              Đăng nhập
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 text-dark-charcoal hover:text-brand-green hover:bg-warm-beige rounded-full transition-colors border border-transparent hover:border-warm-border"
          >
            {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Drawer Overlay */}
      {isMenuOpen && (
        <div className="md:hidden w-full bg-white mt-2 rounded-2xl border border-warm-border shadow-lg p-4 flex flex-col gap-2 animate-fade-in">
          {navLinks.map((link) => {
            const isActive = currentTab === link.path;
            return (
              <button
                key={link.path}
                onClick={() => handleLinkClick(link.path)}
                className={`w-full text-left px-4 py-2.5 rounded-xl text-xs font-semibold transition-colors ${
                  isActive 
                    ? 'text-brand-green bg-brand-green/10' 
                    : 'text-dark-charcoal/80 hover:bg-warm-beige hover:text-brand-green'
                }`}
              >
                {link.name}
              </button>
            );
          })}
          {!user && (
            <button
              onClick={() => {
                handleLogin();
                setIsMenuOpen(false);
              }}
              className="w-full mt-2 bg-brand-green text-white text-xs font-bold py-2.5 rounded-xl text-center hover:bg-hover-green transition-colors"
            >
              Đăng nhập ngay
            </button>
          )}
        </div>
      )}
    </nav>
  );
};

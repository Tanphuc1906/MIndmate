import { Menu, Search, User, X, ShoppingCart, Bike, GitCompare, Home } from "lucide-react";
import { Button } from "@/app/components/ui/button";
import { Input } from "@/app/components/ui/input";
import { Badge } from "@/app/components/ui/badge";
import { useState } from "react";

interface NavigationProps {
  currentPage: string;
  onNavigate: (page: string) => void;
  cartCount: number;
}

export function Navigation({ currentPage, onNavigate, cartCount }: NavigationProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-[#0a0a0f]/95 backdrop-blur-md border-b-2 border-cyan-500/30 shadow-lg shadow-cyan-500/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center">
            <div 
              className="flex-shrink-0 cursor-pointer flex items-center gap-3 group" 
              onClick={() => onNavigate('products')}
            >
              <div className="relative">
                <Bike className="h-10 w-10 text-cyan-400 group-hover:text-cyan-300 transition-all group-hover:scale-110" />
                <div className="absolute inset-0 blur-lg bg-cyan-400/30 group-hover:bg-cyan-400/50 transition-all"></div>
              </div>
              <div>
                <h1 className="text-3xl font-bold tracking-tight">
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">CYBER</span>
                  <span className="text-white">BIKE</span>
                </h1>
                <p className="text-xs text-cyan-400/70 tracking-wider">GAMING EDITION</p>
              </div>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-2">
            <Button
              onClick={() => onNavigate('products')}
              variant="ghost"
              className={`transition-all px-4 py-2 ${
                currentPage === 'products' 
                  ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/50' 
                  : 'text-gray-300 hover:text-cyan-400 hover:bg-cyan-500/10'
              }`}
            >
              <Home className="h-4 w-4 mr-2" />
              Trang Chủ
            </Button>
            <Button
              onClick={() => onNavigate('reviews')}
              variant="ghost"
              className={`transition-all px-4 py-2 ${
                currentPage === 'reviews' 
                  ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/50' 
                  : 'text-gray-300 hover:text-cyan-400 hover:bg-cyan-500/10'
              }`}
            >
              <GitCompare className="h-4 w-4 mr-2" />
              Đánh Giá
            </Button>
          </div>

          {/* Right side buttons */}
          <div className="hidden md:flex items-center space-x-3">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className="text-gray-300 hover:text-cyan-400 hover:bg-cyan-500/10 relative group"
            >
              <Search className="h-5 w-5" />
              <div className="absolute inset-0 blur-md bg-cyan-400/0 group-hover:bg-cyan-400/20 transition-all rounded-full"></div>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="text-gray-300 hover:text-cyan-400 hover:bg-cyan-500/10 relative group"
            >
              <User className="h-5 w-5" />
              <div className="absolute inset-0 blur-md bg-cyan-400/0 group-hover:bg-cyan-400/20 transition-all rounded-full"></div>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="text-gray-300 hover:text-cyan-400 hover:bg-cyan-500/10 relative group"
            >
              <ShoppingCart className="h-5 w-5" />
              {cartCount > 0 && (
                <Badge className="absolute -top-1 -right-1 h-5 w-5 p-0 flex items-center justify-center bg-gradient-to-r from-cyan-500 to-blue-500 text-black text-xs font-bold border-2 border-[#0a0a0f] animate-pulse">
                  {cartCount}
                </Badge>
              )}
              <div className="absolute inset-0 blur-md bg-cyan-400/0 group-hover:bg-cyan-400/20 transition-all rounded-full"></div>
            </Button>
            <Button className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-black font-bold shadow-lg shadow-cyan-500/50 hover:shadow-cyan-500/70 transition-all hover:scale-105">
              Liên Hệ
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-300 hover:text-cyan-400"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* Search bar */}
        {isSearchOpen && (
          <div className="pb-4 animate-in slide-in-from-top-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-cyan-400" />
              <Input
                type="search"
                placeholder="Tìm kiếm xe đạp gaming..."
                className="w-full pl-11 bg-gray-900/50 border-cyan-500/30 text-white placeholder:text-gray-500 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20"
              />
            </div>
          </div>
        )}
      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-[#0a0a0f] border-t border-cyan-500/30 animate-in slide-in-from-top-2">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <button 
              onClick={() => {
                onNavigate('products');
                setIsMenuOpen(false);
              }}
              className={`flex items-center w-full text-left px-3 py-3 font-medium rounded-lg transition-all ${
                currentPage === 'products' 
                  ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/50' 
                  : 'text-gray-300 hover:text-cyan-400 hover:bg-cyan-500/10'
              }`}
            >
              <Home className="h-5 w-5 mr-3" />
              Trang Chủ
            </button>
            <button 
              onClick={() => {
                onNavigate('reviews');
                setIsMenuOpen(false);
              }}
              className={`flex items-center w-full text-left px-3 py-3 font-medium rounded-lg transition-all ${
                currentPage === 'reviews' 
                  ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/50' 
                  : 'text-gray-300 hover:text-cyan-400 hover:bg-cyan-500/10'
              }`}
            >
              <GitCompare className="h-5 w-5 mr-3" />
              Đánh Giá
            </button>
            <div className="pt-4 pb-2 px-3">
              <Button className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-black font-bold shadow-lg shadow-cyan-500/50">
                Liên Hệ
              </Button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}

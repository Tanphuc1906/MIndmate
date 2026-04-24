import { Facebook, Twitter, Youtube, Instagram, Mail, Phone, MapPin, Bike, Zap } from "lucide-react";

interface FooterProps {
  onNavigate: (page: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="relative bg-gradient-to-b from-[#0a0a0f] to-black border-t-2 border-cyan-500/30">
      {/* Glowing line */}
      <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-cyan-500 to-transparent animate-pulse"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="col-span-1">
            <div className="flex items-center gap-3 mb-6 group cursor-pointer">
              <div className="relative">
                <Bike className="h-12 w-12 text-cyan-400 group-hover:text-cyan-300 transition-all" />
                <div className="absolute inset-0 blur-xl bg-cyan-400/30 group-hover:bg-cyan-400/50 transition-all"></div>
              </div>
              <div>
                <h3 className="text-3xl font-bold">
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">CYBER</span>
                  <span className="text-white">BIKE</span>
                </h3>
                <p className="text-xs text-cyan-400/70 tracking-wider">GAMING EDITION</p>
              </div>
            </div>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Cửa hàng xe đạp gaming #1 Việt Nam với công nghệ hiện đại và thiết kế cyberpunk độc đáo
            </p>
            <div className="flex gap-4">
              <a href="#" className="group relative">
                <Facebook className="h-6 w-6 text-gray-400 group-hover:text-cyan-400 transition-colors" />
                <div className="absolute inset-0 blur-md bg-cyan-400/0 group-hover:bg-cyan-400/30 transition-all rounded-full"></div>
              </a>
              <a href="#" className="group relative">
                <Twitter className="h-6 w-6 text-gray-400 group-hover:text-cyan-400 transition-colors" />
                <div className="absolute inset-0 blur-md bg-cyan-400/0 group-hover:bg-cyan-400/30 transition-all rounded-full"></div>
              </a>
              <a href="#" className="group relative">
                <Youtube className="h-6 w-6 text-gray-400 group-hover:text-red-500 transition-colors" />
                <div className="absolute inset-0 blur-md bg-red-500/0 group-hover:bg-red-500/30 transition-all rounded-full"></div>
              </a>
              <a href="#" className="group relative">
                <Instagram className="h-6 w-6 text-gray-400 group-hover:text-pink-500 transition-colors" />
                <div className="absolute inset-0 blur-md bg-pink-500/0 group-hover:bg-pink-500/30 transition-all rounded-full"></div>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6 flex items-center gap-2">
              <Zap className="h-5 w-5 text-cyan-400" />
              Menu
            </h4>
            <ul className="space-y-3">
              <li>
                <button 
                  onClick={() => onNavigate('products')} 
                  className="text-gray-400 hover:text-cyan-400 transition-colors flex items-center gap-2 group"
                >
                  <span className="w-0 group-hover:w-2 h-0.5 bg-cyan-400 transition-all"></span>
                  Trang Chủ
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigate('reviews')} 
                  className="text-gray-400 hover:text-cyan-400 transition-colors flex items-center gap-2 group"
                >
                  <span className="w-0 group-hover:w-2 h-0.5 bg-cyan-400 transition-all"></span>
                  Đánh Giá
                </button>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors flex items-center gap-2 group">
                  <span className="w-0 group-hover:w-2 h-0.5 bg-cyan-400 transition-all"></span>
                  Khuyến Mãi
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors flex items-center gap-2 group">
                  <span className="w-0 group-hover:w-2 h-0.5 bg-cyan-400 transition-all"></span>
                  Blog Gaming
                </a>
              </li>
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6 flex items-center gap-2">
              <Zap className="h-5 w-5 text-cyan-400" />
              Sản Phẩm
            </h4>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors flex items-center gap-2 group">
                  <span className="w-0 group-hover:w-2 h-0.5 bg-cyan-400 transition-all"></span>
                  Xe Đua Gaming
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors flex items-center gap-2 group">
                  <span className="w-0 group-hover:w-2 h-0.5 bg-cyan-400 transition-all"></span>
                  Xe Địa Hình
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors flex items-center gap-2 group">
                  <span className="w-0 group-hover:w-2 h-0.5 bg-cyan-400 transition-all"></span>
                  Xe Điện E-Bike
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors flex items-center gap-2 group">
                  <span className="w-0 group-hover:w-2 h-0.5 bg-cyan-400 transition-all"></span>
                  Xe BMX
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors flex items-center gap-2 group">
                  <span className="w-0 group-hover:w-2 h-0.5 bg-cyan-400 transition-all"></span>
                  Phụ Kiện Gaming
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6 flex items-center gap-2">
              <Zap className="h-5 w-5 text-cyan-400" />
              Liên Hệ
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-gray-400 group hover:text-cyan-400 transition-colors">
                <MapPin className="h-5 w-5 text-cyan-400 flex-shrink-0 mt-1" />
                <span>123 Gaming Street, Quận 1, TP.HCM, Việt Nam</span>
              </li>
              <li className="flex items-center gap-3 text-gray-400 group hover:text-cyan-400 transition-colors">
                <Phone className="h-5 w-5 text-cyan-400" />
                <span>1900-BIKE (2453)</span>
              </li>
              <li className="flex items-center gap-3 text-gray-400 group hover:text-cyan-400 transition-colors">
                <Mail className="h-5 w-5 text-cyan-400" />
                <span>info@cyberbike.vn</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t-2 border-cyan-500/20 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm text-center md:text-left">
              © 2026 CyberBike Gaming Edition. 
              <span className="text-cyan-400 font-semibold"> Level Up Your Ride!</span>
            </p>
            <div className="flex gap-6 text-sm">
              <a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors">
                Chính Sách Bảo Mật
              </a>
              <a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors">
                Điều Khoản
              </a>
              <a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors">
                Chính Sách Đổi Trả
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom glow effect */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent"></div>
    </footer>
  );
}

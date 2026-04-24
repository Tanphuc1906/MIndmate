import { Card, CardContent, CardHeader, CardTitle } from "@/app/components/ui/card";
import { Badge } from "@/app/components/ui/badge";
import { Button } from "@/app/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/app/components/ui/dialog";
import { Bike, ShoppingCart, Star, Zap, TrendingUp, Shield, Heart, Check, ArrowRight } from "lucide-react";
import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback";
import { useState } from "react";

interface ProductsPageProps {
  onAddToCart: () => void;
}

const bikeCategories = [
  {
    id: 1,
    name: "XE ĐUA",
    description: "Racing Bikes",
    image: "https://images.unsplash.com/photo-1773291933807-1b109d528694?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyYWNpbmclMjBiaWN5Y2xlJTIwbmVvbnxlbnwxfHx8fDE3NzQ2MTA2MTd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    count: 24,
    icon: Zap,
    color: "from-cyan-500 to-blue-500",
  },
  {
    id: 2,
    name: "XE ĐỊA HÌNH",
    description: "Mountain Bikes",
    image: "https://images.unsplash.com/photo-1664350656247-0ad0309bc588?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3VudGFpbiUyMGJpa2UlMjBwcm9mZXNzaW9uYWx8ZW58MXx8fHwxNzc0NTk4NDMwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    count: 18,
    icon: TrendingUp,
    color: "from-green-500 to-emerald-500",
  },
  {
    id: 3,
    name: "XE ĐIỆN",
    description: "E-Bikes",
    image: "https://images.unsplash.com/photo-1736413988047-8086b6592096?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVjdHJpYyUyMGJpa2UlMjBtb2Rlcm58ZW58MXx8fHwxNzc0NTEwNzYyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    count: 12,
    icon: Zap,
    color: "from-purple-500 to-pink-500",
  },
  {
    id: 4,
    name: "XE BMX",
    description: "Street & Trick",
    image: "https://images.unsplash.com/photo-1630483264540-474d1103d33d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibXglMjBiaWtlJTIwdXJiYW58ZW58MXx8fHwxNzc0NjEwNjE5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    count: 15,
    icon: Shield,
    color: "from-orange-500 to-red-500",
  },
];

const featuredBikes = [
  {
    id: 1,
    name: "CyberSpeed Pro X1",
    category: "Xe Đua",
    price: 25990000,
    oldPrice: 29990000,
    image: "https://images.unsplash.com/photo-1773291933807-1b109d528694?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyYWNpbmclMjBiaWN5Y2xlJTIwbmVvbnxlbnwxfHx8fDE3NzQ2MTA2MTd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    rating: 4.9,
    reviews: 328,
    specs: {
      frame: "Carbon Fiber Ultra-Light",
      gears: "Shimano Ultegra 12-speed",
      brakes: "Hydraulic Disc Pro",
      weight: "7.2 kg",
    },
    features: ["Khung carbon siêu nhẹ", "Hệ thống phanh thủy lực", "Bánh xe aerodynamic", "LED lighting system"],
    colors: ["Cyber Blue", "Neon Green", "Matrix Black"],
    inStock: true,
    bestSeller: true,
    tag: "HOT",
  },
  {
    id: 2,
    name: "Mountain Dominator GTX",
    category: "Xe Địa Hình",
    price: 18990000,
    oldPrice: null,
    image: "https://images.unsplash.com/photo-1664350656247-0ad0309bc588?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3VudGFpbiUyMGJpa2UlMjBwcm9mZXNzaW9uYWx8ZW58MXx8fHwxNzc0NTk4NDMwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    rating: 4.8,
    reviews: 245,
    specs: {
      frame: "Aluminum Alloy Pro",
      gears: "SRAM GX Eagle 12-speed",
      brakes: "4-Piston Hydraulic",
      weight: "13.5 kg",
    },
    features: ["Phuộc khí 120mm", "Lốp tubeless ready", "Dropper post", "Địa hình extreme"],
    colors: ["Forest Green", "Desert Tan", "Night Black"],
    inStock: true,
    bestSeller: true,
    tag: "NEW",
  },
  {
    id: 3,
    name: "E-Thunder 5000",
    category: "Xe Điện",
    price: 45990000,
    oldPrice: 52990000,
    image: "https://images.unsplash.com/photo-1736413988047-8086b6592096?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVjdHJpYyUyMGJpa2UlMjBtb2Rlcm58ZW58MXx8fHwxNzc0NTEwNzYyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    rating: 4.7,
    reviews: 189,
    specs: {
      frame: "Carbon E-Frame",
      gears: "Bosch Performance CX",
      brakes: "Magura MT7 Disc",
      weight: "19.8 kg",
    },
    features: ["Motor 750W", "Pin 625Wh", "Tầm xa 150km", "Display LCD smart"],
    colors: ["Electric Blue", "Plasma Purple"],
    inStock: true,
    bestSeller: false,
    tag: "SALE",
  },
  {
    id: 4,
    name: "Urban Cruiser V2",
    category: "Xe Đua",
    price: 15990000,
    oldPrice: null,
    image: "https://images.unsplash.com/photo-1695808403856-2147ee07b715?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyb2FkJTIwYmlrZSUyMGN5Y2xpc3R8ZW58MXx8fHwxNzc0NjEwNjE5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    rating: 4.6,
    reviews: 156,
    specs: {
      frame: "Aluminum Sport Frame",
      gears: "Shimano 105 11-speed",
      brakes: "Dual Pivot Caliper",
      weight: "9.5 kg",
    },
    features: ["Thiết kế urban", "Phanh carbon", "Phản quang LED", "Gọn nhẹ"],
    colors: ["City White", "Night Black", "Sunset Orange"],
    inStock: true,
    bestSeller: false,
    tag: null,
  },
  {
    id: 5,
    name: "BMX Stunt Master",
    category: "Xe BMX",
    price: 8990000,
    oldPrice: 10990000,
    image: "https://images.unsplash.com/photo-1630483264540-474d1103d33d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibXglMjBiaWtlJTIwdXJiYW58ZW58MXx8fHwxNzc0NjEwNjE5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    rating: 4.5,
    reviews: 98,
    specs: {
      frame: "Chromoly Steel",
      gears: "Single Speed",
      brakes: "U-Brake System",
      weight: "11.2 kg",
    },
    features: ["Khung thép chromoly", "Pegs chống trượt", "Gyro brake", "Street ready"],
    colors: ["Toxic Green", "Blood Red", "Stealth Black"],
    inStock: true,
    bestSeller: false,
    tag: "SALE",
  },
  {
    id: 6,
    name: "Road Racer Elite",
    category: "Xe Đua",
    price: 32990000,
    oldPrice: null,
    image: "https://images.unsplash.com/photo-1529939828339-56039bb75a63?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBiaWN5Y2xlJTIwc2hvcHxlbnwxfHx8fDE3NzQ2MTA2MTd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    rating: 4.9,
    reviews: 412,
    specs: {
      frame: "T1000 Carbon",
      gears: "Shimano Dura-Ace 12-speed",
      brakes: "Disc Brake Pro",
      weight: "6.8 kg",
    },
    features: ["Siêu nhẹ 6.8kg", "Aerodynamic design", "Electronic shifting", "Pro racing"],
    colors: ["Racing Red", "Champion Gold", "Stealth Carbon"],
    inStock: true,
    bestSeller: true,
    tag: "HOT",
  },
];

const accessories = [
  {
    id: 1,
    name: "Gaming Helmet Pro",
    category: "Bảo Hộ",
    price: 2490000,
    image: "https://images.unsplash.com/photo-1598637992690-f9360aa2f7d8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiaWN5Y2xlJTIwaGVsbWV0JTIwc2FmZXR5fGVufDF8fHx8MTc3NDYxMDYxOXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    rating: 4.8,
    description: "Mũ bảo hiểm cao cấp với LED lighting & MIPS technology",
  },
  {
    id: 2,
    name: "Smart Bike Lock",
    category: "Bảo Mật",
    price: 1890000,
    image: "https://images.unsplash.com/photo-1766979423674-2ff5aa8a9e06?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiaWtlJTIwbG9jayUyMHNlY3VyaXR5fGVufDF8fHx8MTc3NDYxMDYyMXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    rating: 4.9,
    description: "Khóa thông minh với fingerprint & app control",
  },
  {
    id: 3,
    name: "LED Light Set",
    category: "Đèn",
    price: 890000,
    image: "https://images.unsplash.com/photo-1599701071882-ff2632e6a66d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiaWN5Y2xlJTIwbGlnaHRzJTIwbmlnaHR8ZW58MXx8fHwxNzc0NjEwNjIxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    rating: 4.7,
    description: "Bộ đèn LED RGB với 16 chế độ sáng, chống nước IPX6",
  },
  {
    id: 4,
    name: "Pro Cycling Shoes",
    category: "Giày",
    price: 3290000,
    image: "https://images.unsplash.com/photo-1753516277517-edccaf4205fb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjeWNsaW5nJTIwc2hvZXMlMjBwcm9mZXNzaW9uYWx8ZW58MXx8fHwxNzc0NjEwNjIwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    rating: 4.8,
    description: "Giày đạp xe carbon với BOA system, thoáng khí",
  },
  {
    id: 5,
    name: "Bike Pump Pro",
    category: "Công Cụ",
    price: 690000,
    image: "https://images.unsplash.com/photo-1669024537138-65d05ede8aae?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiaWtlJTIwcHVtcCUyMHRvb2xzfGVufDF8fHx8MTc3NDYxMDYyMXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    rating: 4.6,
    description: "Bơm xe đạp mini với đồng hồ đo áp suất chính xác",
  },
  {
    id: 6,
    name: "Bike Gear Set",
    category: "Phụ Kiện",
    price: 1290000,
    image: "https://images.unsplash.com/photo-1749087631368-1085d100564c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiaWtlJTIwYWNjZXNzb3JpZXMlMjBnZWFyfGVufDF8fHx8MTc3NDUxOTEzM3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    rating: 4.5,
    description: "Bộ phụ kiện đầy đủ: bình nước, giá để, đồng hồ GPS",
  },
];

export function ProductsPage({ onAddToCart }: ProductsPageProps) {
  const [selectedBike, setSelectedBike] = useState<typeof featuredBikes[0] | null>(null);
  const [selectedAccessory, setSelectedAccessory] = useState<typeof accessories[0] | null>(null);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(price);
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="relative h-[600px] overflow-hidden">
        <div className="absolute inset-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1721432994083-1bd644725523?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjeWNsaW5nJTIwbmVvbiUyMGNpdHklMjBuaWdodHxlbnwxfHx8fDE3NzQ2MTA2MjF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Hero"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0f]/60 via-[#0a0a0f]/80 to-[#0a0a0f]"></div>
        </div>
        
        {/* Neon glow effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 via-transparent to-purple-500/10 animate-pulse"></div>
        
        <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center">
          <div className="max-w-3xl">
            <div className="mb-6 inline-flex items-center gap-2 bg-cyan-500/10 border border-cyan-500/30 rounded-full px-6 py-2">
              <Zap className="h-5 w-5 text-cyan-400" />
              <span className="text-cyan-400 font-semibold tracking-wide">BÁN XE ĐẠP GAMING CHUYÊN NGHIỆP</span>
            </div>
            
            <h1 className="text-6xl md:text-7xl font-bold mb-6">
              <span className="text-white">LEVEL UP</span><br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 animate-pulse">
                YOUR RIDE
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl mb-8 text-gray-300">
              Xe đạp gaming cao cấp với công nghệ hiện đại, thiết kế cyberpunk. 
              <span className="text-cyan-400 font-semibold"> Miễn phí giao hàng toàn quốc!</span>
            </p>
            
            <div className="flex flex-wrap gap-4">
              <Button 
                size="lg" 
                className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-black font-bold text-lg px-8 py-6 shadow-2xl shadow-cyan-500/50 hover:shadow-cyan-500/70 transition-all hover:scale-105"
              >
                <ShoppingCart className="mr-2 h-6 w-6" />
                Mua Ngay
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                className="border-2 border-cyan-500/50 text-cyan-400 hover:bg-cyan-500/10 hover:border-cyan-400 text-lg px-8 py-6 font-semibold transition-all hover:scale-105"
              >
                Xem Catalog
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Categories Section */}
      <section className="py-20 relative">
        {/* Glowing background */}
        <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/5 to-transparent pointer-events-none"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4">
              <span className="text-white">DANH MỤC </span>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">XE ĐẠP</span>
            </h2>
            <p className="text-xl text-gray-400">Chọn loại xe phù hợp với phong cách của bạn</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {bikeCategories.map((category) => {
              const Icon = category.icon;
              return (
                <Card 
                  key={category.id} 
                  className="group relative overflow-hidden bg-gray-900/50 border-2 border-cyan-500/20 hover:border-cyan-500 transition-all duration-300 cursor-pointer hover:shadow-2xl hover:shadow-cyan-500/20 hover:-translate-y-2"
                >
                  {/* Background glow */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-0 group-hover:opacity-10 transition-opacity`}></div>
                  
                  <div className="relative h-48 overflow-hidden">
                    <ImageWithFallback
                      src={category.image}
                      alt={category.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/50 to-transparent"></div>
                    
                    <div className="absolute bottom-4 left-4">
                      <Icon className={`h-10 w-10 mb-2 text-transparent bg-clip-text bg-gradient-to-r ${category.color}`} />
                      <h3 className="text-2xl font-bold text-white tracking-wider">{category.name}</h3>
                      <p className="text-sm text-cyan-400">{category.description}</p>
                    </div>
                  </div>
                  
                  <CardContent className="pt-4 bg-gray-900/80 backdrop-blur-sm">
                    <div className="flex items-center justify-between">
                      <span className="text-gray-400">{category.count} sản phẩm</span>
                      <Badge className={`bg-gradient-to-r ${category.color} text-black font-bold hover:scale-105 transition-transform`}>
                        Xem Ngay
                      </Badge>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Bikes Section */}
      <section className="py-20 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">XE NỔI BẬT</span>
            </h2>
            <p className="text-xl text-gray-400">Những mẫu xe đạp gaming bán chạy nhất</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredBikes.map((bike) => (
              <Card 
                key={bike.id} 
                className="group relative overflow-hidden bg-gray-900/50 border-2 border-cyan-500/20 hover:border-cyan-500 transition-all duration-300 hover:shadow-2xl hover:shadow-cyan-500/20"
              >
                {/* Tag badges */}
                <div className="absolute top-3 left-3 z-10 flex gap-2">
                  {bike.bestSeller && (
                    <Badge className="bg-gradient-to-r from-yellow-500 to-orange-500 text-black font-bold shadow-lg">
                      <Star className="h-3 w-3 mr-1 fill-current" />
                      BEST SELLER
                    </Badge>
                  )}
                  {bike.tag && (
                    <Badge className={`font-bold shadow-lg ${
                      bike.tag === 'HOT' ? 'bg-gradient-to-r from-red-500 to-pink-500' :
                      bike.tag === 'NEW' ? 'bg-gradient-to-r from-green-500 to-emerald-500' :
                      'bg-gradient-to-r from-purple-500 to-blue-500'
                    } text-white`}>
                      {bike.tag}
                    </Badge>
                  )}
                </div>

                <div className="relative h-64 overflow-hidden">
                  <ImageWithFallback
                    src={bike.image}
                    alt={bike.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent"></div>
                  
                  <Button
                    size="icon"
                    variant="secondary"
                    className="absolute top-3 right-3 rounded-full bg-gray-900/80 hover:bg-cyan-500 border border-cyan-500/50 group/heart"
                  >
                    <Heart className="h-4 w-4 text-cyan-400 group-hover/heart:fill-current group-hover/heart:text-white transition-all" />
                  </Button>
                </div>

                <CardHeader className="bg-gray-900/80 backdrop-blur-sm">
                  <div className="flex items-start justify-between mb-3">
                    <Badge variant="outline" className="border-cyan-500 text-cyan-400 font-semibold">
                      {bike.category}
                    </Badge>
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-yellow-500 text-yellow-500" />
                      <span className="font-bold text-white">{bike.rating}</span>
                      <span className="text-gray-500 text-sm">({bike.reviews})</span>
                    </div>
                  </div>
                  <CardTitle className="text-2xl text-white group-hover:text-cyan-400 transition-colors cursor-pointer">
                    {bike.name}
                  </CardTitle>
                </CardHeader>

                <CardContent className="space-y-4 bg-gray-900/80 backdrop-blur-sm">
                  <div className="flex items-baseline gap-3">
                    <span className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
                      {formatPrice(bike.price)}
                    </span>
                    {bike.oldPrice && (
                      <span className="text-sm text-gray-500 line-through">{formatPrice(bike.oldPrice)}</span>
                    )}
                  </div>

                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2 text-gray-300">
                      <Check className="h-4 w-4 text-cyan-400" />
                      <span>{bike.specs.frame}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-300">
                      <Check className="h-4 w-4 text-cyan-400" />
                      <span>{bike.specs.gears}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-300">
                      <Check className="h-4 w-4 text-cyan-400" />
                      <span>Trọng lượng: {bike.specs.weight}</span>
                    </div>
                  </div>

                  <div className="flex gap-2 pt-2">
                    <Button 
                      className="flex-1 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-black font-bold shadow-lg shadow-cyan-500/30 hover:shadow-cyan-500/50 transition-all"
                      onClick={() => setSelectedBike(bike)}
                    >
                      Chi Tiết
                    </Button>
                    <Button
                      size="icon"
                      className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-400 hover:to-emerald-500 shadow-lg shadow-green-500/30"
                      onClick={onAddToCart}
                    >
                      <ShoppingCart className="h-5 w-5" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Accessories Section */}
      <section className="py-20 relative bg-gray-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4">
              <span className="text-white">PHỤ KIỆN </span>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">GAMING</span>
            </h2>
            <p className="text-xl text-gray-400">Trang bị đầy đủ cho chuyến đi của bạn</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {accessories.map((item) => (
              <Card 
                key={item.id} 
                className="group bg-gray-900/50 border-2 border-purple-500/20 hover:border-purple-500 transition-all hover:shadow-xl hover:shadow-purple-500/20"
              >
                <div className="relative h-48 overflow-hidden">
                  <ImageWithFallback
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent"></div>
                </div>

                <CardHeader className="bg-gray-900/80">
                  <div className="flex items-start justify-between mb-2">
                    <Badge variant="outline" className="border-purple-500 text-purple-400">
                      {item.category}
                    </Badge>
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-yellow-500 text-yellow-500" />
                      <span className="font-semibold text-white">{item.rating}</span>
                    </div>
                  </div>
                  <CardTitle className="text-lg text-white group-hover:text-purple-400 transition-colors">
                    {item.name}
                  </CardTitle>
                </CardHeader>

                <CardContent className="space-y-3 bg-gray-900/80">
                  <p className="text-sm text-gray-400">{item.description}</p>
                  <div className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">
                    {formatPrice(item.price)}
                  </div>
                  <div className="flex gap-2">
                    <Button 
                      className="flex-1 bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-400 hover:to-pink-500 text-white font-bold"
                      onClick={() => setSelectedAccessory(item)}
                    >
                      Chi Tiết
                    </Button>
                    <Button
                      size="icon"
                      className="bg-gray-800 hover:bg-green-600"
                      onClick={onAddToCart}
                    >
                      <ShoppingCart className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Bike Detail Dialog */}
      <Dialog open={!!selectedBike} onOpenChange={(open) => !open && setSelectedBike(null)}>
        <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto bg-gray-950 border-2 border-cyan-500/30 text-white">
          <DialogHeader>
            <DialogTitle className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
              {selectedBike?.name}
            </DialogTitle>
            <DialogDescription className="sr-only">
              Chi tiết sản phẩm xe đạp
            </DialogDescription>
          </DialogHeader>

          <div className="flex flex-wrap gap-3 mb-6">
            <Badge className="bg-gradient-to-r from-cyan-500 to-blue-600 text-black font-bold text-sm px-3 py-1">
              {selectedBike?.category}
            </Badge>
            {selectedBike?.bestSeller && (
              <Badge className="bg-gradient-to-r from-yellow-500 to-orange-500 text-black font-bold">
                <Star className="h-3 w-3 mr-1" />
                Best Seller
              </Badge>
            )}
            <div className="flex items-center gap-2 ml-auto">
              <Star className="h-6 w-6 fill-yellow-500 text-yellow-500" />
              <span className="text-2xl font-bold text-white">{selectedBike?.rating}</span>
              <span className="text-gray-400">({selectedBike?.reviews} đánh giá)</span>
            </div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <div className="relative h-96 overflow-hidden rounded-xl border-2 border-cyan-500/30">
                <ImageWithFallback
                  src={selectedBike?.image || ""}
                  alt={selectedBike?.name || ""}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            
            <div className="space-y-6">
              <div>
                <div className="flex items-baseline gap-4 mb-6">
                  <span className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
                    {selectedBike && formatPrice(selectedBike.price)}
                  </span>
                  {selectedBike?.oldPrice && (
                    <span className="text-2xl text-gray-500 line-through">
                      {formatPrice(selectedBike.oldPrice)}
                    </span>
                  )}
                </div>
              </div>

              <div>
                <h3 className="font-bold text-xl mb-4 flex items-center gap-2 text-cyan-400">
                  <Zap className="h-6 w-6" />
                  Thông Số Kỹ Thuật
                </h3>
                <div className="space-y-3 bg-gray-900/50 p-6 rounded-xl border border-cyan-500/30">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Khung:</span>
                    <span className="font-semibold text-white">{selectedBike?.specs.frame}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Hệ thống truyền động:</span>
                    <span className="font-semibold text-white">{selectedBike?.specs.gears}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Phanh:</span>
                    <span className="font-semibold text-white">{selectedBike?.specs.brakes}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Trọng lượng:</span>
                    <span className="font-semibold text-white">{selectedBike?.specs.weight}</span>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-bold text-xl mb-4 text-cyan-400">Tính Năng Nổi Bật</h3>
                <div className="space-y-3">
                  {selectedBike?.features.map((feature, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <Check className="h-6 w-6 text-cyan-400 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-300 text-lg">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-bold text-xl mb-4 text-cyan-400">Màu Sắc</h3>
                <div className="flex gap-3">
                  {selectedBike?.colors.map((color, index) => (
                    <Badge key={index} variant="outline" className="border-cyan-500 text-cyan-400 text-base px-4 py-2">
                      {color}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="flex gap-4 pt-6">
                <Button 
                  className="flex-1 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-black font-bold text-lg py-6 shadow-2xl shadow-cyan-500/50"
                  size="lg"
                  onClick={onAddToCart}
                >
                  <ShoppingCart className="mr-3 h-6 w-6" />
                  Thêm Vào Giỏ
                </Button>
                <Button 
                  variant="outline" 
                  size="lg"
                  className="border-2 border-cyan-500 text-cyan-400 hover:bg-cyan-500/10 py-6"
                >
                  <Heart className="h-6 w-6" />
                </Button>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Accessory Detail Dialog */}
      <Dialog open={!!selectedAccessory} onOpenChange={(open) => !open && setSelectedAccessory(null)}>
        <DialogContent className="max-w-3xl bg-gray-950 border-2 border-purple-500/30 text-white">
          <DialogHeader>
            <DialogTitle className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">
              {selectedAccessory?.name}
            </DialogTitle>
            <DialogDescription className="sr-only">
              Chi tiết phụ kiện
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-6">
            <div className="relative h-80 overflow-hidden rounded-xl border-2 border-purple-500/30">
              <ImageWithFallback
                src={selectedAccessory?.image || ""}
                alt={selectedAccessory?.name || ""}
                className="w-full h-full object-cover"
              />
            </div>
            
            <div className="space-y-4">
              <Badge className="bg-gradient-to-r from-purple-500 to-pink-600 text-white font-bold">
                {selectedAccessory?.category}
              </Badge>

              <p className="text-gray-300 text-lg leading-relaxed">{selectedAccessory?.description}</p>
              
              <div className="flex items-center gap-2">
                <Star className="h-6 w-6 fill-yellow-500 text-yellow-500" />
                <span className="text-2xl font-bold text-white">{selectedAccessory?.rating}</span>
                <span className="text-gray-400">/ 5.0</span>
              </div>

              <div className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">
                {selectedAccessory && formatPrice(selectedAccessory.price)}
              </div>

              <div className="flex gap-4 pt-4">
                <Button 
                  className="flex-1 bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-400 hover:to-pink-500 text-white font-bold text-lg py-6 shadow-2xl shadow-purple-500/50"
                  size="lg"
                  onClick={onAddToCart}
                >
                  <ShoppingCart className="mr-3 h-6 w-6" />
                  Thêm Vào Giỏ
                </Button>
                <Button 
                  variant="outline" 
                  size="lg"
                  className="border-2 border-purple-500 text-purple-400 hover:bg-purple-500/10 py-6"
                >
                  <Heart className="h-6 w-6" />
                </Button>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

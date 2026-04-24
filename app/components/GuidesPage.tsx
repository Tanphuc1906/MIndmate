import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/app/components/ui/card";
import { Badge } from "@/app/components/ui/badge";
import { Button } from "@/app/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/app/components/ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/app/components/ui/dialog";
import { BookOpen, Sword, Map, Trophy, Target, Shield, CheckCircle2, MapPin } from "lucide-react";
import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback";
import { useState } from "react";

const games = [
  {
    id: 1,
    title: "Assassin's Creed Mirage",
    location: "Baghdad, 9th Century",
    year: 2023,
    image: "https://images.unsplash.com/photo-1583339793403-3d9b001b6008?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    missions: 25,
    weapons: 45,
    collectibles: 120,
  },
  {
    id: 2,
    title: "Assassin's Creed Valhalla",
    location: "England & Norway",
    year: 2020,
    image: "https://images.unsplash.com/photo-1704430368686-4007d9b46c68?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbmNpZW50JTIwYXJjaGl0ZWN0dXJlJTIwcm9vZnRvcHxlbnwxfHx8fDE3Njg3OTc0MTZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    missions: 45,
    weapons: 78,
    collectibles: 234,
  },
  {
    id: 3,
    title: "Assassin's Creed Odyssey",
    location: "Ancient Greece",
    year: 2018,
    image: "https://images.unsplash.com/photo-1757083840090-17a7bfca08c0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpZXZhbCUyMHdlYXBvbnMlMjBzd29yZHxlbnwxfHx8fDE3Njg3OTc0MTd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    missions: 52,
    weapons: 92,
    collectibles: 189,
  },
  {
    id: 4,
    title: "Assassin's Creed Origins",
    location: "Ancient Egypt",
    year: 2017,
    image: "https://images.unsplash.com/photo-1569577976786-b530a0510682?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYXJrb3VyJTIwdXJiYW58ZW58MXx8fHwxNzY4Nzk3NDE3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    missions: 38,
    weapons: 65,
    collectibles: 156,
  },
  {
    id: 5,
    title: "Assassin's Creed Syndicate",
    location: "Victorian London",
    year: 2015,
    image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    missions: 35,
    weapons: 52,
    collectibles: 145,
  },
  {
    id: 6,
    title: "Assassin's Creed Unity",
    location: "Paris, France",
    year: 2014,
    image: "https://images.unsplash.com/photo-1657954563624-25c38c199f3b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhc3Nhc3NpbiUyMG1lZGlldmFsJTIwY2l0eXxlbnwxfHx8fDE3Njg3OTc0MTZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    missions: 42,
    weapons: 58,
    collectibles: 198,
  },
  {
    id: 7,
    title: "Assassin's Creed Rogue",
    location: "North Atlantic, 18th Century",
    year: 2014,
    image: "https://images.unsplash.com/photo-1564415315949-7a0c4c73aab4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    missions: 30,
    weapons: 48,
    collectibles: 132,
  },
  {
    id: 8,
    title: "Assassin's Creed IV: Black Flag",
    location: "Caribbean, 18th Century",
    year: 2013,
    image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    missions: 40,
    weapons: 55,
    collectibles: 178,
  },
  {
    id: 9,
    title: "Assassin's Creed III",
    location: "Colonial America",
    year: 2012,
    image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    missions: 38,
    weapons: 50,
    collectibles: 165,
  },
  {
    id: 10,
    title: "Assassin's Creed Revelations",
    location: "Constantinople, 16th Century",
    year: 2011,
    image: "https://images.unsplash.com/photo-1541432901042-2d8bd64b4a9b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    missions: 32,
    weapons: 42,
    collectibles: 138,
  },
  {
    id: 11,
    title: "Assassin's Creed Brotherhood",
    location: "Rome, Renaissance",
    year: 2010,
    image: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    missions: 35,
    weapons: 45,
    collectibles: 156,
  },
  {
    id: 12,
    title: "Assassin's Creed II",
    location: "Renaissance Italy",
    year: 2009,
    image: "https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    missions: 34,
    weapons: 40,
    collectibles: 142,
  },
  {
    id: 13,
    title: "Assassin's Creed",
    location: "Holy Land, 12th Century",
    year: 2007,
    image: "https://images.unsplash.com/photo-1583339793403-3d9b001b6008?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    missions: 28,
    weapons: 35,
    collectibles: 110,
  },
];

const missionGuides = [
  {
    id: 1,
    game: "AC Valhalla",
    mission: "The Siege of Paris - Main Story",
    difficulty: "Hard",
    rewards: "Legendary Sword, 5000 XP",
    steps: 12,
    detailedSteps: [
      { step: 1, title: "Đến thành Paris", description: "Di chuyển đến cổng chính của thành Paris và gặp Charles the Fat" },
      { step: 2, title: "Trinh sát thành lũy", description: "Leo lên tháp canh và đánh dấu 5 vị trí chiến lược" },
      { step: 3, title: "Tập hợp quân đội", description: "Tìm và tập hợp 20 chiến binh Viking từ các trại" },
      { step: 4, title: "Phá hủy cổng thành", description: "Sử dụng búa phá thành để phá hủy cổng chính" },
      { step: 5, title: "Xâm nhập thành nội", description: "Tiêu diệt 15 lính gác và mở cổng cho quân đội" },
      { step: 6, title: "Tiến đến điện thờ", description: "Di chuyển qua khu chợ và tránh tuần tra" },
      { step: 7, title: "Boss fight: Tướng Frankish", description: "Chiến đấu với tướng chỉ huy, chú ý né tránh đòn nặng" },
      { step: 8, title: "Giải cứu con tin", description: "Mở khóa phòng giam và giải cứu 3 con tin" },
      { step: 9, title: "Rút lui an toàn", description: "Thoát khỏi thành qua đường hầm bí mật" },
      { step: 10, title: "Phục kích quân tiếp viện", description: "Chuẩn bị bẫy và phục kích 25 kỵ binh địch" },
      { step: 11, title: "Đàm phán hoà ước", description: "Gặp Charles và đàm phán điều khoản hoà bình" },
      { step: 12, title: "Nhận phần thưởng", description: "Quay về trại và nhận Legendary Sword từ kho báu" },
    ],
    location: "Paris, Francia",
    recommendedLevel: 280,
  },
  {
    id: 2,
    game: "AC Odyssey",
    mission: "The Cult of Kosmos - Final Chapter",
    difficulty: "Very Hard",
    rewards: "Legendary Armor Set, 8000 XP",
    steps: 15,
    detailedSteps: [
      { step: 1, title: "Tìm manh mối cuối cùng", description: "Thu thập 3 mảnh ghép từ các thành viên Cult đã hạ" },
      { step: 2, title: "Giải mã vị trí", description: "Sử dụng bản đồ cổ để tìm hang động bí mật" },
      { step: 3, title: "Xâm nhập hang động", description: "Lặn xuống biển sâu 50m và tìm lối vào ẩn" },
      { step: 4, title: "Vượt qua bẫy cơ quan", description: "Giải 4 câu đố cơ quan cổ đại" },
      { step: 5, title: "Đối đầu các vệ sĩ", description: "Chiến đấu với 8 vệ sĩ tinh nhuệ cấp 50" },
      { step: 6, title: "Khám phá phòng họp", description: "Điều tra phòng họp và tìm danh sách thành viên" },
      { step: 7, title: "Boss: The Ghost of Kosmos", description: "Chiến đấu với lãnh đạo Cult, sử dụng kỹ năng né tránh" },
      { step: 8, title: "Lựa chọn quan trọng", description: "Quyết định số phận của The Ghost" },
      { step: 9, title: "Phá hủy biểu tượng", description: "Phá hủy 5 biểu tượng Cult trong hang động" },
      { step: 10, title: "Giải cứu tù nhân", description: "Mở khóa 6 phòng giam và giải cứu nạn nhân" },
      { step: 11, title: "Thu thập tài liệu", description: "Lấy 10 cuộn giấy chứa bí mật Cult" },
      { step: 12, title: "Thoát khỏi hang", description: "Chạy thoát khỏi hang đang sụp đổ trong 3 phút" },
      { step: 13, title: "Gặp Herodotos", description: "Trở về Athens và báo cáo cho Herodotos" },
      { step: 14, title: "Tiêu diệt tàn dư", description: "Tiêu diệt 5 thành viên Cult còn sót lại" },
      { step: 15, title: "Hoàn thành và nhận thưởng", description: "Nhận Legendary Armor Set từ kho báu Isu" },
    ],
    location: "Messenia, Ancient Greece",
    recommendedLevel: 50,
  },
  {
    id: 3,
    game: "AC Origins",
    mission: "The Hidden Ones - DLC Quest",
    difficulty: "Medium",
    rewards: "Hidden Blade Upgrade, 3000 XP",
    steps: 8,
    detailedSteps: [
      { step: 1, title: "Gặp The Hidden Ones", description: "Đến Sinai và gặp nhóm Hidden Ones tại trại bí mật" },
      { step: 2, title: "Điều tra pháo đài La Mã", description: "Trinh sát pháo đài và đánh dấu 3 mục tiêu" },
      { step: 3, title: "Giải phóng làng", description: "Tiêu diệt 20 lính La Mã đang áp bức dân làng" },
      { step: 4, title: "Ám sát tướng La Mã", description: "Lén lút xâm nhập và ám sát Rufio" },
      { step: 5, title: "Phá hủy vũ khí", description: "Đốt 5 kho vũ khí của quân La Mã" },
      { step: 6, title: "Giải cứu đồng minh", description: "Giải cứu 4 thành viên Hidden Ones bị bắt" },
      { step: 7, title: "Boss: The Lizard", description: "Chiến đấu với The Lizard tại đền cổ" },
      { step: 8, title: "Nhận nâng cấp", description: "Nhận Hidden Blade Upgrade từ Bayek's mentor" },
    ],
    location: "Sinai Peninsula",
    recommendedLevel: 40,
  },
  {
    id: 4,
    game: "AC Valhalla",
    mission: "Wrath of the Druids - Mystery Quest",
    difficulty: "Medium",
    rewards: "Druid Armor, 4000 XP",
    steps: 10,
    detailedSteps: [
      { step: 1, title: "Đến Ireland", description: "Du hành đến Ireland và gặp Barid mac Ímair" },
      { step: 2, title: "Điều tra Children of Danu", description: "Thu thập manh mối về tổ chức bí ẩn" },
      { step: 3, title: "Khám phá khu rừng linh thiêng", description: "Tìm 5 vị trí nghi lễ của Druid" },
      { step: 4, title: "Chiến đấu với Druid warriors", description: "Đánh bại 12 chiến binh Druid" },
      { step: 5, title: "Giải mã biểu tượng cổ", description: "Giải 3 câu đố dựa trên biểu tượng Celtic" },
      { step: 6, title: "Xâm nhập trại Druid", description: "Lén vào trại chính mà không bị phát hiện" },
      { step: 7, title: "Ngăn chặn nghi lễ", description: "Phá vỡ nghi lễ triệu hồi và cứu 5 tế vật" },
      { step: 8, title: "Boss: The Oak", description: "Đối đầu với lãnh đạo Children of Danu" },
      { step: 9, title: "Phá hủy trụ sở", description: "Đốt trụ sở chính của Children of Danu" },
      { step: 10, title: "Nhận Druid Armor", description: "Nhận bộ giáp từ kho báu bí mật" },
    ],
    location: "Dublin, Ireland",
    recommendedLevel: 55,
  },
  {
    id: 5,
    game: "AC Mirage",
    mission: "The Master Assassin's Trial",
    difficulty: "Hard",
    rewards: "Master Assassin Outfit, 6000 XP",
    steps: 10,
    detailedSteps: [
      { step: 1, title: "Gặp Mentor", description: "Đến trụ sở Hidden Ones tại Baghdad" },
      { step: 2, title: "Thử thách ám sát", description: "Ám sát 3 mục tiêu mà không bị phát hiện" },
      { step: 3, title: "Thử thách parkour", description: "Hoàn thành đường chạy trên mái nhà trong 5 phút" },
      { step: 4, title: "Thử thách stealth", description: "Vượt qua khu vực canh gác mà không giết ai" },
      { step: 5, title: "Thử thách combat", description: "Đánh bại 15 đối thủ trong đấu trường" },
      { step: 6, title: "Thử thách trí tuệ", description: "Giải 5 câu đố logic của Mentor" },
      { step: 7, title: "Nhiệm vụ cuối", description: "Xâm nhập cung điện và lấy ấn tín" },
      { step: 8, title: "Boss: Master Guard", description: "Chiến đấu với vệ sĩ trưởng cung điện" },
      { step: 9, title: "Trở về trụ sở", description: "Thoát cung điện và về trụ sở an toàn" },
      { step: 10, title: "Lễ phong Master", description: "Nhận danh hiệu Master Assassin và trang phục" },
    ],
    location: "Baghdad",
    recommendedLevel: 35,
  },
  {
    id: 6,
    game: "AC Unity",
    mission: "The Fall of Robespierre",
    difficulty: "Very Hard",
    rewards: "Sans-Culottes Coat, 7000 XP",
    steps: 13,
    detailedSteps: [
      { step: 1, title: "Gặp Élise", description: "Gặp Élise tại cầu Pont Neuf để lên kế hoạch" },
      { step: 2, title: "Trinh sát Hôtel de Ville", description: "Đánh dấu 8 lối vào và lối thoát" },
      { step: 3, title: "Tập hợp đồng minh", description: "Chiêu mộ 10 Assassins cho nhiệm vụ" },
      { step: 4, title: "Xâm nhập từ mái", description: "Leo lên mái và vào qua cửa sổ tầng 3" },
      { step: 5, title: "Vượt qua vệ sĩ", description: "Ám sát hoặc né tránh 25 vệ sĩ tinh nhuệ" },
      { step: 6, title: "Tìm Robespierre", description: "Tìm kiếm Robespierre trong hội trường" },
      { step: 7, title: "Đuổi theo Robespierre", description: "Parkour qua Paris để đuổi theo" },
      { step: 8, title: "Chiến đấu quân ủng hộ", description: "Đánh bại 30 quân ủng hộ Robespierre" },
      { step: 9, title: "Bao vây tòa nhà", description: "Phong tỏa tất cả lối thoát" },
      { step: 10, title: "Boss: Robespierre's Guard", description: "Đối đầu với vệ sĩ trưởng" },
      { step: 11, title: "Quyết định cuối", description: "Lựa chọn số phận của Robespierre" },
      { step: 12, title: "Thoát khỏi bạo loạn", description: "Chạy thoát khỏi đám đông bạo loạn" },
      { step: 13, title: "Hoàn thành", description: "Gặp Élise và nhận Sans-Culottes Coat" },
    ],
    location: "Paris, France",
    recommendedLevel: 5,
  },
];

const weaponLocations = [
  {
    id: 1,
    game: "AC Valhalla",
    weapon: "Excalibur (Legendary Sword)",
    location: "Stonehenge, England",
    requirements: "Collect 11 Treasures of Britain",
    type: "Legendary",
    detailedGuide: [
      "Thu thập 11 Treasures of Britain từ các hang động khác nhau",
      "Đến Stonehenge ở khu vực Hamtunscire",
      "Cắm 11 thanh kiếm vào bệ đá theo thứ tự",
      "Rút Excalibur từ đá giữa lúc nửa đêm",
    ],
    coordinates: "51.1789° N, 1.8262° W",
  },
  {
    id: 2,
    game: "AC Odyssey",
    weapon: "Poseidon's Trident (Legendary Spear)",
    location: "Underwater Cave, Messenia",
    requirements: "Complete Atlantis Quest Line",
    type: "Legendary",
    detailedGuide: [
      "Hoàn thành toàn bộ Atlantis Quest Line",
      "Lặn xuống hang động dưới biển ở Messenia",
      "Giải câu đố cơ quan Isu trong hang",
      "Đánh bại Guardian of Atlantis",
      "Lấy Poseidon's Trident từ bệ thờ",
    ],
    coordinates: "36.8° N, 21.9° E",
  },
  {
    id: 3,
    game: "AC Origins",
    weapon: "Serqet's Carapace (Legendary Shield)",
    location: "Temple of Serqet, Sinai",
    requirements: "Level 40+, Complete Side Quest",
    type: "Legendary",
    detailedGuide: [
      "Đạt level 40 trở lên",
      "Nhận side quest 'Serqet's Curse' từ làng Sinai",
      "Đi đến Temple of Serqet ở sa mạc Sinai",
      "Tiêu diệt Giant Scorpion boss (level 42)",
      "Thu Serqet's Carapace từ rương phía sau đền",
    ],
    coordinates: "30.5° N, 33.9° E",
  },
  {
    id: 4,
    game: "AC Valhalla",
    weapon: "Mjolnir (Mythical Hammer)",
    location: "Hordafylke, Norway",
    requirements: "Complete Thor's Armor Set",
    type: "Mythical",
    detailedGuide: [
      "Thu thập 5 món Thor's Armor: Helmet, Chest, Gauntlets, Pants, Cape",
      "Đến Hordafylke, Norway (khu vực cuối game)",
      "Tìm hang động có biểu tượng sét",
      "Giải câu đố điện từ",
      "Nâng Mjolnir từ bệ đá (cần full Thor set)",
    ],
    coordinates: "60.8° N, 7.1° E",
  },
  {
    id: 5,
    game: "AC Odyssey",
    weapon: "Achilles' Bow (Epic Bow)",
    location: "Phokis Region, Greece",
    requirements: "Defeat Arena Champion",
    type: "Epic",
    detailedGuide: [
      "Đến Arena ở Pephka, Phokis",
      "Tham gia và thắng 10 trận đấu liên tiếp",
      "Đối đầu với Arena Champion (level 35)",
      "Nhận Achilles' Bow từ giải thưởng",
    ],
    coordinates: "38.4° N, 22.5° E",
  },
  {
    id: 6,
    game: "AC Origins",
    weapon: "Khopesh of Horus (Legendary Sword)",
    location: "Great Pyramid, Giza",
    requirements: "Complete Ancient Mechanism Puzzle",
    type: "Legendary",
    detailedGuide: [
      "Vào Great Pyramid of Khufu ở Giza",
      "Tìm phòng bí mật với cơ quan Isu",
      "Giải puzzle Ancient Mechanism (xoay 4 đá theo thứ tự)",
      "Mở cửa phòng kho báu",
      "Lấy Khopesh of Horus từ quan tài Pharaoh",
    ],
    coordinates: "29.9792° N, 31.1342° E",
  },
  {
    id: 7,
    game: "AC Mirage",
    weapon: "Samsaama (Legendary Sword)",
    location: "House of Wisdom, Baghdad",
    requirements: "Complete Scholar Quests",
    type: "Legendary",
    detailedGuide: [
      "Hoàn thành 5 Scholar Quests từ House of Wisdom",
      "Mở khóa thư viện bí mật",
      "Tìm Ancient Manuscript",
      "Theo manh mối đến lăng mộ cổ",
      "Nhận Samsaama từ tomb guardian",
    ],
    coordinates: "33.3° N, 44.4° E",
  },
  {
    id: 8,
    game: "AC Black Flag",
    weapon: "The Pistol Swords (Twin Legendary Swords)",
    location: "Tulum, Yucatan",
    requirements: "Complete Templar Hunt Missions",
    type: "Legendary",
    detailedGuide: [
      "Hoàn thành 4 Templar Hunt missions",
      "Đến Tulum và vào đền Maya",
      "Giải puzzle Maya glyphs",
      "Mở kho báu Templar",
      "Lấy The Pistol Swords",
    ],
    coordinates: "20.2° N, 87.4° W",
  },
];

export function GuidesPage() {
  const [selectedMission, setSelectedMission] = useState<typeof missionGuides[0] | null>(null);
  const [selectedWeapon, setSelectedWeapon] = useState<typeof weaponLocations[0] | null>(null);

  return (
    <div className="min-h-screen bg-black">
      {/* Hero Section */}
      <div className="relative h-[400px] overflow-hidden">
        <div className="absolute inset-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1657954563624-25c38c199f3b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhc3Nhc3NpbiUyMG1lZGlldmFsJTIwY2l0eXxlbnwxfHx8fDE3Njg3OTc0MTZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Assassin's Creed Guides"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent"></div>
        </div>
        <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center">
          <div className="max-w-2xl">
            <h1 className="text-5xl md:text-6xl text-white mb-4">
              Hướng Dẫn <span className="text-red-600">Assassin's Creed</span>
            </h1>
            <p className="text-xl text-gray-300">
              Hướng dẫn chi tiết về nhiệm vụ, vị trí vũ khí và bí mật trong tất cả các game Assassin's Creed
            </p>
          </div>
        </div>
      </div>

      {/* Games Overview */}
      <section className="py-16 bg-gray-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl text-white mb-4">
              Tất Cả Các <span className="text-red-600">Game</span>
            </h2>
            <p className="text-gray-400">13 tựa game chính trong dòng Assassin's Creed (2007-2023)</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {games.map((game) => (
              <Card key={game.id} className="bg-gray-900 border-gray-800 hover:border-red-600 transition-all overflow-hidden group cursor-pointer">
                <div className="relative h-40 overflow-hidden">
                  <ImageWithFallback
                    src={game.image}
                    alt={game.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/50 to-transparent"></div>
                  <div className="absolute top-2 right-2">
                    <Badge className="bg-red-600 text-white">{game.year}</Badge>
                  </div>
                </div>
                <CardHeader className="pb-3">
                  <CardTitle className="text-white text-base leading-tight">{game.title}</CardTitle>
                  <CardDescription className="text-gray-400 text-sm">
                    {game.location}
                  </CardDescription>
                </CardHeader>
                <CardContent className="text-sm text-gray-400 space-y-1">
                  <div className="flex justify-between">
                    <span>Nhiệm vụ:</span>
                    <span className="text-red-500">{game.missions}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Vũ khí:</span>
                    <span className="text-red-500">{game.weapons}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Sưu tầm:</span>
                    <span className="text-red-500">{game.collectibles}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Main Content Tabs */}
      <section className="py-16 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Tabs defaultValue="missions" className="w-full">
            <TabsList className="grid w-full grid-cols-2 bg-gray-900 mb-8">
              <TabsTrigger value="missions" className="data-[state=active]:bg-red-600">
                <Target className="h-4 w-4 mr-2" />
                Hướng Dẫn Nhiệm Vụ
              </TabsTrigger>
              <TabsTrigger value="weapons" className="data-[state=active]:bg-red-600">
                <Sword className="h-4 w-4 mr-2" />
                Vị Trí Vũ Khí
              </TabsTrigger>
            </TabsList>

            {/* Mission Guides Tab */}
            <TabsContent value="missions" className="space-y-6">
              <div className="text-center mb-8">
                <h2 className="text-3xl text-white mb-3">
                  Hướng Dẫn <span className="text-red-600">Nhiệm Vụ</span>
                </h2>
                <p className="text-gray-400">Hướng dẫn chi tiết từng bước hoàn thành nhiệm vụ</p>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                {missionGuides.map((mission) => (
                  <Card key={mission.id} className="bg-gray-900 border-gray-800 hover:border-red-600 transition-all">
                    <CardHeader>
                      <div className="flex items-start justify-between mb-2">
                        <Badge className="bg-red-600/20 text-red-500 border-red-600">
                          {mission.game}
                        </Badge>
                        <Badge 
                          variant="outline"
                          className={
                            mission.difficulty === "Very Hard" ? "border-red-600 text-red-500" :
                            mission.difficulty === "Hard" ? "border-orange-500 text-orange-500" :
                            "border-yellow-500 text-yellow-500"
                          }
                        >
                          {mission.difficulty}
                        </Badge>
                      </div>
                      <CardTitle className="text-white text-xl hover:text-red-500 cursor-pointer">
                        {mission.mission}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-2 text-sm">
                        <div className="flex items-start gap-2">
                          <Trophy className="h-4 w-4 text-red-600 mt-0.5 flex-shrink-0" />
                          <div>
                            <p className="text-gray-400">Phần thưởng:</p>
                            <p className="text-white">{mission.rewards}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <BookOpen className="h-4 w-4 text-red-600" />
                          <p className="text-gray-400">{mission.steps} bước hướng dẫn</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <MapPin className="h-4 w-4 text-red-600" />
                          <p className="text-gray-400">{mission.location}</p>
                        </div>
                      </div>
                      <Button 
                        className="w-full bg-red-600 hover:bg-red-700 text-white"
                        onClick={() => setSelectedMission(mission)}
                      >
                        Xem Hướng Dẫn Chi Tiết
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            {/* Weapon Locations Tab */}
            <TabsContent value="weapons" className="space-y-6">
              <div className="text-center mb-8">
                <h2 className="text-3xl text-white mb-3">
                  Vị Trí <span className="text-red-600">Vũ Khí</span>
                </h2>
                <p className="text-gray-400">Tìm kiếm vũ khí huyền thoại và hiếm nhất</p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {weaponLocations.map((weapon) => (
                  <Card key={weapon.id} className="bg-gray-900 border-gray-800 hover:border-red-600 transition-all">
                    <CardHeader>
                      <div className="flex items-start justify-between mb-2">
                        <Badge className="bg-red-600/20 text-red-500 border-red-600">
                          {weapon.game}
                        </Badge>
                        <Badge 
                          variant="outline"
                          className={
                            weapon.type === "Mythical" ? "border-purple-500 text-purple-500" :
                            weapon.type === "Legendary" ? "border-yellow-500 text-yellow-500" :
                            "border-blue-500 text-blue-500"
                          }
                        >
                          {weapon.type}
                        </Badge>
                      </div>
                      <CardTitle className="text-white text-lg hover:text-red-500 cursor-pointer">
                        {weapon.weapon}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="space-y-2 text-sm">
                        <div className="flex items-start gap-2">
                          <Map className="h-4 w-4 text-red-600 mt-0.5 flex-shrink-0" />
                          <div>
                            <p className="text-gray-400">Vị trí:</p>
                            <p className="text-white">{weapon.location}</p>
                          </div>
                        </div>
                        <div className="flex items-start gap-2">
                          <Shield className="h-4 w-4 text-red-600 mt-0.5 flex-shrink-0" />
                          <div>
                            <p className="text-gray-400">Yêu cầu:</p>
                            <p className="text-white">{weapon.requirements}</p>
                          </div>
                        </div>
                      </div>
                      <Button 
                        className="w-full bg-red-600 hover:bg-red-700 text-white"
                        onClick={() => setSelectedWeapon(weapon)}
                      >
                        Xem Hướng Dẫn Chi Tiết
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Mission Detail Dialog */}
      <Dialog open={!!selectedMission} onOpenChange={(open) => !open && setSelectedMission(null)}>
        <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto bg-gray-900 border-red-600 text-white">
          <DialogHeader>
            <DialogTitle className="text-2xl text-white mb-2">
              {selectedMission?.mission}
            </DialogTitle>
          </DialogHeader>
          <div className="flex flex-wrap gap-2 mb-4">
            <Badge className="bg-red-600/20 text-red-500 border-red-600">
              {selectedMission?.game}
            </Badge>
            <Badge variant="outline" className={
              selectedMission?.difficulty === "Very Hard" ? "border-red-600 text-red-500" :
              selectedMission?.difficulty === "Hard" ? "border-orange-500 text-orange-500" :
              "border-yellow-500 text-yellow-500"
            }>
              {selectedMission?.difficulty}
            </Badge>
            <Badge variant="outline" className="border-gray-600 text-gray-400">
              Level {selectedMission?.recommendedLevel}+
            </Badge>
          </div>
          
          <div className="space-y-6 mt-4">
            {/* Rewards Section */}
            <div className="bg-gray-800/50 p-4 rounded-lg border border-gray-700">
              <div className="flex items-start gap-3">
                <Trophy className="h-5 w-5 text-red-600 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-white mb-1">Phần Thưởng</h3>
                  <p className="text-gray-300">{selectedMission?.rewards}</p>
                </div>
              </div>
            </div>

            {/* Location */}
            <div className="bg-gray-800/50 p-4 rounded-lg border border-gray-700">
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-red-600 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-white mb-1">Vị Trí</h3>
                  <p className="text-gray-300">{selectedMission?.location}</p>
                </div>
              </div>
            </div>

            {/* Steps */}
            <div>
              <h3 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
                <BookOpen className="h-5 w-5 text-red-600" />
                Các Bước Thực Hiện
              </h3>
              <div className="space-y-3">
                {selectedMission?.detailedSteps.map((step) => (
                  <div key={step.step} className="bg-gray-800/50 p-4 rounded-lg border border-gray-700 hover:border-red-600 transition-colors">
                    <div className="flex gap-3">
                      <div className="flex-shrink-0">
                        <div className="w-8 h-8 rounded-full bg-red-600 flex items-center justify-center font-bold">
                          {step.step}
                        </div>
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-white mb-1">{step.title}</h4>
                        <p className="text-sm text-gray-400">{step.description}</p>
                      </div>
                      <CheckCircle2 className="h-5 w-5 text-gray-600 flex-shrink-0" />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <Button 
              className="w-full bg-red-600 hover:bg-red-700 text-white"
              onClick={() => setSelectedMission(null)}
            >
              Đóng
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Weapon Detail Dialog */}
      <Dialog open={!!selectedWeapon} onOpenChange={(open) => !open && setSelectedWeapon(null)}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto bg-gray-900 border-red-600 text-white">
          <DialogHeader>
            <DialogTitle className="text-2xl text-white mb-2">
              {selectedWeapon?.weapon}
            </DialogTitle>
          </DialogHeader>
          <div className="flex flex-wrap gap-2 mb-4">
            <Badge className="bg-red-600/20 text-red-500 border-red-600">
              {selectedWeapon?.game}
            </Badge>
            <Badge variant="outline" className={
              selectedWeapon?.type === "Mythical" ? "border-purple-500 text-purple-500" :
              selectedWeapon?.type === "Legendary" ? "border-yellow-500 text-yellow-500" :
              "border-blue-500 text-blue-500"
            }>
              {selectedWeapon?.type}
            </Badge>
          </div>
          
          <div className="space-y-6 mt-4">
            {/* Location */}
            <div className="bg-gray-800/50 p-4 rounded-lg border border-gray-700">
              <div className="flex items-start gap-3">
                <Map className="h-5 w-5 text-red-600 mt-0.5" />
                <div className="flex-1">
                  <h3 className="font-semibold text-white mb-1">Vị Trí</h3>
                  <p className="text-gray-300 mb-2">{selectedWeapon?.location}</p>
                  {selectedWeapon?.coordinates && (
                    <p className="text-sm text-gray-500 font-mono">{selectedWeapon.coordinates}</p>
                  )}
                </div>
              </div>
            </div>

            {/* Requirements */}
            <div className="bg-gray-800/50 p-4 rounded-lg border border-gray-700">
              <div className="flex items-start gap-3">
                <Shield className="h-5 w-5 text-red-600 mt-0.5" />
                <div>
                  <h3 className="font-semibold text-white mb-1">Yêu Cầu</h3>
                  <p className="text-gray-300">{selectedWeapon?.requirements}</p>
                </div>
              </div>
            </div>

            {/* Detailed Guide */}
            <div>
              <h3 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
                <BookOpen className="h-5 w-5 text-red-600" />
                Hướng Dẫn Chi Tiết
              </h3>
              <div className="space-y-3">
                {selectedWeapon?.detailedGuide.map((step, index) => (
                  <div key={index} className="bg-gray-800/50 p-4 rounded-lg border border-gray-700 hover:border-red-600 transition-colors">
                    <div className="flex gap-3">
                      <div className="flex-shrink-0">
                        <div className="w-8 h-8 rounded-full bg-red-600 flex items-center justify-center font-bold text-sm">
                          {index + 1}
                        </div>
                      </div>
                      <div className="flex-1">
                        <p className="text-gray-300">{step}</p>
                      </div>
                      <CheckCircle2 className="h-5 w-5 text-gray-600 flex-shrink-0" />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <Button 
              className="w-full bg-red-600 hover:bg-red-700 text-white"
              onClick={() => setSelectedWeapon(null)}
            >
              Đóng
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
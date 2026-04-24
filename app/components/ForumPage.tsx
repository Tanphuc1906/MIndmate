import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/app/components/ui/card";
import { Badge } from "@/app/components/ui/badge";
import { Button } from "@/app/components/ui/button";
import { Avatar, AvatarFallback } from "@/app/components/ui/avatar";
import { MessageCircle, ThumbsUp, Eye, Pin, TrendingUp } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/app/components/ui/tabs";

const forumThreads = [
  {
    id: 1,
    title: "Build tốt nhất cho AC Valhalla ở giai đoạn cuối game?",
    author: "EzioAuditore",
    authorInitials: "EA",
    category: "Gameplay",
    replies: 47,
    views: 1823,
    likes: 156,
    isPinned: true,
    timeAgo: "2 giờ trước",
  },
  {
    id: 2,
    title: "Vị trí Hidden Blade trong Odyssey - Hướng dẫn đầy đủ",
    author: "AltairIbnLaAhad",
    authorInitials: "AI",
    category: "Hướng Dẫn",
    replies: 32,
    views: 2456,
    likes: 289,
    isPinned: false,
    timeAgo: "5 giờ trước",
  },
  {
    id: 3,
    title: "Lý thuyết: Địa điểm game AC tiếp theo được tiết lộ?",
    author: "ConnorKenway",
    authorInitials: "CK",
    category: "Thảo Luận",
    replies: 94,
    views: 5621,
    likes: 421,
    isPinned: true,
    timeAgo: "1 ngày trước",
  },
  {
    id: 4,
    title: "AC Origins vs AC Odyssey: Nên chơi game nào trước?",
    author: "BayekOfSiwa",
    authorInitials: "BS",
    category: "Câu Hỏi",
    replies: 68,
    views: 3124,
    likes: 195,
    isPinned: false,
    timeAgo: "2 ngày trước",
  },
  {
    id: 5,
    title: "Mẹo Parkour - Kỹ thuật nâng cao",
    author: "EdwardKenway",
    authorInitials: "EK",
    category: "Hướng Dẫn",
    replies: 23,
    views: 1567,
    likes: 234,
    isPinned: false,
    timeAgo: "3 ngày trước",
  },
  {
    id: 6,
    title: "Cách farm tiền nhanh nhất trong AC Valhalla",
    author: "EivorWolfKissed",
    authorInitials: "EW",
    category: "Gameplay",
    replies: 56,
    views: 2890,
    likes: 178,
    isPinned: false,
    timeAgo: "4 ngày trước",
  },
  {
    id: 7,
    title: "Easter Egg ẩn trong AC Unity - Bạn đã tìm thấy chưa?",
    author: "ArnoDorian",
    authorInitials: "AD",
    category: "Khám Phá",
    replies: 41,
    views: 1987,
    likes: 267,
    isPinned: false,
    timeAgo: "5 ngày trước",
  },
  {
    id: 8,
    title: "So sánh hệ thống combat giữa các phần AC",
    author: "MasterAssassin",
    authorInitials: "MA",
    category: "Thảo Luận",
    replies: 89,
    views: 4521,
    likes: 312,
    isPinned: false,
    timeAgo: "1 tuần trước",
  },
];

const hotTopics = [
  { name: "Cập Nhật Game", posts: 1234 },
  { name: "Thảo Luận Lore", posts: 892 },
  { name: "Báo Lỗi", posts: 456 },
  { name: "Fan Art", posts: 2341 },
  { name: "Mẹo & Thủ Thuật", posts: 678 },
];

const forumCategories = [
  { name: "Thảo Luận Chung", threads: 2341, posts: 45678 },
  { name: "Hướng Dẫn & Tips", threads: 892, posts: 23456 },
  { name: "Lore & Câu Chuyện", threads: 567, posts: 12345 },
  { name: "Gameplay", threads: 1456, posts: 34567 },
  { name: "Câu Hỏi", threads: 789, posts: 15678 },
  { name: "Fan Content", threads: 1234, posts: 28901 },
];

export function ForumPage() {
  return (
    <div className="min-h-screen bg-black">
      {/* Hero Section */}
      <div className="bg-gray-950 border-b border-red-900/20 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl text-white mb-4">
              Diễn Đàn <span className="text-red-600">Assassin's Creed</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Tham gia cộng đồng hàng nghìn assassins để thảo luận chiến thuật, chia sẻ khám phá 
              và kết nối với những người hâm mộ khác
            </p>
          </div>
        </div>
      </div>

      {/* Forum Categories */}
      <section className="py-12 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl text-white mb-6">Danh Mục Diễn Đàn</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
            {forumCategories.map((category) => (
              <Card key={category.name} className="bg-gray-900 border-gray-800 hover:border-red-600 transition-all cursor-pointer">
                <CardContent className="pt-6">
                  <h3 className="text-white text-lg mb-3">{category.name}</h3>
                  <div className="flex items-center justify-between text-sm text-gray-400">
                    <span>{category.threads} chủ đề</span>
                    <span>{category.posts.toLocaleString()} bài viết</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Main Forum Content */}
      <section className="pb-20 bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Forum Threads */}
            <div className="lg:col-span-2">
              <Tabs defaultValue="recent" className="w-full">
                <TabsList className="grid w-full grid-cols-3 bg-gray-900 mb-6">
                  <TabsTrigger value="recent" className="data-[state=active]:bg-red-600">
                    Mới Nhất
                  </TabsTrigger>
                  <TabsTrigger value="trending" className="data-[state=active]:bg-red-600">
                    Thịnh Hành
                  </TabsTrigger>
                  <TabsTrigger value="popular" className="data-[state=active]:bg-red-600">
                    Phổ Biến
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="recent" className="space-y-4">
                  {forumThreads.map((thread) => (
                    <Card key={thread.id} className="bg-gray-900 border-gray-800 hover:border-red-600 transition-colors">
                      <CardHeader>
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex items-start gap-3 flex-1">
                            <Avatar className="bg-red-600 text-white">
                              <AvatarFallback>{thread.authorInitials}</AvatarFallback>
                            </Avatar>
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-2">
                                {thread.isPinned && (
                                  <Pin className="h-4 w-4 text-red-500" />
                                )}
                                <CardTitle className="text-white text-lg hover:text-red-500 cursor-pointer">
                                  {thread.title}
                                </CardTitle>
                              </div>
                              <CardDescription className="text-gray-400">
                                Đăng bởi <span className="text-red-500">{thread.author}</span> • {thread.timeAgo}
                              </CardDescription>
                            </div>
                          </div>
                          <Badge variant="outline" className="border-red-600 text-red-500">
                            {thread.category}
                          </Badge>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="flex items-center gap-6 text-sm text-gray-400">
                          <div className="flex items-center gap-2">
                            <MessageCircle className="h-4 w-4" />
                            <span>{thread.replies} trả lời</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Eye className="h-4 w-4" />
                            <span>{thread.views.toLocaleString()} lượt xem</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <ThumbsUp className="h-4 w-4" />
                            <span>{thread.likes} thích</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </TabsContent>

                <TabsContent value="trending" className="space-y-4">
                  {forumThreads.filter(t => t.views > 2000).map((thread) => (
                    <Card key={thread.id} className="bg-gray-900 border-gray-800 hover:border-red-600 transition-colors">
                      <CardHeader>
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex items-start gap-3 flex-1">
                            <Avatar className="bg-red-600 text-white">
                              <AvatarFallback>{thread.authorInitials}</AvatarFallback>
                            </Avatar>
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-2">
                                <TrendingUp className="h-4 w-4 text-red-500" />
                                <CardTitle className="text-white text-lg hover:text-red-500 cursor-pointer">
                                  {thread.title}
                                </CardTitle>
                              </div>
                              <CardDescription className="text-gray-400">
                                Đăng bởi <span className="text-red-500">{thread.author}</span> • {thread.timeAgo}
                              </CardDescription>
                            </div>
                          </div>
                          <Badge variant="outline" className="border-red-600 text-red-500">
                            {thread.category}
                          </Badge>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="flex items-center gap-6 text-sm text-gray-400">
                          <div className="flex items-center gap-2">
                            <MessageCircle className="h-4 w-4" />
                            <span>{thread.replies} trả lời</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Eye className="h-4 w-4" />
                            <span>{thread.views.toLocaleString()} lượt xem</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <ThumbsUp className="h-4 w-4" />
                            <span>{thread.likes} thích</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </TabsContent>

                <TabsContent value="popular" className="space-y-4">
                  {[...forumThreads].sort((a, b) => b.likes - a.likes).map((thread) => (
                    <Card key={thread.id} className="bg-gray-900 border-gray-800 hover:border-red-600 transition-colors">
                      <CardHeader>
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex items-start gap-3 flex-1">
                            <Avatar className="bg-red-600 text-white">
                              <AvatarFallback>{thread.authorInitials}</AvatarFallback>
                            </Avatar>
                            <div className="flex-1">
                              <CardTitle className="text-white text-lg hover:text-red-500 cursor-pointer mb-2">
                                {thread.title}
                              </CardTitle>
                              <CardDescription className="text-gray-400">
                                Đăng bởi <span className="text-red-500">{thread.author}</span> • {thread.timeAgo}
                              </CardDescription>
                            </div>
                          </div>
                          <Badge variant="outline" className="border-red-600 text-red-500">
                            {thread.category}
                          </Badge>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="flex items-center gap-6 text-sm text-gray-400">
                          <div className="flex items-center gap-2">
                            <MessageCircle className="h-4 w-4" />
                            <span>{thread.replies} trả lời</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Eye className="h-4 w-4" />
                            <span>{thread.views.toLocaleString()} lượt xem</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <ThumbsUp className="h-4 w-4" />
                            <span>{thread.likes} thích</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </TabsContent>
              </Tabs>

              <Button className="w-full mt-6 bg-red-600 hover:bg-red-700 text-white">
                Tạo Chủ Đề Mới
              </Button>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Hot Topics */}
              <Card className="bg-gray-900 border-gray-800">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <TrendingUp className="h-5 w-5 text-red-600" />
                    Chủ Đề Nổi Bật
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {hotTopics.map((topic) => (
                    <div key={topic.name} className="flex items-center justify-between p-3 bg-gray-800 rounded-lg hover:bg-gray-750 cursor-pointer transition-colors">
                      <span className="text-white">{topic.name}</span>
                      <Badge variant="secondary" className="bg-red-600/20 text-red-500">
                        {topic.posts}
                      </Badge>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Forum Stats */}
              <Card className="bg-gray-900 border-gray-800">
                <CardHeader>
                  <CardTitle className="text-white">Thống Kê Cộng Đồng</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-400">Tổng thành viên</span>
                    <span className="text-white">47,823</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-400">Hoạt động hôm nay</span>
                    <span className="text-green-500">2,341</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-400">Tổng chủ đề</span>
                    <span className="text-white">12,456</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-400">Tổng bài viết</span>
                    <span className="text-white">156,789</span>
                  </div>
                </CardContent>
              </Card>

              {/* Forum Rules */}
              <Card className="bg-gray-900 border-gray-800">
                <CardHeader>
                  <CardTitle className="text-white">Quy Tắc Diễn Đàn</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2 text-sm text-gray-400">
                  <p>• Tôn trọng thành viên khác</p>
                  <p>• Không spam hoặc quảng cáo</p>
                  <p>• Không spoiler mà không cảnh báo</p>
                  <p>• Sử dụng ngôn ngữ lịch sự</p>
                  <p>• Đăng đúng danh mục</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

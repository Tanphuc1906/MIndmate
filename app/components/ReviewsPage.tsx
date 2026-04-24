import { Card, CardContent, CardHeader, CardTitle } from "@/app/components/ui/card";
import { Badge } from "@/app/components/ui/badge";
import { Button } from "@/app/components/ui/button";
import { Avatar, AvatarFallback } from "@/app/components/ui/avatar";
import { Star, ThumbsUp, MessageCircle, Sword, Award, Send } from "lucide-react";
import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/app/components/ui/dialog";
import { Textarea } from "@/app/components/ui/textarea";
import { Input } from "@/app/components/ui/input";
import { useState } from "react";

const customerReviews = [
  {
    id: 1,
    customerName: "Phạm Minh Tuấn",
    initials: "PT",
    productName: "AC Valhalla - Eivor's Hoodie",
    rating: 5,
    date: "2 ngày trước",
    verified: true,
    title: "Hoodie chất lượng cao, thiết kế đỉnh cao!",
    content: "Mình là fan cứng của AC Valhalla và khi thấy hoodie này thì không thể bỏ qua. Chất vải cotton blend rất mềm mại, form dáng chuẩn. Logo Raven Clan thêu rất đẹp và tinh tế. Đáng đồng tiền!",
    fullContent: "Mình là fan cứng của AC Valhalla và khi thấy hoodie này thì không thể bỏ qua. Chất vải cotton blend rất mềm mại, form dáng chuẩn. Logo Raven Clan thêu rất đẹp và tinh tế. Đáng đồng tiền!\n\nĐiểm tốt:\n- Chất vải cotton blend premium, mặc rất thoải mái\n- Thiết kế hidden hood đúng như trong game\n- Logo thêu chất lượng cao, không phai màu\n- Size chart rất chuẩn\n\nĐiểm cần lưu ý:\n- Giá hơi cao nhưng xứng đáng\n- Nên giặt bằng tay để giữ màu lâu hơn\n\nNhìn chung, đây là món hàng must-have cho fan AC!",
    likes: 67,
    helpful: true,
    image: "https://images.unsplash.com/photo-1764069414718-e2209c869438?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1cmJhbiUyMHN0cmVldHdlYXIlMjBob29kaWV8ZW58MXx8fHwxNzczMzk3NzEyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    comments: [
      {
        id: 1,
        author: "Lê Quang Huy",
        initials: "LH",
        content: "Bro ơi, mình cao 1m75 nặng 70kg thì nên lấy size nào vậy?",
        date: "1 ngày trước",
        likes: 5,
      },
      {
        id: 2,
        author: "SD'cloth",
        initials: "SD",
        content: "Cảm ơn anh Phạm Minh Tuấn đã tin tưởng SD'cloth! Chúc anh có những trải nghiệm tuyệt vời với sản phẩm ạ!",
        date: "1 ngày trước",
        likes: 15,
        isShop: true,
      },
      {
        id: 3,
        author: "Phạm Minh Tuấn",
        initials: "PT",
        content: "@Lê Quang Huy: Với thông số đó thì lấy size L là vừa bro nhé. Mình 1m72 65kg mặc M vừa vặn!",
        date: "20 giờ trước",
        likes: 8,
      },
    ],
  },
  {
    id: 2,
    customerName: "Trần Thị Mai",
    initials: "TM",
    productName: "AC Syndicate - Jacob's Jacket",
    rating: 5,
    date: "5 ngày trước",
    verified: true,
    title: "Jacket đẹp xuất sắc, phong cách Victorian cực kỳ ấn tượng",
    content: "Wow! Jacket này vượt xa mong đợi của mình. Thiết kế Victorian era rất đẹp, phối da và vải cực kỳ tinh tế. Mặc lên là cảm giác như Jacob Frye luôn. Chất lượng làm việc rất tốt!",
    fullContent: "Wow! Jacket này vượt xa mong đợi của mình. Thiết kế Victorian era rất đẹp, phối da và vải cực kỳ tinh tế. Mặc lên là cảm giác như Jacob Frye luôn. Chất lượng làm việc rất tốt!\n\nĐiểm nổi bật:\n- Thiết kế Victorian style rất đẳng cấp\n- Phối da và vải cao cấp, bền bỉ\n- Nhiều túi tiện dụng\n- Chống nước tốt\n- Logo Assassin thêu rất đẹp\n\nLưu ý:\n- Phải dry clean, không giặt máy\n- Giá khá cao nhưng xứng đáng với chất lượng\n\nMình rất recommend jacket này cho các bạn yêu thích phong cách vintage gaming!",
    likes: 89,
    helpful: true,
    image: "https://images.unsplash.com/photo-1772656390238-b56e894cf908?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibGFjayUyMHJlZCUyMGphY2tldCUyMHVyYmFufGVufDF8fHx8MTc3MzQzMDg5N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    comments: [
      {
        id: 1,
        author: "Nguyễn Đức Anh",
        initials: "NA",
        content: "Jacket này có phù hợp với thời tiết VN không chị? Mình sợ nóng quá.",
        date: "4 ngày trước",
        likes: 3,
      },
      {
        id: 2,
        author: "Trần Thị Mai",
        initials: "TM",
        content: "@Nguyễn Đức Anh: Jacket này khá dày, phù hợp mùa đông hoặc phòng máy lạnh. Mùa nóng thì hơi nóng đấy bạn.",
        date: "4 ngày trước",
        likes: 6,
      },
    ],
  },
  {
    id: 3,
    customerName: "Võ Hoàng Long",
    initials: "VL",
    productName: "AC Origins - Bayek's Desert Tee",
    rating: 4,
    date: "1 tuần trước",
    verified: true,
    title: "T-shirt đẹp, thoáng mát, in ấn sắc nét",
    content: "Áo thun chất lượng tốt, 100% cotton organic nên rất thoáng. Họa tiết hieroglyphs Ai Cập in rất đẹp và sắc nét. Silhouette của Bayek rất ấn tượng. Giá cả hợp lý cho quality này.",
    fullContent: "Áo thun chất lượng tốt, 100% cotton organic nên rất thoáng. Họa tiết hieroglyphs Ai Cập in rất đẹp và sắc nét. Silhouette của Bayek rất ấn tượng. Giá cả hợp lý cho quality này.\n\nƯu điểm:\n- Cotton organic mềm mại, thoáng mát\n- In ấn chất lượng cao, không bong tróc\n- Thiết kế Egyptian style rất đẹp\n- Giá cả phải chăng\n\nNhược điểm:\n- Màu beige hơi dễ bám bẩn\n- Size hơi rộng một chút\n\nTổng thể vẫn là một món hàng đáng mua cho fan AC Origins!",
    likes: 34,
    helpful: true,
    image: "https://images.unsplash.com/photo-1758179760341-424a21b64e4c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYW1pbmclMjB0c2hpcnQlMjBtb2Rlcm58ZW58MXx8fHwxNzczNDMwODk4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    comments: [],
  },
  {
    id: 4,
    customerName: "Đinh Văn Khoa",
    initials: "DK",
    productName: "Tactical Gaming Backpack",
    rating: 5,
    date: "3 ngày trước",
    verified: true,
    title: "Backpack gaming hoàn hảo cho game thủ!",
    content: "Balo này quá tuyệt! Nhiều ngăn để laptop, máy tính bảng, phụ kiện gaming. Có cả cổng USB để sạc điện thoại khi di chuyển. Chất liệu chống nước rất tốt. Đeo rất êm vai.",
    fullContent: "Balo này quá tuyệt! Nhiều ngăn để laptop, máy tính bảng, phụ kiện gaming. Có cả cổng USB để sạc điện thoại khi di chuyển. Chất liệu chống nước rất tốt. Đeo rất êm vai.\n\nĐặc điểm nổi bật:\n- Ngăn laptop 17 inch có đệm bảo vệ\n- Cổng USB charging port tiện lợi\n- Chống nước tốt\n- Nhiều ngăn phụ cho gaming gear\n- Quai đeo ergonomic rất thoải mái\n\nRất recommend cho các bro game thủ cần di chuyển nhiều!",
    likes: 52,
    helpful: true,
    image: "https://images.unsplash.com/photo-1528921581519-52b9d779df2b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYW1pbmclMjBhY2Nlc3NvcmllcyUyMGJhY2twYWNrfGVufDF8fHx8MTc3MzQzMDg5OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    comments: [
      {
        id: 1,
        author: "SD'cloth",
        initials: "SD",
        content: "Cảm ơn anh Đinh Văn Khoa đã đánh giá! Chúc anh luôn chiến game thắng lợi!",
        date: "2 ngày trước",
        likes: 10,
        isShop: true,
      },
    ],
  },
  {
    id: 5,
    customerName: "Lương Thị Hằng",
    initials: "LH",
    productName: "AC Unity - Arno's Hoodie",
    rating: 5,
    date: "4 ngày trước",
    verified: true,
    title: "Revolutionary style đúng nghĩa!",
    content: "Hoodie AC Unity này quá đỉnh! Thiết kế Parisian Assassin rất sang trọng. Màu navy blue cực đẹp, logo thêu tinh xảo. Có cả zipper nên mặc rất tiện. Mình mua làm quà sinh nhật cho bạn trai và anh ấy rất thích!",
    fullContent: "Hoodie AC Unity này quá đỉnh! Thiết kế Parisian Assassin rất sang trọng. Màu navy blue cực đẹp, logo thêu tinh xảo. Có cả zipper nên mặc rất tiện. Mình mua làm quà sinh nhật cho bạn trai và anh ấy rất thích!\n\nĐiểm mạnh:\n- Thiết kế revolutionary style rất đẹp\n- French Terry cotton cao cấp\n- Zip-up design tiện lợi\n- Logo thêu chất lượng cao\n- Màu sắc đa dạng\n\nHoàn toàn hài lòng với sản phẩm! 5 sao không cần bàn cãi!",
    likes: 71,
    helpful: true,
    image: "https://images.unsplash.com/photo-1679488304978-4b896ea0026b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhc3Nhc3NpbiUyMGhvb2QlMjBjb3N0dW1lfGVufDF8fHx8MTc3MzQzMDg5N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    comments: [
      {
        id: 1,
        author: "Hoàng Tuấn Anh",
        initials: "HA",
        content: "Chị mua bên SD'cloth hay bên nào vậy? Em đang tìm mua ạ.",
        date: "3 ngày trước",
        likes: 2,
      },
      {
        id: 2,
        author: "Lương Thị Hằng",
        initials: "LH",
        content: "@Hoàng Tuấn Anh: Chị mua trực tiếp bên SD'cloth này luôn em. Shop phục vụ rất tốt, ship nhanh nữa!",
        date: "3 ngày trước",
        likes: 5,
      },
    ],
  },
  {
    id: 6,
    customerName: "Bùi Văn Thắng",
    initials: "BT",
    productName: "AC Black Flag - Edward's Jacket",
    rating: 5,
    date: "1 tuần trước",
    verified: true,
    title: "Pirate style cực chất, chống nước tuyệt vời!",
    content: "Jacket Edward Kenway này làm mình nhớ đến những ngày chơi Black Flag. Thiết kế pirate captain rất ngầu, chống nước cực tốt. Nhiều túi để đồ rất tiện. Material cao cấp, zipper YKK bền bỉ.",
    fullContent: "Jacket Edward Kenway này làm mình nhớ đến những ngày chơi Black Flag. Thiết kế pirate captain rất ngầu, chống nước cực tốt. Nhiều túi để đồ rất tiện. Material cao cấp, zipper YKK bền bỉ.\n\nĐiểm xuất sắc:\n- Thiết kế pirate-inspired độc đáo\n- Chống nước weather proof cực tốt\n- Nhiều túi tactical tiện dụng\n- Zipper YKK cao cấp\n- Phối màu Navy/Gold rất đẹp\n\nJacket này perfect cho cả cosplay và daily wear. Highly recommended!",
    likes: 94,
    helpful: true,
    image: "https://images.unsplash.com/photo-1575211093663-ab463b330771?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0YWN0aWNhbCUyMGphY2tldCUyMGJsYWNrfGVufDF8fHx8MTc3MzQzMDg5OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    comments: [],
  },
];

export function ForumPage() {
  const [selectedReview, setSelectedReview] = useState<typeof customerReviews[0] | null>(null);
  const [newComment, setNewComment] = useState("");
  const [localComments, setLocalComments] = useState<{ [key: number]: any[] }>({});

  const handleAddComment = (reviewId: number) => {
    if (!newComment.trim()) return;

    const comment = {
      id: Date.now(),
      author: "Bạn",
      initials: "B",
      content: newComment,
      date: "Vừa xong",
      likes: 0,
    };

    setLocalComments(prev => ({
      ...prev,
      [reviewId]: [...(prev[reviewId] || []), comment],
    }));

    setNewComment("");
  };

  const getReviewComments = (review: typeof customerReviews[0]) => {
    return [...review.comments, ...(localComments[review.id] || [])];
  };

  return (
    <div className="min-h-screen bg-black py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Sword className="h-10 w-10 text-red-600" />
            <h1 className="text-4xl md:text-5xl font-bold text-white">
              Đánh Giá <span className="text-red-600">Khách Hàng</span>
            </h1>
          </div>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Khám phá trải nghiệm của cộng đồng game thủ với thời trang SD'cloth
          </p>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-4 gap-6 mb-12">
          <Card className="bg-gradient-to-br from-red-950 to-gray-900 border-2 border-red-900/30">
            <CardContent className="pt-6 text-center">
              <div className="text-4xl font-bold text-red-600 mb-2">4.8</div>
              <div className="flex items-center justify-center gap-1 mb-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className="h-5 w-5 fill-yellow-500 text-yellow-500" />
                ))}
              </div>
              <p className="text-gray-400 text-sm">Đánh giá trung bình</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-gray-900 to-gray-950 border-2 border-red-900/30">
            <CardContent className="pt-6 text-center">
              <Award className="h-12 w-12 text-red-600 mx-auto mb-2" />
              <div className="text-2xl font-bold text-white mb-1">1,247</div>
              <p className="text-gray-400 text-sm">Đánh giá đã xác thực</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-gray-900 to-gray-950 border-2 border-red-900/30">
            <CardContent className="pt-6 text-center">
              <ThumbsUp className="h-12 w-12 text-red-600 mx-auto mb-2" />
              <div className="text-2xl font-bold text-white mb-1">98%</div>
              <p className="text-gray-400 text-sm">Khách hài lòng</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-gray-900 to-gray-950 border-2 border-red-900/30">
            <CardContent className="pt-6 text-center">
              <MessageCircle className="h-12 w-12 text-red-600 mx-auto mb-2" />
              <div className="text-2xl font-bold text-white mb-1">3,890</div>
              <p className="text-gray-400 text-sm">Bình luận</p>
            </CardContent>
          </Card>
        </div>

        {/* Reviews Grid */}
        <div className="space-y-6">
          {customerReviews.map((review) => (
            <Card key={review.id} className="bg-gray-950 border-2 border-red-900/30 hover:border-red-600 transition-all">
              <CardHeader>
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-start gap-4">
                    <Avatar className="h-12 w-12 border-2 border-red-600">
                      <AvatarFallback className="bg-gradient-to-br from-red-600 to-red-800 text-white font-bold">
                        {review.initials}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-semibold text-white">{review.customerName}</h3>
                        {review.verified && (
                          <Badge className="bg-green-600 text-white text-xs">
                            Đã mua hàng
                          </Badge>
                        )}
                      </div>
                      <p className="text-sm text-gray-400">{review.date}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-5 w-5 ${
                          i < review.rating
                            ? "fill-yellow-500 text-yellow-500"
                            : "text-gray-600"
                        }`}
                      />
                    ))}
                  </div>
                </div>
                <Badge variant="outline" className="border-red-600 text-red-500 w-fit mb-2">
                  {review.productName}
                </Badge>
                <CardTitle className="text-xl text-white mb-2">{review.title}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {review.image && (
                  <div className="relative h-64 w-full overflow-hidden rounded-lg">
                    <ImageWithFallback
                      src={review.image}
                      alt={review.productName}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
                <p className="text-gray-300 leading-relaxed">{review.content}</p>
                <div className="flex items-center gap-4 pt-4 border-t border-red-900/30">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-gray-400 hover:text-red-600"
                  >
                    <ThumbsUp className="h-4 w-4 mr-2" />
                    Hữu ích ({review.likes})
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-gray-400 hover:text-red-600"
                    onClick={() => setSelectedReview(review)}
                  >
                    <MessageCircle className="h-4 w-4 mr-2" />
                    Bình luận ({review.comments.length + (localComments[review.id]?.length || 0)})
                  </Button>
                  <Button
                    size="sm"
                    className="ml-auto bg-red-600 hover:bg-red-700 text-white"
                    onClick={() => setSelectedReview(review)}
                  >
                    Xem đầy đủ
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Review Detail Dialog */}
      <Dialog open={!!selectedReview} onOpenChange={(open) => !open && setSelectedReview(null)}>
        <DialogContent className="max-w-4xl max-h-[85vh] overflow-y-auto bg-gray-950 border-2 border-red-900/30 text-white">
          <DialogHeader>
            <div className="flex items-start gap-4 mb-4">
              <Avatar className="h-12 w-12 border-2 border-red-600">
                <AvatarFallback className="bg-gradient-to-br from-red-600 to-red-800 text-white font-bold">
                  {selectedReview?.initials}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <DialogTitle className="text-xl text-white">{selectedReview?.customerName}</DialogTitle>
                  {selectedReview?.verified && (
                    <Badge className="bg-green-600 text-white text-xs">Đã mua hàng</Badge>
                  )}
                </div>
                <p className="text-sm text-gray-400">{selectedReview?.date}</p>
              </div>
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`h-5 w-5 ${
                      selectedReview && i < selectedReview.rating
                        ? "fill-yellow-500 text-yellow-500"
                        : "text-gray-600"
                    }`}
                  />
                ))}
              </div>
            </div>
            <DialogDescription className="sr-only">
              Chi tiết đánh giá và bình luận khách hàng
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-6">
            <div>
              <Badge variant="outline" className="border-red-600 text-red-500 mb-3">
                {selectedReview?.productName}
              </Badge>
              <h3 className="text-2xl font-bold text-white mb-4">{selectedReview?.title}</h3>
            </div>

            {selectedReview?.image && (
              <div className="relative h-80 w-full overflow-hidden rounded-lg">
                <ImageWithFallback
                  src={selectedReview.image}
                  alt={selectedReview.productName}
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            <div className="prose prose-invert max-w-none">
              <p className="text-gray-300 whitespace-pre-line leading-relaxed">
                {selectedReview?.fullContent}
              </p>
            </div>

            <div className="flex items-center gap-4 pt-4 border-t border-red-900/30">
              <Button variant="ghost" size="sm" className="text-gray-400 hover:text-red-600">
                <ThumbsUp className="h-4 w-4 mr-2" />
                Hữu ích ({selectedReview?.likes})
              </Button>
            </div>

            {/* Comments Section */}
            <div className="border-t border-red-900/30 pt-6">
              <h4 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                <MessageCircle className="h-5 w-5 text-red-600" />
                Bình luận ({selectedReview ? getReviewComments(selectedReview).length : 0})
              </h4>

              {/* Comment Input */}
              <div className="mb-6 space-y-3">
                <Textarea
                  placeholder="Chia sẻ suy nghĩ của bạn..."
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  className="bg-gray-900 border-red-900/30 text-white placeholder:text-gray-500 min-h-[100px]"
                />
                <Button
                  onClick={() => selectedReview && handleAddComment(selectedReview.id)}
                  className="bg-red-600 hover:bg-red-700 text-white"
                  disabled={!newComment.trim()}
                >
                  <Send className="h-4 w-4 mr-2" />
                  Gửi bình luận
                </Button>
              </div>

              {/* Comments List */}
              <div className="space-y-4">
                {selectedReview && getReviewComments(selectedReview).map((comment) => (
                  <div key={comment.id} className="flex gap-3 bg-gray-900 p-4 rounded-lg border border-red-900/20">
                    <Avatar className="h-10 w-10 border border-red-600/50">
                      <AvatarFallback className={`text-sm font-semibold ${
                        comment.isShop 
                          ? "bg-gradient-to-br from-red-600 to-red-800 text-white" 
                          : "bg-gray-800 text-gray-300"
                      }`}>
                        {comment.initials}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-semibold text-white text-sm">{comment.author}</span>
                        {comment.isShop && (
                          <Badge className="bg-red-600 text-white text-xs">Shop</Badge>
                        )}
                        <span className="text-xs text-gray-500">{comment.date}</span>
                      </div>
                      <p className="text-gray-300 text-sm leading-relaxed">{comment.content}</p>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-gray-500 hover:text-red-600 mt-2 h-auto p-0"
                      >
                        <ThumbsUp className="h-3 w-3 mr-1" />
                        {comment.likes}
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

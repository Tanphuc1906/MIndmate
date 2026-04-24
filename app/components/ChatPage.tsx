import { useState } from 'react';
import { Send, Bot, User } from 'lucide-react';

interface Message {
  id: number;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

export function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: 'Xin chào! Tôi là MindMate AI, trợ lý hỗ trợ sức khỏe tâm lý của bạn. Tôi có thể giúp gì cho bạn hôm nay?',
      sender: 'bot',
      timestamp: new Date()
    }
  ]);
  const [inputText, setInputText] = useState('');

  const quickReplies = [
    'Tôi đang cảm thấy stress',
    'Làm sao để ngủ ngon hơn?',
    'Tôi cần lời khuyên',
    'Cách giảm lo âu'
  ];

  const botResponses: Record<string, string> = {
    'stress': 'Tôi hiểu bạn đang cảm thấy căng thẳng. Hãy thử những cách sau:\n\n1. Thực hiện bài tập hít thở sâu 4-7-8\n2. Đi dạo ngoài trời 10-15 phút\n3. Nghe nhạc thư giãn\n4. Viết nhật ký cảm xúc\n\nBạn muốn tôi hướng dẫn chi tiết bài tập nào không?',
    'ngủ': 'Để cải thiện giấc ngủ, bạn có thể:\n\n1. Tắt điện thoại trước khi ngủ 30 phút\n2. Tạo môi trường tối và mát mẻ\n3. Thiền hoặc đọc sách nhẹ nhàng\n4. Uống trà thảo mộc (hoa cúc, lavender)\n5. Đi ngủ và thức dậy đúng giờ\n\nHãy thử áp dụng trong 1 tuần và cho tôi biết kết quả nhé!',
    'lời khuyên': 'Dựa trên đánh giá của bạn, tôi khuyên bạn nên:\n\n• Duy trì lịch sinh hoạt đều đặn\n• Tập thể dục ít nhất 30 phút/ngày\n• Chia sẻ cảm xúc với bạn bè, gia đình\n• Thực hành chánh niệm hàng ngày\n• Hạn chế caffeine và đồ uống có cồn\n\nBạn có câu hỏi cụ thể nào không?',
    'lo âu': 'Khi cảm thấy lo âu, hãy thử:\n\n1. Tập trung vào hơi thở\n2. Đặt tên cho cảm xúc của bạn\n3. Thực hiện "kỹ thuật 5-4-3-2-1":\n   - 5 thứ bạn nhìn thấy\n   - 4 thứ bạn chạm được\n   - 3 thứ bạn nghe thấy\n   - 2 thứ bạn ngửi được\n   - 1 thứ bạn nếm được\n\nĐiều này giúp bạn quay về hiện tại.'
  };

  const handleSendMessage = (text?: string) => {
    const messageText = text || inputText.trim();
    if (!messageText) return;

    const userMessage: Message = {
      id: messages.length + 1,
      text: messageText,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');

    setTimeout(() => {
      const lowerText = messageText.toLowerCase();
      let botResponse = 'Cảm ơn bạn đã chia sẻ. Tôi đang học hỏi để hỗ trợ bạn tốt hơn. Bạn có thể thử các câu hỏi gợi ý bên dưới hoặc liên hệ với chuyên gia tâm lý để được tư vấn chuyên sâu hơn.';

      for (const [key, response] of Object.entries(botResponses)) {
        if (lowerText.includes(key)) {
          botResponse = response;
          break;
        }
      }

      const botMessage: Message = {
        id: messages.length + 2,
        text: botResponse,
        sender: 'bot',
        timestamp: new Date()
      };

      setMessages(prev => [...prev, botMessage]);
    }, 1000);
  };

  return (
    <div className="min-h-screen pb-20">
      <div className="max-w-md mx-auto h-screen flex flex-col">
        {/* Header */}
        <div className="bg-gradient-to-r from-purple-600 to-pink-600 dark:from-purple-700 dark:to-pink-700 rounded-b-[2rem] shadow-lg">
          <div className="px-6 pt-12 pb-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                <Bot size={24} className="text-white" />
              </div>
              <div>
                <h1 className="text-white mb-1">MindMate AI</h1>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                  <p className="text-white/90 text-sm">Đang hoạt động</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-4 py-6 space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex gap-3 ${message.sender === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
            >
              <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${
                message.sender === 'bot'
                  ? 'bg-gradient-to-br from-purple-500 to-pink-500'
                  : 'bg-gradient-to-br from-indigo-500 to-blue-500'
              }`}>
                {message.sender === 'bot' ? (
                  <Bot size={20} className="text-white" />
                ) : (
                  <User size={20} className="text-white" />
                )}
              </div>

              <div className={`flex-1 ${message.sender === 'user' ? 'flex justify-end' : ''}`}>
                <div className={`max-w-[80%] rounded-2xl p-4 ${
                  message.sender === 'bot'
                    ? 'bg-white dark:bg-gray-800 shadow-sm border border-gray-100 dark:border-gray-700'
                    : 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white'
                }`}>
                  <p className={`text-sm leading-relaxed whitespace-pre-line ${
                    message.sender === 'bot' ? 'text-gray-700 dark:text-gray-300' : 'text-white'
                  }`}>
                    {message.text}
                  </p>
                  <p className={`text-xs mt-2 ${
                    message.sender === 'bot' ? 'text-gray-400 dark:text-gray-500' : 'text-white/70'
                  }`}>
                    {message.timestamp.toLocaleTimeString('vi-VN', {
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Quick Replies */}
        {messages.length <= 2 && (
          <div className="px-4 pb-4">
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">Câu hỏi gợi ý:</p>
            <div className="flex flex-wrap gap-2">
              {quickReplies.map((reply, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSendMessage(reply)}
                  className="px-4 py-2 bg-white dark:bg-gray-800 border border-indigo-200 dark:border-indigo-700 text-indigo-600 dark:text-indigo-400 rounded-full text-sm hover:bg-indigo-50 dark:hover:bg-gray-700 transition-all"
                >
                  {reply}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Input */}
        <div className="px-4 pb-24">
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 flex items-center gap-2 p-2">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder="Nhập tin nhắn..."
              className="flex-1 px-3 py-2 bg-transparent outline-none text-gray-700 dark:text-gray-300 placeholder-gray-400 dark:placeholder-gray-500"
            />
            <button
              onClick={() => handleSendMessage()}
              disabled={!inputText.trim()}
              className={`p-3 rounded-xl transition-all ${
                inputText.trim()
                  ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white hover:shadow-md active:scale-95'
                  : 'bg-gray-100 text-gray-400 cursor-not-allowed'
              }`}
            >
              <Send size={20} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

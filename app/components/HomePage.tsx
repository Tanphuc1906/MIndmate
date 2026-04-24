import { Heart, TrendingUp, Target, Smile } from 'lucide-react';

export function HomePage() {
  const stats = [
    { icon: Heart, label: 'Tâm trạng hôm nay', value: '8/10', color: 'bg-pink-100 text-pink-600' },
    { icon: TrendingUp, label: 'Chuỗi ngày', value: '7 ngày', color: 'bg-green-100 text-green-600' },
    { icon: Target, label: 'Mục tiêu', value: '5/7', color: 'bg-blue-100 text-blue-600' },
    { icon: Smile, label: 'Mức stress', value: 'Thấp', color: 'bg-purple-100 text-purple-600' },
  ];

  const quickActions = [
    { title: 'Đánh giá tâm lý', desc: 'Kiểm tra tình trạng của bạn', color: 'from-indigo-500 to-purple-600' },
    { title: 'Bài tập hít thở', desc: '5 phút thư giãn', color: 'from-pink-500 to-rose-600' },
    { title: 'Tập thể dục', desc: 'Giảm căng thẳng hiệu quả', color: 'from-cyan-500 to-blue-600' },
  ];

  return (
    <div className="min-h-screen pb-20">
      <div className="max-w-md mx-auto">
        {/* Header */}
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-purple-700 dark:to-indigo-700 rounded-b-[2rem] shadow-lg">
          <div className="px-6 pt-12 pb-8">
            <h1 className="text-white mb-2">Xin chào! 👋</h1>
            <p className="text-indigo-100 dark:text-purple-200 opacity-90">Hôm nay bạn cảm thấy thế nào?</p>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="px-4 -mt-6">
          <div className="grid grid-cols-2 gap-3">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div key={index} className="bg-white dark:bg-gray-800 rounded-2xl p-4 shadow-sm border border-gray-100 dark:border-gray-700">
                  <div className={`w-10 h-10 rounded-xl ${stat.color} flex items-center justify-center mb-2`}>
                    <Icon size={20} />
                  </div>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">{stat.label}</p>
                  <p className="font-heading text-gray-900 dark:text-gray-100">{stat.value}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="px-4 mt-6">
          <h2 className="mb-4 text-gray-900 dark:text-gray-100">Hoạt động hôm nay</h2>
          <div className="space-y-3">
            {quickActions.map((action, index) => (
              <button
                key={index}
                className={`w-full bg-gradient-to-r ${action.color} rounded-2xl p-5 text-left shadow-md hover:shadow-lg transition-all active:scale-[0.98]`}
              >
                <h3 className="text-white mb-1">{action.title}</h3>
                <p className="text-white/90 text-sm">{action.desc}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Daily Tip */}
        <div className="px-4 mt-6 mb-4">
          <div className="bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-900/30 dark:to-orange-900/30 rounded-2xl p-5 border border-orange-100 dark:border-orange-800/50">
            <div className="flex items-start gap-3">
              <div className="text-2xl">💡</div>
              <div>
                <h3 className="mb-1 text-gray-800 dark:text-gray-200">Lời khuyên hôm nay</h3>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  Hãy dành 10 phút mỗi ngày để thiền hoặc tập thể dục nhẹ.
                  Điều này giúp giảm căng thẳng và cải thiện tâm trạng đáng kể.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

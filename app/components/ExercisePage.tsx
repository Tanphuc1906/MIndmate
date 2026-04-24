import { useState } from 'react';
import { Play, Clock, Target, TrendingUp } from 'lucide-react';

export function ExercisePage() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', label: 'Tất cả' },
    { id: 'breathing', label: 'Hít thở' },
    { id: 'yoga', label: 'Yoga' },
    { id: 'cardio', label: 'Cardio' },
    { id: 'stretch', label: 'Giãn cơ' },
  ];

  const exercises = [
    {
      id: 1,
      title: 'Hít thở sâu 4-7-8',
      category: 'breathing',
      duration: '5 phút',
      difficulty: 'Dễ',
      color: 'from-blue-500 to-cyan-600',
      description: 'Kỹ thuật hít thở giúp giảm stress và lo âu hiệu quả',
      benefits: ['Giảm căng thẳng', 'Cải thiện giấc ngủ', 'Tăng sự tập trung']
    },
    {
      id: 2,
      title: 'Yoga buổi sáng',
      category: 'yoga',
      duration: '15 phút',
      difficulty: 'Trung bình',
      color: 'from-purple-500 to-pink-600',
      description: 'Chuỗi động tác yoga nhẹ nhàng để bắt đầu ngày mới',
      benefits: ['Tăng linh hoạt', 'Cải thiện tư thế', 'Giảm đau lưng']
    },
    {
      id: 3,
      title: 'Đi bộ nhanh',
      category: 'cardio',
      duration: '20 phút',
      difficulty: 'Dễ',
      color: 'from-green-500 to-emerald-600',
      description: 'Cardio nhẹ nhàng giúp cải thiện tâm trạng',
      benefits: ['Tăng năng lượng', 'Giảm stress', 'Cải thiện tim mạch']
    },
    {
      id: 4,
      title: 'Thiền chánh niệm',
      category: 'breathing',
      duration: '10 phút',
      difficulty: 'Dễ',
      color: 'from-indigo-500 to-blue-600',
      description: 'Thực hành chánh niệm để tĩnh tâm và thư giãn',
      benefits: ['Giảm lo âu', 'Tăng tập trung', 'Cân bằng cảm xúc']
    },
    {
      id: 5,
      title: 'Giãn cơ toàn thân',
      category: 'stretch',
      duration: '12 phút',
      difficulty: 'Dễ',
      color: 'from-orange-500 to-red-600',
      description: 'Giãn cơ nhẹ nhàng giúp giảm căng cứng',
      benefits: ['Giảm đau nhức', 'Tăng linh hoạt', 'Thư giãn cơ bắp']
    },
    {
      id: 6,
      title: 'Yoga thư giãn',
      category: 'yoga',
      duration: '20 phút',
      difficulty: 'Trung bình',
      color: 'from-pink-500 to-purple-600',
      description: 'Các tư thế yoga giúp thả lỏng và nghỉ ngơi',
      benefits: ['Giảm stress', 'Cải thiện giấc ngủ', 'Tăng sự bình yên']
    }
  ];

  const filteredExercises = selectedCategory === 'all'
    ? exercises
    : exercises.filter(ex => ex.category === selectedCategory);

  return (
    <div className="min-h-screen pb-20">
      <div className="max-w-md mx-auto">
        {/* Header */}
        <div className="bg-gradient-to-r from-green-600 to-emerald-600 dark:from-green-700 dark:to-emerald-700 rounded-b-[2rem] shadow-lg">
          <div className="px-6 pt-12 pb-8">
            <h1 className="text-white mb-2">Bài tập thể dục</h1>
            <p className="text-green-100 opacity-90">Chọn bài tập phù hợp với bạn</p>
          </div>
        </div>

        {/* Stats */}
        <div className="px-4 -mt-6 mb-6">
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-4">
            <div className="flex items-center justify-around">
              <div className="text-center">
                <div className="flex items-center justify-center gap-1 mb-1">
                  <Clock size={18} className="text-blue-600" />
                  <span className="text-sm text-gray-500">Hôm nay</span>
                </div>
                <p className="font-heading text-gray-800 dark:text-gray-200">25 phút</p>
              </div>
              <div className="w-px h-10 bg-gray-200 dark:bg-gray-700"></div>
              <div className="text-center">
                <div className="flex items-center justify-center gap-1 mb-1">
                  <Target size={18} className="text-green-600" />
                  <span className="text-sm text-gray-500 dark:text-gray-400">Mục tiêu</span>
                </div>
                <p className="font-heading text-gray-800 dark:text-gray-200">30 phút</p>
              </div>
              <div className="w-px h-10 bg-gray-200 dark:bg-gray-700"></div>
              <div className="text-center">
                <div className="flex items-center justify-center gap-1 mb-1">
                  <TrendingUp size={18} className="text-purple-600" />
                  <span className="text-sm text-gray-500 dark:text-gray-400">Tuần này</span>
                </div>
                <p className="font-heading text-gray-800 dark:text-gray-200">120 phút</p>
              </div>
            </div>
          </div>
        </div>

        {/* Categories */}
        <div className="px-4 mb-6">
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-5 py-2 rounded-full whitespace-nowrap transition-all ${
                  selectedCategory === cat.id
                    ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-md'
                    : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-gray-700 hover:border-indigo-300'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Exercise List */}
        <div className="px-4 space-y-4 pb-4">
          {filteredExercises.map((exercise) => (
            <div key={exercise.id} className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
              <div className={`bg-gradient-to-r ${exercise.color} p-5`}>
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h3 className="text-white mb-1">{exercise.title}</h3>
                    <p className="text-white/90 text-sm">{exercise.description}</p>
                  </div>
                  <button className="bg-white/20 backdrop-blur-sm p-3 rounded-full hover:bg-white/30 transition-all">
                    <Play size={20} className="text-white" fill="white" />
                  </button>
                </div>
                <div className="flex gap-3 text-white/90 text-sm">
                  <span className="flex items-center gap-1">
                    <Clock size={16} />
                    {exercise.duration}
                  </span>
                  <span>•</span>
                  <span>{exercise.difficulty}</span>
                </div>
              </div>

              <div className="p-4">
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">Lợi ích:</p>
                <div className="flex flex-wrap gap-2">
                  {exercise.benefits.map((benefit, idx) => (
                    <span key={idx} className="px-3 py-1 bg-indigo-50 text-indigo-700 text-xs rounded-full">
                      {benefit}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

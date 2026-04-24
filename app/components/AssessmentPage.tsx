import { useState } from 'react';
import { CheckCircle2, Circle, ArrowRight } from 'lucide-react';

export function AssessmentPage() {
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [showResult, setShowResult] = useState(false);

  const questions = [
    {
      id: 1,
      text: 'Trong 2 tuần qua, bạn có cảm thấy buồn chán hoặc chán nản không?',
      options: ['Không bao giờ', 'Thỉnh thoảng', 'Thường xuyên', 'Luôn luôn']
    },
    {
      id: 2,
      text: 'Bạn có gặp khó khăn trong việc tập trung vào công việc/học tập không?',
      options: ['Không bao giờ', 'Thỉnh thoảng', 'Thường xuyên', 'Luôn luôn']
    },
    {
      id: 3,
      text: 'Bạn có cảm thấy căng thẳng hoặc lo lắng quá mức không?',
      options: ['Không bao giờ', 'Thỉnh thoảng', 'Thường xuyên', 'Luôn luôn']
    },
    {
      id: 4,
      text: 'Giấc ngủ của bạn có bị ảnh hưởng không?',
      options: ['Ngủ ngon', 'Đôi khi mất ngủ', 'Thường mất ngủ', 'Không ngủ được']
    },
    {
      id: 5,
      text: 'Bạn có cảm thấy mệt mỏi hoặc thiếu năng lượng không?',
      options: ['Không bao giờ', 'Thỉnh thoảng', 'Thường xuyên', 'Luôn luôn']
    }
  ];

  const handleAnswer = (questionId: number, answerIndex: number) => {
    setSelectedAnswers(prev => ({ ...prev, [questionId]: answerIndex }));
  };

  const calculateResult = () => {
    const total = Object.values(selectedAnswers).reduce((sum, val) => sum + val, 0);
    const maxScore = questions.length * 3;
    const percentage = (total / maxScore) * 100;

    if (percentage <= 30) {
      return {
        level: 'Tốt',
        color: 'from-green-500 to-emerald-600',
        message: 'Tuyệt vời! Bạn đang có tình trạng tâm lý khá ổn định. Hãy duy trì lối sống lành mạnh!',
        icon: '😊'
      };
    } else if (percentage <= 60) {
      return {
        level: 'Trung bình',
        color: 'from-yellow-500 to-orange-600',
        message: 'Bạn có một số dấu hiệu stress. Hãy thử các bài tập thư giãn và tập luyện thể dục.',
        icon: '😐'
      };
    } else {
      return {
        level: 'Cần chú ý',
        color: 'from-red-500 to-pink-600',
        message: 'Bạn có dấu hiệu stress cao. Nên trao đổi với chuyên gia tâm lý hoặc người thân.',
        icon: '😟'
      };
    }
  };

  const handleSubmit = () => {
    if (Object.keys(selectedAnswers).length === questions.length) {
      setShowResult(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const result = showResult ? calculateResult() : null;

  if (showResult && result) {
    return (
      <div className="min-h-screen pb-20">
        <div className="max-w-md mx-auto px-4 py-8">
          <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-lg p-6 mb-6">
            <div className="text-center mb-6">
              <div className="text-6xl mb-4">{result.icon}</div>
              <h2 className="mb-2">Kết quả đánh giá</h2>
              <div className={`inline-block bg-gradient-to-r ${result.color} text-white px-6 py-2 rounded-full`}>
                {result.level}
              </div>
            </div>

            <div className="bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-indigo-900/30 dark:to-purple-900/30 rounded-2xl p-5 mb-6">
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">{result.message}</p>
            </div>

            <div className="space-y-3">
              <h3 className="text-gray-800 dark:text-gray-200">Gợi ý cho bạn:</h3>
              <div className="space-y-2">
                <div className="flex items-start gap-3 p-3 bg-blue-50 rounded-xl">
                  <CheckCircle2 size={20} className="text-blue-600 flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-gray-700">Thực hiện bài tập thở sâu 5-10 phút mỗi ngày</p>
                </div>
                <div className="flex items-start gap-3 p-3 bg-green-50 rounded-xl">
                  <CheckCircle2 size={20} className="text-green-600 flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-gray-700">Tập thể dục ít nhất 30 phút mỗi ngày</p>
                </div>
                <div className="flex items-start gap-3 p-3 bg-purple-50 rounded-xl">
                  <CheckCircle2 size={20} className="text-purple-600 flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-gray-700">Chia sẻ cảm xúc với bạn bè hoặc người thân</p>
                </div>
              </div>
            </div>

            <button
              onClick={() => {
                setShowResult(false);
                setSelectedAnswers({});
              }}
              className="w-full mt-6 bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-4 rounded-2xl hover:shadow-lg transition-all active:scale-[0.98]"
            >
              Làm lại bài đánh giá
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-20">
      <div className="max-w-md mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-6">
          <h1 className="mb-2 text-gray-900 dark:text-gray-100">Đánh giá tâm lý</h1>
          <p className="text-gray-600 dark:text-gray-400">
            Trả lời các câu hỏi dưới đây để đánh giá tình trạng tâm lý của bạn
          </p>
        </div>

        {/* Progress */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm text-gray-600 dark:text-gray-400">Tiến độ</span>
            <span className="text-sm font-heading text-primary">
              {Object.keys(selectedAnswers).length}/{questions.length}
            </span>
          </div>
          <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-indigo-600 to-purple-600 transition-all duration-500"
              style={{ width: `${(Object.keys(selectedAnswers).length / questions.length) * 100}%` }}
            />
          </div>
        </div>

        {/* Questions */}
        <div className="space-y-6">
          {questions.map((question) => (
            <div key={question.id} className="bg-white dark:bg-gray-800 rounded-2xl p-5 shadow-sm border border-gray-100 dark:border-gray-700">
              <h3 className="mb-4 text-gray-800 dark:text-gray-200">{question.text}</h3>
              <div className="space-y-2">
                {question.options.map((option, index) => {
                  const isSelected = selectedAnswers[question.id] === index;
                  return (
                    <button
                      key={index}
                      onClick={() => handleAnswer(question.id, index)}
                      className={`w-full flex items-center gap-3 p-4 rounded-xl transition-all ${
                        isSelected
                          ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-md'
                          : 'bg-gray-50 dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300'
                      }`}
                    >
                      {isSelected ? (
                        <CheckCircle2 size={20} className="flex-shrink-0" />
                      ) : (
                        <Circle size={20} className="flex-shrink-0" />
                      )}
                      <span className="text-left">{option}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Submit Button */}
        <button
          onClick={handleSubmit}
          disabled={Object.keys(selectedAnswers).length !== questions.length}
          className={`fixed bottom-20 left-4 right-4 max-w-md mx-auto py-4 rounded-2xl transition-all flex items-center justify-center gap-2 ${
            Object.keys(selectedAnswers).length === questions.length
              ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg hover:shadow-xl active:scale-[0.98]'
              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
          }`}
        >
          <span>Xem kết quả</span>
          <ArrowRight size={20} />
        </button>
      </div>
    </div>
  );
}

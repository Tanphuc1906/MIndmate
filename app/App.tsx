import { useState } from "react";
import { MobileBottomNav } from "@/app/components/MobileBottomNav";
import { HomePage } from "@/app/components/HomePage";
import { AssessmentPage } from "@/app/components/AssessmentPage";
import { ExercisePage } from "@/app/components/ExercisePage";
import { ChatPage } from "@/app/components/ChatPage";
import { ThemeToggle } from "@/app/components/ThemeToggle";

export default function App() {
  const [currentPage, setCurrentPage] = useState<string>('home');

  const handleNavigate = (page: string) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50 dark:from-gray-900 dark:via-purple-950 dark:to-gray-900 relative overflow-hidden">
      {/* Decorative background patterns */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-0 w-96 h-96 bg-purple-300/20 dark:bg-purple-500/10 rounded-full blur-3xl animate-blob"></div>
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-300/20 dark:bg-blue-500/10 rounded-full blur-3xl animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-0 left-1/2 w-96 h-96 bg-pink-300/20 dark:bg-pink-500/10 rounded-full blur-3xl animate-blob animation-delay-4000"></div>
      </div>

      <div className="relative z-10">
        {currentPage === 'home' && <HomePage />}
        {currentPage === 'assessment' && <AssessmentPage />}
        {currentPage === 'exercise' && <ExercisePage />}
        {currentPage === 'chat' && <ChatPage />}

        <MobileBottomNav currentPage={currentPage} onNavigate={handleNavigate} />
        <ThemeToggle />
      </div>
    </div>
  );
}

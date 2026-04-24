import { Button } from "@/app/components/ui/button";
import { ChevronRight, PlayCircle } from "lucide-react";
import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback";

export function Hero() {
  return (
    <div className="relative h-[600px] overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1657954563624-25c38c199f3b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhc3Nhc3NpbiUyMG1lZGlldmFsJTIwY2l0eXxlbnwxfHx8fDE3Njg3OTc0MTZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Assassin's Creed Background"
          className="w-full h-full object-cover"
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent"></div>
      </div>

      {/* Content */}
      <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center">
        <div className="max-w-2xl">
          <div className="inline-block mb-4 px-4 py-1 bg-red-600/20 border border-red-600 text-red-500 text-sm rounded-full">
            Master the Creed
          </div>
          <h1 className="text-5xl md:text-7xl text-white mb-6">
            Your Ultimate <span className="text-red-600">Assassin's Creed</span> Guide
          </h1>
          <p className="text-xl text-gray-300 mb-8">
            Discover hidden secrets, master combat techniques, and connect with fellow assassins. 
            Your journey through history starts here.
          </p>
          <div className="flex flex-wrap gap-4">
            <Button className="bg-red-600 hover:bg-red-700 text-white px-8 py-6 text-lg">
              Explore Guides
              <ChevronRight className="ml-2 h-5 w-5" />
            </Button>
            <Button variant="outline" className="border-white text-white hover:bg-white/10 px-8 py-6 text-lg">
              <PlayCircle className="mr-2 h-5 w-5" />
              Watch Trailer
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

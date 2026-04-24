import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/app/components/ui/card";
import { Badge } from "@/app/components/ui/badge";
import { Button } from "@/app/components/ui/button";
import { BookOpen, Star, TrendingUp, Users } from "lucide-react";
import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback";

const games = [
  {
    id: 1,
    title: "Assassin's Creed Valhalla",
    description: "Master the Viking age, conquer England, and build your settlement",
    image: "https://images.unsplash.com/photo-1704430368686-4007d9b46c68?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbmNpZW50JTIwYXJjaGl0ZWN0dXJlJTIwcm9vZnRvcHxlbnwxfHx8fDE3Njg3OTc0MTZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    guides: 156,
    rating: 4.8,
    trending: true,
  },
  {
    id: 2,
    title: "Assassin's Creed Odyssey",
    description: "Explore ancient Greece, forge your legend in the Peloponnesian War",
    image: "https://images.unsplash.com/photo-1757083840090-17a7bfca08c0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpZXZhbCUyMHdlYXBvbnMlMjBzd29yZHxlbnwxfHx8fDE3Njg3OTc0MTd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    guides: 243,
    rating: 4.9,
    trending: false,
  },
  {
    id: 3,
    title: "Assassin's Creed Origins",
    description: "Discover the birth of the Brotherhood in ancient Egypt",
    image: "https://images.unsplash.com/photo-1569577976786-b530a0510682?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYXJrb3VyJTIwdXJiYW58ZW58MXx8fHwxNzY4Nzk3NDE3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    guides: 198,
    rating: 4.7,
    trending: false,
  },
  {
    id: 4,
    title: "Assassin's Creed Unity",
    description: "Navigate the French Revolution in beautiful Paris",
    image: "https://images.unsplash.com/photo-1657954563624-25c38c199f3b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhc3Nhc3NpbiUyMG1lZGlldmFsJTIwY2l0eXxlbnwxfHx8fDE3Njg3OTc0MTZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    guides: 167,
    rating: 4.6,
    trending: true,
  },
];

const categories = [
  { name: "Walkthrough", icon: BookOpen, count: 342 },
  { name: "Combat Tips", icon: Star, count: 189 },
  { name: "Collectibles", icon: TrendingUp, count: 256 },
  { name: "Builds", icon: Users, count: 124 },
];

export function GameGuides() {
  return (
    <section id="guides" className="py-20 bg-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl text-white mb-4">
            Game <span className="text-red-600">Guides</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Comprehensive guides for every Assassin's Creed game. Learn strategies, find collectibles, 
            and master every aspect of gameplay.
          </p>
        </div>

        {/* Categories */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {categories.map((category) => (
            <Card key={category.name} className="bg-gray-900 border-gray-800 hover:border-red-600 transition-colors cursor-pointer">
              <CardContent className="pt-6">
                <div className="flex flex-col items-center text-center">
                  <category.icon className="h-8 w-8 text-red-600 mb-3" />
                  <h3 className="text-white mb-1">{category.name}</h3>
                  <p className="text-sm text-gray-400">{category.count} guides</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Game Cards */}
        <div className="grid md:grid-cols-2 gap-6">
          {games.map((game) => (
            <Card key={game.id} className="bg-gray-900 border-gray-800 hover:border-red-600 transition-all overflow-hidden group">
              <div className="relative h-48 overflow-hidden">
                <ImageWithFallback
                  src={game.image}
                  alt={game.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent"></div>
                {game.trending && (
                  <Badge className="absolute top-4 right-4 bg-red-600 text-white">
                    Trending
                  </Badge>
                )}
              </div>
              <CardHeader>
                <CardTitle className="text-white text-xl">{game.title}</CardTitle>
                <CardDescription className="text-gray-400">
                  {game.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-4 text-sm text-gray-400">
                    <div className="flex items-center gap-1">
                      <BookOpen className="h-4 w-4" />
                      <span>{game.guides} guides</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-yellow-500 text-yellow-500" />
                      <span>{game.rating}</span>
                    </div>
                  </div>
                </div>
                <Button className="w-full bg-red-600 hover:bg-red-700 text-white">
                  View Guides
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

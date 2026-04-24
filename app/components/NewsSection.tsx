import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/app/components/ui/card";
import { Badge } from "@/app/components/ui/badge";
import { Button } from "@/app/components/ui/button";
import { Calendar, Clock } from "lucide-react";
import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback";

const newsArticles = [
  {
    id: 1,
    title: "New DLC Announced for Assassin's Creed Valhalla",
    excerpt: "Ubisoft reveals exciting new expansion content coming this spring with new regions to explore and legendary characters to meet.",
    image: "https://images.unsplash.com/photo-1704430368686-4007d9b46c68?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbmNpZW50JTIwYXJjaGl0ZWN0dXJlJTIwcm9vZnRvcHxlbnwxfHx8fDE3Njg3OTc0MTZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "News",
    date: "Jan 18, 2026",
    readTime: "5 min read",
  },
  {
    id: 2,
    title: "Top 10 Most Challenging Boss Fights in AC Series",
    excerpt: "We rank the toughest adversaries you've faced throughout the Assassin's Creed franchise.",
    image: "https://images.unsplash.com/photo-1757083840090-17a7bfca08c0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpZXZhbCUyMHdlYXBvbnMlMjBzd29yZHxlbnwxfHx8fDE3Njg3OTc0MTd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Features",
    date: "Jan 17, 2026",
    readTime: "8 min read",
  },
  {
    id: 3,
    title: "Complete Lore Timeline: From Origins to Valhalla",
    excerpt: "A comprehensive breakdown of the Assassin's Creed timeline spanning thousands of years of history.",
    image: "https://images.unsplash.com/photo-1569577976786-b530a0510682?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYXJrb3VyJTIwdXJiYW58ZW58MXx8fHwxNzY4Nzk3NDE3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    category: "Lore",
    date: "Jan 15, 2026",
    readTime: "12 min read",
  },
];

export function NewsSection() {
  return (
    <section id="news" className="py-20 bg-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl text-white mb-4">
            Latest <span className="text-red-600">News</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Stay updated with the latest news, updates, and features from the Assassin's Creed universe.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {newsArticles.map((article) => (
            <Card key={article.id} className="bg-gray-900 border-gray-800 hover:border-red-600 transition-all overflow-hidden group">
              <div className="relative h-48 overflow-hidden">
                <ImageWithFallback
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent"></div>
                <Badge className="absolute top-4 left-4 bg-red-600 text-white">
                  {article.category}
                </Badge>
              </div>
              <CardHeader>
                <CardTitle className="text-white text-xl hover:text-red-500 cursor-pointer transition-colors">
                  {article.title}
                </CardTitle>
                <CardDescription className="text-gray-400">
                  {article.excerpt}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between text-sm text-gray-400 mb-4">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    <span>{article.date}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4" />
                    <span>{article.readTime}</span>
                  </div>
                </div>
                <Button variant="outline" className="w-full border-red-600 text-red-500 hover:bg-red-600 hover:text-white">
                  Read More
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button className="bg-red-600 hover:bg-red-700 text-white px-8">
            View All News
          </Button>
        </div>
      </div>
    </section>
  );
}

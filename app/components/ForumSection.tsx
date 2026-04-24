import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/app/components/ui/card";
import { Badge } from "@/app/components/ui/badge";
import { Button } from "@/app/components/ui/button";
import { Avatar, AvatarFallback } from "@/app/components/ui/avatar";
import { MessageCircle, ThumbsUp, Eye, Pin, TrendingUp } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/app/components/ui/tabs";

const forumThreads = [
  {
    id: 1,
    title: "Best Build for AC Valhalla Endgame?",
    author: "EzioAuditore",
    authorInitials: "EA",
    category: "Gameplay",
    replies: 47,
    views: 1823,
    likes: 156,
    isPinned: true,
    timeAgo: "2 hours ago",
  },
  {
    id: 2,
    title: "Hidden Blade Locations in Odyssey - Complete Guide",
    author: "AltairIbnLaAhad",
    authorInitials: "AI",
    category: "Guides",
    replies: 32,
    views: 2456,
    likes: 289,
    isPinned: false,
    timeAgo: "5 hours ago",
  },
  {
    id: 3,
    title: "Theory: The Next AC Game Location Revealed?",
    author: "ConnorKenway",
    authorInitials: "CK",
    category: "Discussion",
    replies: 94,
    views: 5621,
    likes: 421,
    isPinned: true,
    timeAgo: "1 day ago",
  },
  {
    id: 4,
    title: "AC Origins vs AC Odyssey: Which one should I play first?",
    author: "BayekOfSiwa",
    authorInitials: "BS",
    category: "Questions",
    replies: 68,
    views: 3124,
    likes: 195,
    isPinned: false,
    timeAgo: "2 days ago",
  },
  {
    id: 5,
    title: "Parkour Tips and Tricks - Advanced Techniques",
    author: "EdwardKenway",
    authorInitials: "EK",
    category: "Tutorials",
    replies: 23,
    views: 1567,
    likes: 234,
    isPinned: false,
    timeAgo: "3 days ago",
  },
];

const hotTopics = [
  { name: "Game Updates", posts: 1234 },
  { name: "Lore Discussion", posts: 892 },
  { name: "Bug Reports", posts: 456 },
  { name: "Fan Art", posts: 2341 },
];

export function ForumSection() {
  return (
    <section id="forum" className="py-20 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl text-white mb-4">
            Community <span className="text-red-600">Forum</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Join thousands of assassins discussing strategies, sharing discoveries, and connecting 
            with fellow fans of the series.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Forum Content */}
          <div className="lg:col-span-2">
            <Tabs defaultValue="recent" className="w-full">
              <TabsList className="grid w-full grid-cols-3 bg-gray-900 mb-6">
                <TabsTrigger value="recent" className="data-[state=active]:bg-red-600">
                  Recent
                </TabsTrigger>
                <TabsTrigger value="trending" className="data-[state=active]:bg-red-600">
                  Trending
                </TabsTrigger>
                <TabsTrigger value="popular" className="data-[state=active]:bg-red-600">
                  Popular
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
                              Posted by <span className="text-red-500">{thread.author}</span> • {thread.timeAgo}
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
                          <span>{thread.replies} replies</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Eye className="h-4 w-4" />
                          <span>{thread.views.toLocaleString()} views</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <ThumbsUp className="h-4 w-4" />
                          <span>{thread.likes} likes</span>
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
                              Posted by <span className="text-red-500">{thread.author}</span> • {thread.timeAgo}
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
                          <span>{thread.replies} replies</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Eye className="h-4 w-4" />
                          <span>{thread.views.toLocaleString()} views</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <ThumbsUp className="h-4 w-4" />
                          <span>{thread.likes} likes</span>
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
                              Posted by <span className="text-red-500">{thread.author}</span> • {thread.timeAgo}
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
                          <span>{thread.replies} replies</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Eye className="h-4 w-4" />
                          <span>{thread.views.toLocaleString()} views</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <ThumbsUp className="h-4 w-4" />
                          <span>{thread.likes} likes</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </TabsContent>
            </Tabs>

            <Button className="w-full mt-6 bg-red-600 hover:bg-red-700 text-white">
              Start a New Discussion
            </Button>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Hot Topics */}
            <Card className="bg-gray-900 border-gray-800">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-red-600" />
                  Hot Topics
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
                <CardTitle className="text-white">Community Stats</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-gray-400">Total Members</span>
                  <span className="text-white">47,823</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-400">Active Today</span>
                  <span className="text-green-500">2,341</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-400">Total Threads</span>
                  <span className="text-white">12,456</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-400">Total Posts</span>
                  <span className="text-white">156,789</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}

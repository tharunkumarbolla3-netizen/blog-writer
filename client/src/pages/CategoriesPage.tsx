import { useState } from 'react';
import { useLocation } from 'wouter';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Code,
  Palette,
  Zap,
  Briefcase,
  Coffee,
  TrendingUp,
} from 'lucide-react';

const categories = [
  {
    id: 'technology',
    name: 'Technology',
    icon: Code,
    description:
      'Web development, programming, software engineering, and tech trends.',
    count: 24,
    color: 'text-blue-600',
    bgColor: 'bg-blue-50 dark:bg-blue-950/20',
  },
  {
    id: 'design',
    name: 'Design',
    icon: Palette,
    description: 'UI/UX design, graphic design, and creative inspiration.',
    count: 18,
    color: 'text-purple-600',
    bgColor: 'bg-purple-50 dark:bg-purple-950/20',
  },
  {
    id: 'productivity',
    name: 'Productivity',
    icon: Zap,
    description: 'Tips, tools, and techniques to boost your workflow.',
    count: 15,
    color: 'text-amber-600',
    bgColor: 'bg-amber-50 dark:bg-amber-950/20',
  },
  {
    id: 'business',
    name: 'Business',
    icon: Briefcase,
    description: 'Entrepreneurship, startups, marketing, and business strategy.',
    count: 21,
    color: 'text-green-600',
    bgColor: 'bg-green-50 dark:bg-green-950/20',
  },
  {
    id: 'lifestyle',
    name: 'Lifestyle',
    icon: Coffee,
    description: 'Health, wellness, personal development, and life balance.',
    count: 12,
    color: 'text-rose-600',
    bgColor: 'bg-rose-50 dark:bg-rose-950/20',
  },
  {
    id: 'trending',
    name: 'Trending',
    icon: TrendingUp,
    description: 'Hot topics and popular discussions happening right now.',
    count: 8,
    color: 'text-orange-600',
    bgColor: 'bg-orange-50 dark:bg-orange-950/20',
  },
];

export default function CategoriesPage() {
  const [, setLocation] = useLocation();

  const handleCategoryClick = (categoryName: string) => {
    // Navigate to home with category filter
    setLocation(`/?category=${categoryName}`);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        <section className="bg-gradient-to-b from-background to-muted/20 border-b">
          <div className="container mx-auto px-6 py-16 max-w-4xl text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 font-[Poppins]">
              Explore Categories
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto font-[Inter]">
              Discover content organized by topics that interest you. Browse
              through our categories to find articles on your favorite subjects.
            </p>
          </div>
        </section>

        <section className="container mx-auto px-6 py-12 max-w-5xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {categories.map((category) => {
              const Icon = category.icon;
              return (
                <Card
                  key={category.id}
                  className="hover-elevate active-elevate-2 cursor-pointer transition-all"
                  onClick={() => handleCategoryClick(category.name)}
                  data-testid={`card-category-${category.id}`}
                >
                  <CardHeader>
                    <div className="flex items-start justify-between mb-2">
                      <div
                        className={`flex items-center justify-center w-12 h-12 rounded-full ${category.bgColor}`}
                      >
                        <Icon className={`w-6 h-6 ${category.color}`} />
                      </div>
                      <Badge variant="secondary" data-testid={`badge-count-${category.id}`}>
                        {category.count} posts
                      </Badge>
                    </div>
                    <CardTitle className="text-xl font-[Poppins]">
                      {category.name}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground text-sm">
                      {category.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

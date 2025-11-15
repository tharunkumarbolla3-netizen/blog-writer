import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import SearchFilters from '@/components/SearchFilters';
import PostGrid from '@/components/PostGrid';
import Footer from '@/components/Footer';
import type { Post as DbPost } from '@shared/schema';
import type { Post } from '@/components/PostCard';
import { format } from 'date-fns';

function transformPost(dbPost: DbPost): Post {
  return {
    id: dbPost.id,
    title: dbPost.title,
    excerpt: dbPost.excerpt,
    category: dbPost.category,
    image: dbPost.image || '',
    date: format(new Date(dbPost.createdAt), 'MMM d, yyyy'),
    readTime: dbPost.readTime,
  };
}

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  const { data: posts = [], isLoading } = useQuery<DbPost[]>({
    queryKey: ['/api/posts', activeCategory, searchQuery],
    queryFn: async () => {
      const params = new URLSearchParams();
      if (activeCategory !== 'All') {
        params.append('category', activeCategory);
      }
      if (searchQuery) {
        params.append('query', searchQuery);
      }
      const url = `/api/posts${params.toString() ? '?' + params.toString() : ''}`;
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error('Failed to fetch posts');
      }
      return response.json();
    },
  });

  const transformedPosts = posts.map(transformPost);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <HeroSection />
      <SearchFilters
        onSearch={setSearchQuery}
        onCategoryChange={setActiveCategory}
        activeCategory={activeCategory}
      />
      {isLoading ? (
        <div className="container mx-auto px-6 py-16 text-center">
          <p className="text-muted-foreground">Loading posts...</p>
        </div>
      ) : (
        <PostGrid posts={transformedPosts} />
      )}
      <Footer />
    </div>
  );
}

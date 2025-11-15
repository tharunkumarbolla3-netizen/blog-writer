import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Calendar, Clock } from 'lucide-react';
import { Link } from 'wouter';

export interface Post {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  image: string;
  date: string;
  readTime: string;
}

interface PostCardProps {
  post: Post;
}

export default function PostCard({ post }: PostCardProps) {
  return (
    <Card
      className="overflow-hidden hover-elevate active-elevate-2 transition-all cursor-pointer h-full flex flex-col"
      data-testid={`card-post-${post.id}`}
    >
      <Link href={`/post/${post.id}`}>
        <a className="block">
          <div className="aspect-video overflow-hidden bg-muted">
            <img
              src={post.image}
              alt={post.title}
              className="w-full h-full object-cover transition-transform hover:scale-105"
              data-testid={`img-post-${post.id}`}
            />
          </div>
        </a>
      </Link>
      <CardHeader className="flex-1">
        <div className="flex items-center gap-2 mb-2">
          <Badge variant="secondary" data-testid={`badge-category-${post.id}`}>
            {post.category}
          </Badge>
        </div>
        <Link href={`/post/${post.id}`}>
          <a className="block">
            <h3
              className="text-xl font-semibold leading-tight hover:text-primary transition-colors font-[Poppins]"
              data-testid={`text-title-${post.id}`}
            >
              {post.title}
            </h3>
          </a>
        </Link>
        <p
          className="text-sm text-muted-foreground mt-2 line-clamp-2 font-[Inter]"
          data-testid={`text-excerpt-${post.id}`}
        >
          {post.excerpt}
        </p>
      </CardHeader>
      <CardFooter className="flex items-center gap-4 text-xs text-muted-foreground border-t pt-4">
        <div className="flex items-center gap-1" data-testid={`text-date-${post.id}`}>
          <Calendar className="w-3 h-3" />
          {post.date}
        </div>
        <div className="flex items-center gap-1" data-testid={`text-readtime-${post.id}`}>
          <Clock className="w-3 h-3" />
          {post.readTime}
        </div>
      </CardFooter>
    </Card>
  );
}

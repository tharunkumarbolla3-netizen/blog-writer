import PostCard, { type Post } from './PostCard';

interface PostGridProps {
  posts: Post[];
}

export default function PostGrid({ posts }: PostGridProps) {
  if (posts.length === 0) {
    return (
      <div className="container mx-auto px-6 py-16 text-center">
        <p className="text-muted-foreground text-lg" data-testid="text-no-posts">
          No posts found. Try adjusting your search or filters.
        </p>
      </div>
    );
  }

  return (
    <section className="container mx-auto px-6 py-12">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {posts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    </section>
  );
}

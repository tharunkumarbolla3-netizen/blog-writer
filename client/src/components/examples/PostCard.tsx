import PostCard from '../PostCard';
import postImage from '@assets/generated_images/Web_development_blog_post_b74e93cd.png';

export default function PostCardExample() {
  const post = {
    id: '1',
    title: 'Getting Started with Modern Web Development',
    excerpt: 'Learn the fundamentals of building modern web applications with React, TypeScript, and Tailwind CSS.',
    category: 'Technology',
    image: postImage,
    date: 'Nov 10, 2025',
    readTime: '5 min read',
  };

  return (
    <div className="max-w-sm">
      <PostCard post={post} />
    </div>
  );
}

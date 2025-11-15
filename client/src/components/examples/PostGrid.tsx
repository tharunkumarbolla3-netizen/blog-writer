import PostGrid from '../PostGrid';
import webDevImage from '@assets/generated_images/Web_development_blog_post_b74e93cd.png';
import designImage from '@assets/generated_images/Design_principles_blog_post_2dfae442.png';
import productivityImage from '@assets/generated_images/Productivity_tips_blog_post_e088c99a.png';

export default function PostGridExample() {
  const posts = [
    {
      id: '1',
      title: 'Getting Started with Modern Web Development',
      excerpt: 'Learn the fundamentals of building modern web applications.',
      category: 'Technology',
      image: webDevImage,
      date: 'Nov 10, 2025',
      readTime: '5 min read',
    },
    {
      id: '2',
      title: 'Design Principles for Better UX',
      excerpt: 'Explore essential design principles that improve user experience.',
      category: 'Design',
      image: designImage,
      date: 'Nov 12, 2025',
      readTime: '7 min read',
    },
    {
      id: '3',
      title: 'Boost Your Productivity',
      excerpt: 'Practical tips and tools to enhance your daily workflow.',
      category: 'Productivity',
      image: productivityImage,
      date: 'Nov 14, 2025',
      readTime: '4 min read',
    },
  ];

  return <PostGrid posts={posts} />;
}

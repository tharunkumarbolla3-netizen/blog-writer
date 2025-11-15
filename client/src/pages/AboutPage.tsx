import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Feather, Users, Target, Heart } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        <section className="bg-gradient-to-b from-background to-muted/20 border-b">
          <div className="container mx-auto px-6 py-16 max-w-4xl">
            <div className="text-center mb-12">
              <div className="flex items-center justify-center w-20 h-20 rounded-full bg-primary mx-auto mb-6">
                <Feather className="w-10 h-10 text-primary-foreground" />
              </div>
              <h1 className="text-4xl md:text-5xl font-bold mb-4 font-[Poppins]">
                About BlueNote Blog
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto font-[Inter]">
                A platform for writers and readers to share ideas, stories, and
                expertise on topics that matter.
              </p>
            </div>
          </div>
        </section>

        <section className="container mx-auto px-6 py-12 max-w-4xl">
          <div className="prose prose-lg max-w-none mb-12">
            <h2 className="text-2xl font-bold mb-4 font-[Poppins]">Our Story</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              BlueNote Blog was created with a simple mission: to provide a
              beautiful, distraction-free space where writers can share their
              thoughts and readers can discover compelling content. We believe
              that everyone has a story to tell, and we're here to help you tell
              yours.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Whether you're a seasoned writer or just getting started, BlueNote
              Blog offers the tools and community you need to publish your best
              work and connect with readers who care about the same topics you do.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 mb-4">
                  <Users className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="text-lg">Community First</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Build connections with like-minded writers and readers who share
                  your passions and interests.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 mb-4">
                  <Target className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="text-lg">Quality Content</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  We focus on delivering high-quality, thoughtful content that adds
                  value to our readers' lives.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 mb-4">
                  <Heart className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="text-lg">Writer Friendly</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Powerful tools and an intuitive editor make it easy to craft and
                  publish beautiful posts.
                </p>
              </CardContent>
            </Card>
          </div>

          <Card className="bg-primary/5 border-primary/20">
            <CardHeader>
              <CardTitle>Join Our Community</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">
                Ready to start sharing your ideas? Create your first post today and
                become part of our growing community of writers and readers.
              </p>
              <a
                href="/create"
                className="text-primary font-medium hover:underline"
                data-testid="link-join-community"
              >
                Get Started →
              </a>
            </CardContent>
          </Card>
        </section>
      </main>

      <Footer />
    </div>
  );
}

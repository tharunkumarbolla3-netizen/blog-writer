import heroImage from '@assets/generated_images/Hero_workspace_illustration_2d539edf.png';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { Link } from 'wouter';

export default function HeroSection() {
  return (
    <section className="border-b bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-6 py-12 md:py-16">
        <div className="flex flex-col md:flex-row items-center justify-between gap-10">
          <div className="flex-1 max-w-2xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 font-[Poppins] leading-tight">
              Share Your Ideas with the World
            </h1>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed max-w-xl font-[Inter]">
              Join our community of writers and readers. Publish your thoughts,
              stories, and expertise on topics that matter to you.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/create">
                <a data-testid="button-hero-start">
                  <Button size="lg" className="gap-2">
                    Start Writing
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </a>
              </Link>
              <Button size="lg" variant="outline" data-testid="button-hero-explore">
                Explore Posts
              </Button>
            </div>
          </div>
          <div className="flex-1 max-w-lg">
            <img
              src={heroImage}
              alt="Person writing on laptop"
              className="w-full h-auto rounded-lg"
              data-testid="img-hero"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

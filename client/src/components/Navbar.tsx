import { Link } from "wouter";
import { Feather, PenSquare } from "lucide-react";
import { Button } from "@/components/ui/button";

interface NavbarProps {
  showCreateButton?: boolean;
}

export default function Navbar({ showCreateButton = true }: NavbarProps) {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-2 hover-elevate active-elevate-2 rounded-md px-2 py-1 -ml-2"
            data-testid="link-home"
          >
            <div className="flex items-center justify-center w-10 h-10 rounded-full bg-primary">
              <Feather className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-semibold tracking-tight font-[Poppins]">
              BlueNote Blog
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            <Link
              href="/"
              className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors"
              data-testid="link-nav-home"
            >
              Home
            </Link>
            <Link
              href="/about"
              className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors"
              data-testid="link-nav-about"
            >
              About
            </Link>
            <Link
              href="/categories"
              className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors"
              data-testid="link-nav-categories"
            >
              Categories
            </Link>
            <Link
              href="/contact"
              className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors"
              data-testid="link-nav-contact"
            >
              Contact
            </Link>
          </nav>

          {showCreateButton && (
            <Link href="/create" data-testid="link-create-post">
              <Button className="gap-2">
                <PenSquare className="w-4 h-4" />
                <span className="hidden sm:inline">Write a Post</span>
              </Button>
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}

import { Feather } from 'lucide-react';
import { Link } from 'wouter';

export default function Footer() {
  return (
    <footer className="border-t mt-auto">
      <div className="container mx-auto px-6 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <Link
            href="/"
            className="flex items-center gap-2"
            data-testid="link-footer-home"
          >
            <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary">
              <Feather className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="text-sm font-medium text-foreground/80">
              BlueNote Blog
            </span>
          </Link>

          <nav className="flex items-center gap-6 text-sm">
            <Link
              href="/about"
              className="text-muted-foreground hover:text-foreground transition-colors"
              data-testid="link-footer-about"
            >
              About
            </Link>
            <a
              href="#"
              className="text-muted-foreground hover:text-foreground transition-colors"
              data-testid="link-footer-privacy"
            >
              Privacy
            </a>
            <a
              href="#"
              className="text-muted-foreground hover:text-foreground transition-colors"
              data-testid="link-footer-terms"
            >
              Terms
            </a>
            <Link
              href="/contact"
              className="text-muted-foreground hover:text-foreground transition-colors"
              data-testid="link-footer-contact"
            >
              Contact
            </Link>
          </nav>

          <p className="text-xs text-muted-foreground" data-testid="text-copyright">
            © 2025 BlueNote Blog. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

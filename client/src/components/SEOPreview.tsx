import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Globe } from 'lucide-react';

interface SEOPreviewProps {
  title: string;
  description: string;
}

export default function SEOPreview({ title, description }: SEOPreviewProps) {
  const displayTitle = title ? `${title} • BlueNote Blog` : 'BlueNote Blog';
  const displayDescription =
    description.trim().slice(0, 160) ||
    'A short description will be generated from the first paragraph of your content.';

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-base">
          <Globe className="w-4 h-4" />
          SEO Preview
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="bg-muted/50 rounded-md p-4 space-y-2">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Globe className="w-3 h-3" />
            <span>bluenote-blog.replit.app</span>
          </div>
          <h3
            className="text-primary text-lg font-medium font-[Poppins] truncate"
            data-testid="text-seo-title"
          >
            {displayTitle}
          </h3>
          <p
            className="text-sm text-muted-foreground line-clamp-2"
            data-testid="text-seo-description"
          >
            {displayDescription}
          </p>
        </div>
        <p className="text-xs text-muted-foreground mt-3">
          {description.length}/160 characters
        </p>
      </CardContent>
    </Card>
  );
}

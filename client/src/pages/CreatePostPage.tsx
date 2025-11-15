import { useState } from 'react';
import { useLocation } from 'wouter';
import { useMutation } from '@tanstack/react-query';
import { queryClient, apiRequest } from '@/lib/queryClient';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import RichTextEditor from '@/components/RichTextEditor';
import SEOPreview from '@/components/SEOPreview';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { Upload, X } from 'lucide-react';
import type { InsertPost } from '@shared/schema';
import { calculateReadTime, generateExcerpt } from '@/lib/utils';

export default function CreatePostPage() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('<p>Start writing your post here...</p>');
  const [category, setCategory] = useState('');
  const [tags, setTags] = useState('');
  const [visibility, setVisibility] = useState('public');
  const [imagePreview, setImagePreview] = useState('');

  const createPostMutation = useMutation({
    mutationFn: async (post: InsertPost) => {
      const res = await apiRequest('POST', '/api/posts', post);
      return await res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/posts'] });
      toast({
        title: 'Post published',
        description: 'Your post is ready! Redirecting to Home…',
      });
      setTimeout(() => {
        setLocation('/');
      }, 900);
    },
    onError: (error: any) => {
      toast({
        title: 'Failed to publish',
        description: error.message || 'An error occurred while publishing your post.',
        variant: 'destructive',
      });
    },
  });

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      toast({
        title: 'Invalid file',
        description: 'Please choose an image file (JPG/PNG).',
        variant: 'destructive',
      });
      e.target.value = '';
      return;
    }

    const reader = new FileReader();
    reader.onload = (ev) => {
      setImagePreview(ev.target?.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleSaveDraft = () => {
    const draft = {
      title,
      content,
      category,
      tags,
      visibility,
      image: imagePreview,
    };
    localStorage.setItem('draft:new-post', JSON.stringify(draft));
    toast({
      title: 'Draft saved',
      description: 'Your draft has been saved locally.',
    });
  };

  const handlePublish = (e: React.FormEvent) => {
    e.preventDefault();

    const textContent = content.replace(/<[^>]*>/g, '').trim();
    if (!title || !textContent) {
      toast({
        title: 'Missing information',
        description: 'Please complete the required fields: Title and Content.',
        variant: 'destructive',
      });
      return;
    }

    if (!category) {
      toast({
        title: 'Category required',
        description: 'Please select a category for your post.',
        variant: 'destructive',
      });
      return;
    }

    const postData: InsertPost = {
      title,
      content,
      excerpt: generateExcerpt(content),
      category,
      tags: tags.split(',').map(t => t.trim()).filter(Boolean),
      visibility,
      image: imagePreview || null,
      readTime: calculateReadTime(content),
    };

    createPostMutation.mutate(postData);
  };

  const handleCancel = () => {
    const confirmLeave = confirm('Discard changes and go back to Home?');
    if (confirmLeave) {
      setLocation('/');
    }
  };

  const getDescription = () => {
    const div = document.createElement('div');
    div.innerHTML = content;
    return div.innerText || '';
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar showCreateButton={false} />

      <main className="flex-1 bg-muted/20">
        <div className="container mx-auto px-6 py-8 max-w-5xl">
          <div className="mb-6">
            <h1 className="text-3xl font-bold font-[Poppins] mb-2">Create New Post</h1>
            <p className="text-muted-foreground">
              Share your ideas and stories with the community
            </p>
          </div>

          <form onSubmit={handlePublish} className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Post Content</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <Label htmlFor="title">Title *</Label>
                      <Input
                        id="title"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="Enter post title..."
                        required
                        data-testid="input-title"
                        className="mt-1"
                      />
                    </div>

                    <div>
                      <Label>Content *</Label>
                      <div className="mt-1">
                        <RichTextEditor
                          content={content}
                          onChange={setContent}
                          placeholder="Start writing your post here..."
                        />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="image">Featured Image</Label>
                      <div className="mt-1">
                        {imagePreview ? (
                          <div className="relative">
                            <img
                              src={imagePreview}
                              alt="Preview"
                              className="w-full h-48 object-cover rounded-md"
                              data-testid="img-preview"
                            />
                            <Button
                              type="button"
                              variant="destructive"
                              size="sm"
                              className="absolute top-2 right-2"
                              onClick={() => setImagePreview('')}
                              data-testid="button-remove-image"
                            >
                              <X className="w-4 h-4" />
                            </Button>
                          </div>
                        ) : (
                          <label
                            htmlFor="image"
                            className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-md cursor-pointer hover:bg-muted/50 transition-colors"
                          >
                            <Upload className="w-8 h-8 text-muted-foreground mb-2" />
                            <span className="text-sm text-muted-foreground">
                              Click to upload image
                            </span>
                            <Input
                              id="image"
                              type="file"
                              accept="image/*"
                              onChange={handleImageUpload}
                              className="hidden"
                              data-testid="input-image"
                            />
                          </label>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <SEOPreview title={title} description={getDescription()} />
              </div>

              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Post Settings</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <Label htmlFor="category">Category</Label>
                      <Select value={category} onValueChange={setCategory}>
                        <SelectTrigger
                          id="category"
                          className="mt-1"
                          data-testid="select-category"
                        >
                          <SelectValue placeholder="Select category" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Technology">Technology</SelectItem>
                          <SelectItem value="Design">Design</SelectItem>
                          <SelectItem value="Productivity">Productivity</SelectItem>
                          <SelectItem value="Business">Business</SelectItem>
                          <SelectItem value="Lifestyle">Lifestyle</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label htmlFor="tags">Tags</Label>
                      <Input
                        id="tags"
                        value={tags}
                        onChange={(e) => setTags(e.target.value)}
                        placeholder="e.g., react, typescript, web"
                        data-testid="input-tags"
                        className="mt-1"
                      />
                      <p className="text-xs text-muted-foreground mt-1">
                        Separate tags with commas
                      </p>
                    </div>

                    <div>
                      <Label>Visibility</Label>
                      <RadioGroup
                        value={visibility}
                        onValueChange={setVisibility}
                        className="mt-2 space-y-2"
                      >
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem
                            value="public"
                            id="public"
                            data-testid="radio-public"
                          />
                          <Label htmlFor="public" className="font-normal">
                            Public
                          </Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem
                            value="private"
                            id="private"
                            data-testid="radio-private"
                          />
                          <Label htmlFor="private" className="font-normal">
                            Private
                          </Label>
                        </div>
                        <div className="flex items-center space-x-2">
                          <RadioGroupItem
                            value="unlisted"
                            id="unlisted"
                            data-testid="radio-unlisted"
                          />
                          <Label htmlFor="unlisted" className="font-normal">
                            Unlisted
                          </Label>
                        </div>
                      </RadioGroup>
                    </div>
                  </CardContent>
                </Card>

                <div className="flex flex-col gap-3">
                  <Button
                    type="submit"
                    className="w-full"
                    disabled={createPostMutation.isPending}
                    data-testid="button-publish"
                  >
                    {createPostMutation.isPending ? 'Publishing...' : 'Publish Post'}
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    className="w-full"
                    onClick={handleSaveDraft}
                    disabled={createPostMutation.isPending}
                    data-testid="button-save-draft"
                  >
                    Save Draft
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    className="w-full"
                    onClick={handleCancel}
                    disabled={createPostMutation.isPending}
                    data-testid="button-cancel"
                  >
                    Cancel
                  </Button>
                </div>
              </div>
            </div>
          </form>
        </div>
      </main>

      <Footer />
    </div>
  );
}

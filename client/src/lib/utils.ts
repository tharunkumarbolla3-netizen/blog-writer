import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function calculateReadTime(html: string): string {
  // Strip HTML tags and get plain text
  const div = document.createElement('div');
  div.innerHTML = html;
  const text = div.textContent || div.innerText || '';
  
  // Average reading speed is 200 words per minute
  const words = text.trim().split(/\s+/).length;
  const minutes = Math.ceil(words / 200);
  
  return `${minutes} min read`;
}

export function generateExcerpt(html: string, maxLength: number = 160): string {
  // Strip HTML tags and get plain text
  const div = document.createElement('div');
  div.innerHTML = html;
  const text = div.textContent || div.innerText || '';
  
  // Trim to max length and add ellipsis if needed
  const trimmed = text.trim().slice(0, maxLength);
  return trimmed.length < text.trim().length ? trimmed + '...' : trimmed;
}

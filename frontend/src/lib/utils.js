import { clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs) {
  return twMerge(clsx(inputs))
}

// Cross-origin files (like Cloudinary) ignore the HTML `download` attribute -
// the browser just opens them inline instead of downloading. Cloudinary's
// fl_attachment flag forces a real download at the CDN level.
export function toDownloadUrl(url) {
  if (!url) return url;
  if (url.includes("/upload/fl_attachment/")) return url;
  return url.replace("/upload/", "/upload/fl_attachment/");
}

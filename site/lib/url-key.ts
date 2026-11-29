// Manifest URLs end in a slash and page-tree URLs do not, so URLs are compared
// without it.
export function urlKey(url: string): string {
  return url.replace(/\/+$/, '');
}

// robots.txt. While `hideFromSearch` is on, pages carry a noindex tag (so they must stay crawlable for
// search engines to see it), and the CV PDF, which cannot carry a tag, is blocked here.
import { hideFromSearch } from '../data/profile';

export function GET() {
  const lines = ['User-agent: *', hideFromSearch ? 'Disallow: /cv.pdf' : 'Allow: /'];
  return new Response(lines.join('\n') + '\n', { headers: { 'Content-Type': 'text/plain' } });
}

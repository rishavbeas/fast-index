import { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'FastIndex - Bulk URL Indexing Tool',
    short_name: 'FastIndex',
    description: 'Force Google to crawl and index your backlinks and new pages within 24 hours.',
    start_url: '/',
    display: 'standalone',
    background_color: '#050505',
    theme_color: '#8b5cf6',
    icons: [
      {
        src: '/favicon.ico',
        sizes: 'any',
        type: 'image/x-icon',
      },
    ],
  }
}

import { ImageResponse } from 'next/og'

export const runtime = 'edge'

export const alt = 'FastIndex - Bulk URL Indexing Tool'
export const size = {
  width: 1200,
  height: 630,
}

export const contentType = 'image/png'

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: '#050505',
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: 'sans-serif',
          position: 'relative',
        }}
      >
        {/* Background Grid */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: 'linear-gradient(rgba(139, 92, 246, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(139, 92, 246, 0.1) 1px, transparent 1px)',
            backgroundSize: '40px 40px',
            opacity: 0.3,
          }}
        />

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '20px',
            marginBottom: '40px',
          }}
        >
          <div
            style={{
              width: '80px',
              height: '80px',
              background: '#8b5cf6',
              borderRadius: '20px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              fontSize: '48px',
              fontWeight: 'bold',
            }}
          >
            Z
          </div>
          <div
            style={{
              fontSize: '72px',
              fontWeight: '900',
              color: 'white',
              letterSpacing: '-2px',
            }}
          >
            Fast<span style={{ color: '#8b5cf6' }}>Index</span>
          </div>
        </div>

        <div
          style={{
            fontSize: '36px',
            color: 'rgba(255, 255, 255, 0.6)',
            textAlign: 'center',
            maxWidth: '800px',
            lineHeight: '1.4',
          }}
        >
          Force Google to crawl and index your URLs in 24 hours.
          Bulk indexing for SEO experts.
        </div>

        <div
          style={{
            marginTop: '60px',
            display: 'flex',
            gap: '20px',
          }}
        >
          <div
            style={{
              padding: '12px 24px',
              background: '#8b5cf6',
              borderRadius: '12px',
              color: 'white',
              fontSize: '20px',
              fontWeight: 'bold',
            }}
          >
            99.2% Success Rate
          </div>
          <div
            style={{
              padding: '12px 24px',
              background: 'rgba(255, 255, 255, 0.05)',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              borderRadius: '12px',
              color: 'rgba(255, 255, 255, 0.6)',
              fontSize: '20px',
              fontWeight: 'bold',
            }}
          >
            API v3.0 Enabled
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  )
}

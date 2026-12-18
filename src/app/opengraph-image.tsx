import { ImageResponse } from 'next/og';
import { site } from '@/content/site';

export const alt = `${site.name}, ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

/** Share card used by LinkedIn, WhatsApp, X and Slack previews for every page. */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px 80px',
          background: '#FFFFFF',
          color: '#15171C',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 14,
              background: '#15171C',
              color: '#FFFFFF',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 28,
              fontWeight: 700,
            }}
          >
            AQ
          </div>
          <div style={{ fontSize: 30, color: '#596070' }}>abdulqayyum.site</div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 76, fontWeight: 700, letterSpacing: -2, lineHeight: 1.05 }}>{site.name}</div>
          <div style={{ fontSize: 38, color: '#2647D9', marginTop: 18 }}>{site.role}</div>
        </div>
        <div style={{ display: 'flex', gap: 16, fontSize: 26, color: '#596070' }}>
          <span>Team lead at {site.company}</span>
          <span>·</span>
          <span>Next.js, Django, n8n, Make.com</span>
        </div>
      </div>
    ),
    size,
  );
}

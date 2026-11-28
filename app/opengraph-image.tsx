import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { identity } from '@/lib/seo';

export const alt = `${identity.name}: semiconductor and neuromorphic hardware researcher`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

const PAPER = '#F2F1EC';
const INK = '#111111';
const INK_SOFT = '#55544F';
const SIGNAL = '#FF5A1F';

const lineA = 'S M HOZAIFA';
const lineB = 'Hossain';
const kicker = 'Device researcher · Dhaka';
const site = 'hozaifa.dev';

/**
 * The OG renderer needs TTF or OTF data, so each font is fetched from Google Fonts at build time,
 * limited to the characters it draws. Without network access it falls back to the built-in face.
 */
async function googleFont(family: string, text: string) {
  try {
    const url = `https://fonts.googleapis.com/css2?family=${family}&text=${encodeURIComponent(text)}`;
    const css = await (await fetch(url)).text();
    const src = css.match(/src: url\((.+?)\) format\('(opentype|truetype)'\)/);
    if (!src) return null;
    const res = await fetch(src[1]);
    return res.ok ? await res.arrayBuffer() : null;
  } catch {
    return null;
  }
}

async function portrait() {
  try {
    const buf = await readFile(path.join(process.cwd(), 'public', 'headshot.jpg'));
    try {
      const sharp = (await import('sharp')).default;
      const gray = await sharp(buf).grayscale().linear(1.12, -10).resize(520, 520).jpeg({ quality: 84 }).toBuffer();
      return `data:image/jpeg;base64,${gray.toString('base64')}`;
    } catch {
      return `data:image/jpeg;base64,${buf.toString('base64')}`;
    }
  } catch {
    return null;
  }
}

export default async function OpengraphImage() {
  const bio = identity.oneLineBio;
  const [display, serif, mono, headshot] = await Promise.all([
    googleFont('Sofia+Sans+Extra+Condensed:wght@900', lineA),
    googleFont('Newsreader:ital,wght@1,300', lineB),
    googleFont('Spline+Sans+Mono:wght@400', `${kicker}${site}${bio}`.toUpperCase() + `${bio}${site}`),
    portrait(),
  ]);

  const fonts = [
    display && { name: 'Display', data: display, weight: 900 as const, style: 'normal' as const },
    serif && { name: 'Serif', data: serif, weight: 300 as const, style: 'italic' as const },
    mono && { name: 'Mono', data: mono, weight: 400 as const, style: 'normal' as const },
  ].filter((f): f is NonNullable<typeof f> => Boolean(f));

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          background: PAPER,
          color: INK,
          padding: '0 64px',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            height: 78,
            borderBottom: `2px solid ${INK}`,
            fontFamily: 'Mono',
            fontSize: 20,
            letterSpacing: 3,
            textTransform: 'uppercase',
          }}
        >
          <div style={{ display: 'flex', fontFamily: 'Display', fontSize: 40, letterSpacing: 0 }}>SMH</div>
          <div style={{ display: 'flex', color: INK_SOFT }}>{kicker}</div>
        </div>

        <div style={{ display: 'flex', flex: 1, alignItems: 'flex-end', justifyContent: 'space-between', paddingBottom: 56 }}>
          <div style={{ display: 'flex', flexDirection: 'column', maxWidth: headshot ? 720 : 1072 }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                fontFamily: 'Display',
                fontWeight: 900,
                fontSize: 150,
                lineHeight: 0.86,
                letterSpacing: -1,
              }}
            >
              <span>S M</span>
              <svg width="66" height="66" viewBox="0 0 100 100" style={{ margin: '0 16px 0 18px' }}>
                <path d="M50 0C54 34 66 46 100 50C66 54 54 66 50 100C46 66 34 54 0 50C34 46 46 34 50 0Z" fill={SIGNAL} />
              </svg>
              <span>HOZAIFA</span>
            </div>
            <div
              style={{
                display: 'flex',
                fontFamily: 'Serif',
                fontStyle: 'italic',
                fontWeight: 300,
                fontSize: 156,
                lineHeight: 1,
                letterSpacing: -3,
              }}
            >
              {lineB}
            </div>
            <div
              style={{
                display: 'flex',
                marginTop: 28,
                fontFamily: 'Mono',
                fontSize: 21,
                lineHeight: 1.45,
                color: INK_SOFT,
                maxWidth: 700,
              }}
            >
              {bio}
            </div>
            <div style={{ display: 'flex', marginTop: 22, fontFamily: 'Mono', fontSize: 22, letterSpacing: 3, textTransform: 'uppercase' }}>
              {site}
            </div>
          </div>
          {headshot ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={headshot}
              alt={identity.name}
              width={330}
              height={400}
              style={{ objectFit: 'cover', border: `2px solid ${INK}` }}
            />
          ) : null}
        </div>
      </div>
    ),
    { ...size, fonts: fonts.length ? fonts : undefined },
  );
}

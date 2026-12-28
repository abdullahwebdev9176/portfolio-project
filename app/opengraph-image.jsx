import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { ImageResponse } from 'next/og'

export const alt = 'Muhammad Abdullah, Full Stack Developer in Islamabad'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default async function SocialPreview() {
  const portrait = await readFile(join(process.cwd(), 'Assets/Images/Abdullah.jpeg'))
  return new ImageResponse(
    <div style={{
      display: 'flex', width: '100%', height: '100%', alignItems: 'center',
      justifyContent: 'space-between', padding: '74px', background: 'linear-gradient(115deg, #090d16 45%, #172e65)',
      color: '#f8fafc'
    }}>
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <div style={{ fontSize: 30, color: '#93c5fd', marginBottom: 28 }}>Full Stack Developer</div>
        <div style={{ fontSize: 96, fontWeight: 700, letterSpacing: -4 }}>Muhammad</div>
        <div style={{ fontSize: 96, fontWeight: 700, letterSpacing: -4, color: '#60a5fa' }}>Abdullah</div>
        <div style={{ fontSize: 28, marginTop: 42, color: '#cbd5e1' }}>React · Next.js · Node.js · Python</div>
      </div>
      {/* ImageResponse renders JSX to PNG without a browser or the Next.js image optimizer. */}
      <img alt="" width={395} height={395}
        src={`data:image/jpeg;base64,${portrait.toString('base64')}`}
        style={{ objectFit: 'cover', borderRadius: '50%', border: '6px solid #60a5fa' }} />
    </div>,
    size
  )
}

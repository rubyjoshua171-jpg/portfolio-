import { ImageResponse } from 'next/og'

export const alt = 'Ruby Joshua, making things make sense'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: 80, background: '#202820', color: '#f2f1e9' }}>
        <div style={{ display: 'flex', fontSize: 30, color: '#c7df74' }}>RUBY JOSHUA / CAPE TOWN</div>
        <div style={{ display: 'flex', flexDirection: 'column', fontSize: 120, lineHeight: 1.05 }}>
          <span>Making things</span>
          <span style={{ color: '#c7df74' }}>make sense.</span>
        </div>
        <div style={{ display: 'flex', fontSize: 30 }}>Software development student and interface thinker</div>
      </div>
    ),
    size,
  )
}

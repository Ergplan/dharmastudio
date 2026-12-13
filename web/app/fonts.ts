import localFont from 'next/font/local'

// The engine's faces (OFL, licences alongside), self-hosted by next/font.
export const imFell = localFont({
  src: [{ path: './fonts/IMFeENrm28P.ttf', style: 'normal', weight: '400' }, { path: './fonts/IMFeENit28P.ttf', style: 'italic', weight: '400' }],
  variable: '--font-fell', display: 'swap',
})
export const tiro = localFont({ src: './fonts/TiroDevanagariHindi-Regular.ttf', variable: '--font-tiro', display: 'swap', preload: false })
export const spectral = localFont({ src: './fonts/Spectral-Regular.ttf', variable: '--font-spectral', display: 'swap' })

// The illustrated edition's faces, used by the landing page (OFL, see fonts/OFL-cinzel-ebgaramond.txt).
export const cinzel = localFont({ src: './fonts/Cinzelwght.ttf', variable: '--f-cinzel', weight: '400 900', display: 'swap' })
export const cinzelDeco = localFont({ src: './fonts/CinzelDecorative-Bold.ttf', variable: '--f-deco', weight: '700', display: 'swap' })
export const garamond = localFont({
  src: [
    { path: './fonts/EBGaramondwght.ttf', style: 'normal', weight: '400 800' },
    { path: './fonts/EBGaramond-Italicwght.ttf', style: 'italic', weight: '400 800' },
  ],
  variable: '--f-serif', display: 'swap',
})

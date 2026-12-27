import type { Metadata } from 'next'
import './globals.css'
import { OG_IMAGE } from '../lib/seo'

const LOCALE = (process.env.NEXT_PUBLIC_LOCALE as 'kr' | 'en') || 'kr'
const BASE_URL = LOCALE === 'kr' ? 'https://techpulse.co.kr' : 'https://technologypulse.app'
const isKr = LOCALE === 'kr'

export const metadata: Metadata = {
  title: {
    default: isKr ? 'TechPulse — AI·IT·하드웨어 뉴스' : 'TechPulse — AI, Tech & Hardware News',
    template: '%s | TechPulse',
  },
  description: isKr
    ? 'AI, IT 서비스, 하드웨어의 주요 변화와 배경을 한국어로 정리합니다.'
    : 'AI, technology and hardware reporting with context for builders and interested readers.',
  metadataBase: new URL(BASE_URL),
  openGraph: {
    siteName: 'TechPulse',
    type: 'website',
    locale: isKr ? 'ko_KR' : 'en_US',
    url: BASE_URL,
    images: [OG_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    images: [OG_IMAGE.url],
    site: isKr ? '@techpulsekr' : '@techpulseai',
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: '/favicon.svg',
    shortcut: '/favicon.svg',
  },
}

const themeScript = `(function(){try{var t=localStorage.getItem('tp-theme')||(window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');document.documentElement.setAttribute('data-theme',t);}catch(e){document.documentElement.setAttribute('data-theme','dark');}})();`

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang={isKr ? 'ko' : 'en'}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300..700&family=JetBrains+Mono:ital,wght@0,400;0,500;0,600;0,700&display=swap"
          rel="stylesheet"
        />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable.min.css"
        />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <meta name="google-adsense-account" content="ca-pub-3526385510396286" />
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-3526385510396286"
          crossOrigin="anonymous"
        />
        {isKr && <meta name="google-site-verification" content="dRVqX_ziUp8cB_P1bKNBsi-t6vK_NXw8u53hBjO00oY" />}
        {isKr && <meta name="naver-site-verification" content="dcefbf9811b03d8b51f637c56b0914e6f2194ede" />}
        {isKr && <>
          <script async src="https://www.googletagmanager.com/gtag/js?id=G-K2654KSTL8" />
          <script dangerouslySetInnerHTML={{ __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','G-K2654KSTL8');` }} />
        </>}
        {!isKr && <meta name="google-site-verification" content="r9Y-lKtvI9CvT0zZfGrje8SIL9czNbmggXl4hyY1kUE" />}
        {!isKr && <>
          <script async src="https://www.googletagmanager.com/gtag/js?id=G-ZQ4MD7S7KL" />
          <script dangerouslySetInnerHTML={{ __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','G-ZQ4MD7S7KL');` }} />
        </>}
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <div className="tp" id="tp-root" data-theme="dark">
          {children}
        </div>
      </body>
    </html>
  )
}

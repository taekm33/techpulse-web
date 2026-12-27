'use client'
import { useEffect, useRef } from 'react'
import { ADSENSE_CLIENT } from '../lib/ads'

interface AdSlotProps {
  slot: string
  locale: 'kr' | 'en'
  format: 'in-article' | 'display'
}

export default function AdSlot({ slot, locale, format }: AdSlotProps) {
  const requested = useRef(false)

  useEffect(() => {
    if (!slot || requested.current) return
    requested.current = true
    try {
      const w = window as unknown as { adsbygoogle?: unknown[] }
      ;(w.adsbygoogle = w.adsbygoogle || []).push({})
    } catch {}
  }, [slot])

  if (!slot) return null

  const formatAttrs =
    format === 'in-article'
      ? { 'data-ad-layout': 'in-article', 'data-ad-format': 'fluid' }
      : { 'data-ad-format': 'auto', 'data-full-width-responsive': 'true' }

  return (
    <aside className="tp-ad" aria-label={locale === 'kr' ? '광고' : 'Advertisement'}>
      <span className="tp-ad__label">{locale === 'kr' ? '광고' : 'Advertisements'}</span>
      <ins
        className="adsbygoogle"
        style={{ display: 'block', textAlign: 'center' }}
        data-ad-client={ADSENSE_CLIENT}
        data-ad-slot={slot}
        {...formatAttrs}
      />
    </aside>
  )
}

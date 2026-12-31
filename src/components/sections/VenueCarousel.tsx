import { useCallback, useEffect, useState } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { LodgePhotoFrame, TiltCard3D } from '@/components/parallax/TiltCard3D'
import type { Lang } from '@/data/siteConfig'
import { cn } from '@/lib/utils'

export interface GallerySlide {
  src: string
  alt: { en: string; he: string }
  caption: { en: string; he: string }
  accent?: 'amber' | 'vr' | 'laser' | 'olive'
}

interface VenueCarouselProps {
  slides: GallerySlide[]
  lang: Lang
  className?: string
}

export function VenueCarousel({ slides, lang, className }: VenueCarouselProps) {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: 'center',
    direction: lang === 'he' ? 'rtl' : 'ltr',
    skipSnaps: false,
  })
  const [selectedIndex, setSelectedIndex] = useState(0)

  const onSelect = useCallback(() => {
    if (!emblaApi) return
    setSelectedIndex(emblaApi.selectedScrollSnap())
  }, [emblaApi])

  useEffect(() => {
    if (!emblaApi) return
    onSelect()
    emblaApi.on('select', onSelect)
    emblaApi.on('reInit', onSelect)
    return () => {
      emblaApi.off('select', onSelect)
      emblaApi.off('reInit', onSelect)
    }
  }, [emblaApi, onSelect])

  useEffect(() => {
    if (emblaApi) emblaApi.reInit({ direction: lang === 'he' ? 'rtl' : 'ltr' })
  }, [emblaApi, lang])

  const scrollPrev = () => emblaApi?.scrollPrev()
  const scrollNext = () => emblaApi?.scrollNext()

  return (
    <div className={cn('relative w-full', className)}>
      <div className="overflow-hidden rounded-2xl py-2" ref={emblaRef}>
        <div className="flex touch-pan-y -ms-4">
          {slides.map((slide, idx) => (
            <div
              key={slide.src}
              className="min-w-0 shrink-0 grow-0 basis-[90%] sm:basis-[72%] lg:basis-[56%] ps-4"
            >
              <TiltCard3D maxTilt={4}>
                <LodgePhotoFrame
                  src={slide.src}
                  alt={slide.alt[lang]}
                  caption={slide.caption[lang]}
                  accent={slide.accent ?? 'amber'}
                  aspectClass="aspect-[16/10]"
                  className={cn(
                    'transition-opacity duration-300',
                    idx === selectedIndex ? 'opacity-100' : 'opacity-72',
                  )}
                />
              </TiltCard3D>
            </div>
          ))}
        </div>
      </div>

      {/* Controls (48x48 tactile buttons for mobile + desktop) */}
      <div className="mt-4 flex items-center justify-center gap-4">
        <Button
          type="button"
          variant="outline"
          size="icon"
          onClick={scrollPrev}
          aria-label={lang === 'he' ? 'הקודם' : 'Previous photo'}
          className="btn-detent size-12 rounded-full border-[#8b5a2b]/45 bg-[#fbf7f0] text-[#221b15] hover:bg-[#eae0cf] cursor-pointer"
        >
          {lang === 'he' ? <ChevronRight /> : <ChevronLeft />}
        </Button>

        <div className="flex items-center gap-2" role="tablist" aria-label="Gallery slides">
          {slides.map((s, i) => (
            <button
              key={s.src}
              type="button"
              role="tab"
              aria-selected={i === selectedIndex}
              aria-label={`Slide ${i + 1}`}
              onClick={() => emblaApi?.scrollTo(i)}
              className={cn(
                'h-2.5 rounded-full transition-all duration-300 cursor-pointer',
                i === selectedIndex ? 'w-8 bg-[#d98a2b]' : 'w-2.5 bg-[#8b5a2b]/35 hover:bg-[#8b5a2b]/60',
              )}
            />
          ))}
        </div>

        <Button
          type="button"
          variant="outline"
          size="icon"
          onClick={scrollNext}
          aria-label={lang === 'he' ? 'הבא' : 'Next photo'}
          className="btn-detent size-12 rounded-full border-[#8b5a2b]/45 bg-[#fbf7f0] text-[#221b15] hover:bg-[#eae0cf] cursor-pointer"
        >
          {lang === 'he' ? <ChevronLeft /> : <ChevronRight />}
        </Button>
      </div>
    </div>
  )
}

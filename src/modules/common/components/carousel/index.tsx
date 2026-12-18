"use client"

import React, { useCallback, useEffect, useRef, useState } from "react"
import { createPortal } from "react-dom"
import useEmblaCarousel from "embla-carousel-react"
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react"
import Image from "next/image"

import { useTranslation } from "@lib/context/translation-context"
import { clx } from "@modules/common/components/ui"

interface CarouselProps {
  images: string[]
  alt?: string
  autoSlide?: boolean
  autoSlideInterval?: number
}

export default function Carousel({
  images,
  alt = "Product image",
  autoSlide = false,
  autoSlideInterval = 3000,
}: CarouselProps) {
  const { t } = useTranslation()
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true })
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [scrollSnaps, setScrollSnaps] = useState<number[]>([])
  const [lightboxOpen, setLightboxOpen] = useState(false)
  // Second Embla instance for the full-screen viewer, so it swipes too
  const [lightboxRef, lightboxApi] = useEmblaCarousel({ loop: true })
  const triggerRef = useRef<HTMLButtonElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi])
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi])
  const scrollTo = useCallback(
    (index: number) => emblaApi?.scrollTo(index),
    [emblaApi]
  )
  const lightboxPrev = useCallback(
    () => lightboxApi?.scrollPrev(),
    [lightboxApi]
  )
  const lightboxNext = useCallback(
    () => lightboxApi?.scrollNext(),
    [lightboxApi]
  )
  const lightboxTo = useCallback(
    (index: number) => lightboxApi?.scrollTo(index),
    [lightboxApi]
  )

  const onSelect = useCallback((api: any) => {
    setSelectedIndex(api.selectedScrollSnap())
  }, [])

  useEffect(() => {
    if (!emblaApi) return

    onSelect(emblaApi)
    setScrollSnaps(emblaApi.scrollSnapList())
    emblaApi.on("select", onSelect)
    emblaApi.on("reInit", onSelect)
  }, [emblaApi, onSelect])

  // Handle auto-sliding (paused while the viewer is open)
  useEffect(() => {
    if (!autoSlide || !emblaApi || lightboxOpen) return

    const interval = setInterval(() => {
      emblaApi.scrollNext()
    }, autoSlideInterval)

    return () => clearInterval(interval)
  }, [autoSlide, autoSlideInterval, emblaApi, lightboxOpen])

  // Lightbox opens on the current image and drives the main carousel,
  // which keeps selectedIndex (dots, thumbnails) in sync
  useEffect(() => {
    if (!lightboxApi || !emblaApi) return

    lightboxApi.scrollTo(emblaApi.selectedScrollSnap(), true)
    const sync = () => emblaApi.scrollTo(lightboxApi.selectedScrollSnap(), true)
    lightboxApi.on("select", sync)

    return () => {
      lightboxApi.off("select", sync)
    }
  }, [lightboxApi, emblaApi])

  // Lightbox: keyboard nav, scroll lock, focus management
  useEffect(() => {
    if (!lightboxOpen) return

    closeRef.current?.focus()

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxOpen(false)
      if (e.key === "ArrowLeft") lightboxPrev()
      if (e.key === "ArrowRight") lightboxNext()
    }

    document.addEventListener("keydown", onKeyDown)
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"

    return () => {
      document.removeEventListener("keydown", onKeyDown)
      document.body.style.overflow = previousOverflow
      triggerRef.current?.focus()
    }
  }, [lightboxOpen, lightboxPrev, lightboxNext])

  if (images.length === 0) {
    return null
  }

  const imageAlt = (index: number) =>
    images.length > 1 ? `${alt} - image ${index + 1} of ${images.length}` : alt

  return (
    <>
      <div className="relative w-full group">
        {/* Viewport wrapper for Embla */}
        <div
          className="overflow-hidden touch-pan-y rounded-large border border-outline-variant bg-surface-container-low performance-card"
          ref={emblaRef}
        >
          {/* Container */}
          <div className="flex">
            {images.map((img, index) => (
              <div
                key={index}
                className="relative min-w-0 flex-[0_0_100%] aspect-square"
              >
                <button
                  type="button"
                  tabIndex={-1}
                  onClick={() => setLightboxOpen(true)}
                  className="absolute inset-0 cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-focus"
                  aria-label={t("Open full-size image viewer")}
                >
                  <Image
                    src={img}
                    alt={imageAlt(index)}
                    fill
                    priority={index === 0}
                    // The LCP element on product pages: fetch it first.
                    fetchPriority={index === 0 ? "high" : undefined}
                    // Full width on mobile; capped at the 520px gallery column
                    // from the `small` (1024px) breakpoint up.
                    sizes="(max-width: 1023px) 100vw, 520px"
                    className="object-cover select-none"
                    draggable={false}
                  />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Navigation Arrows — the overlay passes clicks through to the image */}
        {images.length > 1 && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-between p-4">
            <button
              onClick={scrollPrev}
              className="pointer-events-auto flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-black/30 text-white shadow-lg backdrop-blur-md transition-[transform,background-color,opacity] duration-150 ease-out hover:bg-black/50 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus small:opacity-0 small:group-hover:opacity-100"
              aria-label={t("Previous image")}
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={scrollNext}
              className="pointer-events-auto flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-black/30 text-white shadow-lg backdrop-blur-md transition-[transform,background-color,opacity] duration-150 ease-out hover:bg-black/50 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus small:opacity-0 small:group-hover:opacity-100"
              aria-label={t("Next image")}
            >
              <ChevronRight size={20} />
            </button>
          </div>
        )}

        {/* Full-screen button */}
        <button
          type="button"
          ref={triggerRef}
          onClick={() => setLightboxOpen(true)}
          className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-black/30 text-white shadow-lg backdrop-blur-md transition-[transform,background-color,opacity] duration-150 ease-out hover:bg-black/50 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus small:opacity-0 small:group-hover:opacity-100 small:focus-visible:opacity-100"
          aria-label={t("Open full-size image viewer")}
        >
          <Expand size={18} />
        </button>

        {/* Position counter (mobile only) — a dot per image overflowed the
            screen on products with many photos; the thumbnail row navigates. */}
        {scrollSnaps.length > 1 && (
          <span
            className="absolute bottom-3 right-3 rounded-full bg-black/60 px-2.5 py-1 text-xs font-medium tabular-nums text-white small:hidden"
            aria-hidden
          >
            {selectedIndex + 1} / {scrollSnaps.length}
          </span>
        )}
      </div>

      {/* Thumbnail Navigation: one swipeable row on mobile, wrapping on desktop */}
      {images.length > 1 && (
        <div className="-mx-6 mt-3 flex gap-2 overflow-x-auto px-6 py-1 no-scrollbar small:mx-0 small:flex-wrap small:overflow-visible small:px-0">
          {images.map((img, idx) => (
            <button
              key={idx}
              onClick={() => scrollTo(idx)}
              className={clx(
                "relative h-14 w-14 flex-shrink-0 overflow-hidden rounded-base border-2 transition-[opacity,border-color] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus",
                selectedIndex === idx
                  ? "border-accent-fg opacity-100"
                  : "border-transparent opacity-60 hover:border-outline-variant hover:opacity-100"
              )}
              aria-label={t("Go to image {n}").replace("{n}", `${idx + 1}`)}
              aria-current={selectedIndex === idx}
            >
              <Image
                src={img}
                alt=""
                fill
                sizes="56px"
                className="object-cover select-none"
                draggable={false}
              />
            </button>
          ))}
        </div>
      )}

      {/* Lightbox */}
      {/* Portaled to <body> so no transformed or overflow-hidden ancestor
          can clip the fixed overlay; z-[80] clears the header and drawers */}
      {lightboxOpen &&
        createPortal(
          <div
            className="fixed inset-0 z-[80] flex flex-col bg-black/95"
            role="dialog"
            aria-modal="true"
            aria-label={t("Product image viewer")}
          >
            <button
              type="button"
              ref={closeRef}
              onClick={() => setLightboxOpen(false)}
              className="absolute right-4 top-4 z-10 rounded-full border border-white/20 bg-black/40 p-2.5 text-white transition-colors hover:bg-black/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
              aria-label={t("Close image viewer")}
            >
              <X size={20} />
            </button>

            {images.length > 1 && (
              <span className="absolute left-4 top-6 z-10 text-sm font-medium tabular-nums text-white/80">
                {selectedIndex + 1} / {images.length}
              </span>
            )}

            <div className="relative flex-1 min-h-0">
              <div className="h-full overflow-hidden" ref={lightboxRef}>
                <div className="flex h-full">
                  {images.map((img, index) => (
                    <div
                      key={index}
                      className="relative h-full min-w-0 flex-[0_0_100%] px-4 py-16 small:px-20"
                    >
                      <div className="relative h-full w-full">
                        <Image
                          src={img}
                          alt={imageAlt(index)}
                          fill
                          sizes="100vw"
                          className="object-contain select-none"
                          draggable={false}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {images.length > 1 && (
                <>
                  <button
                    onClick={lightboxPrev}
                    className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full border border-white/10 bg-black/30 p-3 text-white backdrop-blur-md transition-[transform,background-color] duration-150 ease-out hover:bg-black/50 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                    aria-label={t("Previous image")}
                  >
                    <ChevronLeft size={22} />
                  </button>
                  <button
                    onClick={lightboxNext}
                    className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full border border-white/10 bg-black/30 p-3 text-white backdrop-blur-md transition-[transform,background-color] duration-150 ease-out hover:bg-black/50 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus"
                    aria-label={t("Next image")}
                  >
                    <ChevronRight size={22} />
                  </button>
                </>
              )}
            </div>

            {images.length > 1 && (
              <div className="flex justify-center gap-1.5 pb-6">
                {scrollSnaps.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => lightboxTo(i)}
                    // 24px tap target (Lighthouse target-size) around the 6px dot.
                    className="group/dot flex h-6 min-w-6 items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    aria-label={t("Go to image {n}").replace("{n}", `${i + 1}`)}
                  >
                    <span
                      className={clx(
                        "block h-1.5 rounded-full transition-[width,background-color] duration-200 ease-out",
                        selectedIndex === i
                          ? "w-6 bg-primary-container"
                          : "w-1.5 bg-white/40 group-hover/dot:bg-white/70"
                      )}
                    />
                  </button>
                ))}
              </div>
            )}
          </div>,
          document.body
        )}
    </>
  )
}

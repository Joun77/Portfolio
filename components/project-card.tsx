'use client'

import { useState } from 'react'
import { ArrowUpRight, X, ChevronLeft, ChevronRight } from 'lucide-react'
import type { Project } from '@/lib/portfolio-data'

// Converts YouTube, Vimeo, or Google Drive links to iframe-compatible embed URLs
function getEmbedUrl(url: string) {
  if (!url) return null

  // YouTube
  const ytMatch = url.match(
    /(?:youtube\.com\/(?:[^/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?/\s]{11})/i
  )
  if (ytMatch && ytMatch[1]) {
    return `https://www.youtube.com/embed/${ytMatch[1]}`
  }

  // Vimeo
  const vimeoMatch = url.match(
    /(?:vimeo\.com\/(?:channels\/[^/]+\/|groups\/[^/]+\/webvideos\/|album\/[0-9]+\/video\/|video\/|showcase\/)?|player\.vimeo\.com\/video\/)([0-9]+)/i
  )
  if (vimeoMatch && vimeoMatch[1]) {
    return `https://player.vimeo.com/video/${vimeoMatch[1]}`
  }

  // Google Drive
  if (url.includes('drive.google.com')) {
    // Converts /view or /view?usp=sharing into /preview
    return url.replace(/\/view(\?.*)?$/, '/preview')
  }

  return url
}

export function ProjectCard({ project }: { project: Project }) {
  const [isOpen, setIsOpen] = useState(false)
  const [activeImageIdx, setActiveImageIdx] = useState(0)

  const hasImages = project.images && project.images.length > 0

  return (
    <>
      <article
        onClick={() => setIsOpen(true)}
        className="group flex cursor-pointer flex-col rounded-2xl border border-border p-7 transition-colors hover:bg-muted/40"
      >
        <span className="text-xs uppercase tracking-widest text-muted-foreground">
          {project.category}
        </span>
        <div className="mt-3 flex items-start justify-between gap-4">
          <h3 className="text-base font-semibold tracking-tight text-foreground">
            {project.title}
          </h3>
          <ArrowUpRight className="size-5 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground" />
        </div>

        <p className="mt-3 flex-1 text-pretty text-sm leading-relaxed text-muted-foreground">
          {project.description}
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-border px-3 py-1 text-xs font-medium text-muted-foreground"
            >
              {tag}
            </span>
          ))}
        </div>

        <button
          type="button"
          className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-foreground outline-none"
        >
          View Details
          <ArrowUpRight className="size-4" />
        </button>
      </article>

      {/* Modal Dialog */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <div
            onClick={() => setIsOpen(false)}
            className="absolute inset-0 bg-background/80 backdrop-blur-md transition-opacity"
          />

          {/* Modal Container */}
          <div className="relative z-10 w-full max-w-3xl overflow-hidden rounded-2xl border border-border bg-background shadow-2xl transition-all max-h-[90vh] flex flex-col">
            {/* Close button */}
            <button
              onClick={() => setIsOpen(false)}
              className="absolute right-4 top-4 z-20 rounded-full border border-border bg-background/85 p-2 text-foreground backdrop-blur hover:bg-muted"
              aria-label="Close dialog"
            >
              <X className="size-4" />
            </button>

            <div className="overflow-y-auto p-6 md:p-8">
              {/* Media Player or Image Carousel */}
              {project.videoUrl ? (
                <div className="relative mb-8 aspect-video w-full overflow-hidden rounded-xl border border-border bg-black">
                  <iframe
                    src={getEmbedUrl(project.videoUrl) || ''}
                    className="absolute inset-0 h-full w-full border-0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    title={`${project.title} video player`}
                  />
                </div>
              ) : hasImages && project.images ? (
                <div className="relative mb-8 aspect-video w-full overflow-hidden rounded-xl border border-border bg-muted">
                  <img
                    src={project.images[activeImageIdx]}
                    alt={`${project.title} screenshot`}
                    className="h-full w-full object-cover object-center"
                  />
                  {project.images.length > 1 && (
                    <>
                      <button
                        onClick={(e) => {
                          e.stopPropagation()
                          setActiveImageIdx((prev) => (prev === 0 ? project.images!.length - 1 : prev - 1))
                        }}
                        className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-background/85 p-1.5 text-foreground hover:bg-muted shadow"
                        aria-label="Previous image"
                      >
                        <ChevronLeft className="size-4" />
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation()
                          setActiveImageIdx((prev) => (prev === project.images!.length - 1 ? 0 : prev + 1))
                        }}
                        className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-background/85 p-1.5 text-foreground hover:bg-muted shadow"
                        aria-label="Next image"
                      >
                        <ChevronRight className="size-4" />
                      </button>

                      {/* Indicator dots */}
                      <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-1.5">
                        {project.images.map((_, idx) => (
                          <button
                            key={idx}
                            onClick={(e) => {
                              e.stopPropagation()
                              setActiveImageIdx(idx)
                            }}
                            className={`size-2 rounded-full transition-all ${
                              activeImageIdx === idx ? 'w-4 bg-foreground' : 'bg-foreground/40'
                            }`}
                            aria-label={`Go to slide ${idx + 1}`}
                          />
                        ))}
                      </div>
                    </>
                  )}
                </div>
              ) : (
                <div className="relative mb-8 aspect-video w-full overflow-hidden rounded-xl border border-border bg-muted flex items-center justify-center">
                  <span className="text-sm text-muted-foreground">No screenshots or video uploaded for this project</span>
                </div>
              )}

              {/* Details */}
              <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                {project.category}
              </span>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-foreground md:text-3xl">
                {project.title}
              </h2>

              <p className="mt-4 text-sm leading-relaxed text-muted-foreground md:text-base">
                {project.description}
              </p>

              <div className="mt-8">
                <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground block mb-3">
                  Technologies Used
                </span>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-border px-3.5 py-1.5 text-xs font-medium text-foreground bg-muted/30"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

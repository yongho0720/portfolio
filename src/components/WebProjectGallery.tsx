import { useRef, useState } from 'react'

interface Screenshot {
  file: string
  caption: string
  width: number
  height: number
}

export function WebProjectGallery({ title, screenshots }: { title: string; screenshots: Screenshot[] }) {
  const track = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)
  const hasMultiple = screenshots.length > 1

  function move(offset: number) {
    const element = track.current
    if (!element) return
    const index = Math.max(0, Math.min(active + offset, screenshots.length - 1))
    element.scrollTo({
      left: index * element.clientWidth,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
    })
  }

  return <figure className="web-project-gallery" aria-label={`${title} 스크린샷`}>
    <div className="gallery-stage">
      <div className="gallery-track" ref={track} tabIndex={hasMultiple ? 0 : undefined}
        aria-label={hasMultiple ? '좌우 방향키로 이미지 넘기기' : undefined}
        onScroll={event => {
          const { scrollLeft, clientWidth } = event.currentTarget
          if (clientWidth) setActive(Math.min(screenshots.length - 1, Math.max(0, Math.round(scrollLeft / clientWidth))))
        }}
        onKeyDown={event => {
          if (!hasMultiple || (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight')) return
          event.preventDefault()
          event.currentTarget.focus({ preventScroll: true })
          move(event.key === 'ArrowLeft' ? -1 : 1)
        }}>
        {screenshots.map(({ file, caption, width, height }, index) => {
          const url = `${import.meta.env.BASE_URL}assets/web-projects/${file}`
          return <div className="gallery-slide" key={file} inert={active !== index}>
            <a href={url} target="_blank" rel="noreferrer" aria-label={`${caption} 크게 보기`}>
              <img src={url} alt={caption} width={width} height={height} loading="lazy" decoding="async" draggable={false} />
            </a>
          </div>
        })}
      </div>
      {hasMultiple && <>
        <span className="gallery-count" aria-hidden="true">{active + 1} / {screenshots.length}</span>
        <button className="gallery-arrow previous" type="button" aria-label="이전 이미지" disabled={active === 0} onClick={() => move(-1)} />
        <button className="gallery-arrow next" type="button" aria-label="다음 이미지" disabled={active === screenshots.length - 1} onClick={() => move(1)} />
      </>}
    </div>
    <figcaption className="gallery-caption" aria-live="polite">
      {screenshots[active].caption}
    </figcaption>
  </figure>
}

interface GalleryItemProps {
  src: string
  alt: string
  size?: string
}

export function GalleryItem({ src, alt, size = '' }: GalleryItemProps) {
  return (
    <figure className={`gallery-card stagger-item ${size}`}>
      <img src={src} alt={alt} className="gallery-card-image" loading="lazy" />
    </figure>
  )
}

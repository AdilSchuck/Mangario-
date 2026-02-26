import { useRef } from "react"
import type { Manga } from "../types/Manga"
import "./MangaCard.css"

type Props = {
  manga: Manga
}

export function MangaCard({ manga }: Props) {
  const cardRef = useRef<HTMLDivElement>(null)

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const card = cardRef.current
    if (!card) return

    const rect = card.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    const rotateX = ((y / rect.height) - 0.5) * 10
    const rotateY = ((x / rect.width) - 0.5) * -10

    card.style.transform = `
      perspective(600px)
      rotateX(${rotateX}deg)
      rotateY(${rotateY}deg)
      scale(1.05)
    `
  }

  function resetTransform() {
    if (cardRef.current) {
      cardRef.current.style.transform = "scale(1)"
    }
  }

  return (
    <div
      ref={cardRef}
      className={`card ${manga.status.toLocaleLowerCase()}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={resetTransform}
    >
      <img src={manga.coverUrl} alt={manga.title} />
      <h3>{manga.title}</h3>
      <p>⭐ {manga.rating}</p>
      <span className={`status ${manga.status.toLocaleLowerCase()}`}>
        {manga.status}
      </span>
    </div>
  )
}
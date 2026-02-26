export type statusManga = "LENDO" | "COMPLETO" | "DROPADO"

export type Manga = {
  id: string
  title: string
  coverUrl: string
  rating: number
  status: statusManga
}
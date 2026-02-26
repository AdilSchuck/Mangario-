import { MangaCard } from "../components/MangaCard"
import  type { Manga } from "../types/Manga"

const mockMangas: Manga[] = [
  {
    id: "1",
    title: "Berserk",
    coverUrl: "https://upload.wikimedia.org/wikipedia/pt/thumb/4/45/Berserk_vol01.jpg/250px-Berserk_vol01.jpg",
    rating: 10,
    status: "LENDO"
  },
  {
    id: "2",
    title: "Vagabond",
    coverUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSGAJyXI9iCQfbz92nTzt8PXzdM5KT9_Nyl7w&s",
    rating: 9,
    status: "DROPADO"
  },
  {
    id:"3",
    title: "Jigokuraku",
    coverUrl: "https://cdn.kobo.com/book-images/e2aa6530-dc46-42fe-b680-a451cea32ddc/1200/1200/False/hell-s-paradise-jigokuraku-vol-1.jpg",
    rating: 10,
    status: "COMPLETO" 
  }


]

export function Home() {
  return (
    <div className="manga-grid">
      {mockMangas.map(manga => (
        <MangaCard key={manga.id} manga={manga} />
      ))}
    </div>
  )
}
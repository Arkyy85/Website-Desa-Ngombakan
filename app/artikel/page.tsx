import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, User, Clock } from "lucide-react"

export default function ArtikelPage() {
  const artikel = [
    {
      id: 1,
      title: "Tips Meningkatkan Hasil Panen Padi di Musim Hujan",
      excerpt:
        "Musim hujan menjadi tantangan tersendiri bagi petani padi. Berikut beberapa tips yang dapat membantu meningkatkan hasil panen di musim hujan.",
      image: "/placeholder.svg?height=400&width=600",
      category: "Pertanian",
      date: "22 Januari 2024",
      author: "Ir. Bambang Sutrisno",
      readTime: "5 menit",
    },
    {
      id: 2,
      title: "Cara Memulai Usaha UMKM dari Rumah",
      excerpt:
        "Memulai usaha UMKM tidak harus dengan modal besar. Artikel ini membahas langkah-langkah praktis memulai usaha dari rumah.",
      image: "/placeholder.svg?height=400&width=600",
      category: "Ekonomi",
      date: "20 Januari 2024",
      author: "Ahmad Yani, SE",
      readTime: "7 menit",
    },
    {
      id: 3,
      title: "Pentingnya Imunisasi Lengkap untuk Balita",
      excerpt:
        "Imunisasi merupakan investasi kesehatan terbaik untuk anak. Kenali jenis-jenis imunisasi yang wajib diberikan kepada balita.",
      image: "/placeholder.svg?height=400&width=600",
      category: "Kesehatan",
      date: "18 Januari 2024",
      author: "dr. Siti Nurhaliza",
      readTime: "6 menit",
    },
    {
      id: 4,
      title: "Melestarikan Budaya Lokal di Era Digital",
      excerpt:
        "Era digital bukan penghalang untuk melestarikan budaya lokal. Justru teknologi dapat menjadi media untuk memperkenalkan budaya kepada generasi muda.",
      image: "/placeholder.svg?height=400&width=600",
      category: "Budaya",
      date: "15 Januari 2024",
      author: "Dewi Lestari, S.Pd",
      readTime: "8 menit",
    },
    {
      id: 5,
      title: "Pengelolaan Sampah Rumah Tangga yang Ramah Lingkungan",
      excerpt:
        "Sampah rumah tangga dapat dikelola dengan baik melalui prinsip 3R: Reduce, Reuse, Recycle. Simak tips lengkapnya di artikel ini.",
      image: "/placeholder.svg?height=400&width=600",
      category: "Lingkungan",
      date: "12 Januari 2024",
      author: "Hendra Wijaya",
      readTime: "5 menit",
    },
    {
      id: 6,
      title: "Memanfaatkan Lahan Pekarangan untuk Ketahanan Pangan",
      excerpt:
        "Lahan pekarangan rumah dapat dimanfaatkan untuk menanam sayuran dan buah-buahan. Ini dapat mengurangi pengeluaran dan meningkatkan ketahanan pangan keluarga.",
      image: "/placeholder.svg?height=400&width=600",
      category: "Pertanian",
      date: "10 Januari 2024",
      author: "Ir. Bambang Sutrisno",
      readTime: "6 menit",
    },
  ]

  const categoryColors: Record<string, string> = {
    Pertanian: "bg-primary text-primary-foreground",
    Ekonomi: "bg-secondary text-secondary-foreground",
    Kesehatan: "bg-accent text-accent-foreground",
    Budaya: "bg-primary text-primary-foreground",
    Lingkungan: "bg-secondary text-secondary-foreground",
  }

  const popularArticles = [
    { title: "Tips Meningkatkan Hasil Panen Padi", views: 1234 },
    { title: "Cara Memulai Usaha UMKM", views: 987 },
    { title: "Pentingnya Imunisasi Lengkap", views: 856 },
  ]

  return (
    <div className="py-12 md:py-16">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">Artikel</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Artikel edukatif dan informatif seputar pertanian, ekonomi, kesehatan, dan kehidupan desa
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {artikel.map((item) => (
              <Link key={item.id} href={`/artikel/${item.id}`}>
                <Card className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer group">
                  <div className="grid md:grid-cols-5 gap-0">
                    <div className="md:col-span-2 aspect-video md:aspect-auto overflow-hidden bg-muted">
                      <img
                        src={item.image || "/placeholder.svg"}
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <CardContent className="md:col-span-3 p-6">
                      <div className="flex items-center gap-2 mb-3">
                        <Badge className={categoryColors[item.category] || ""}>{item.category}</Badge>
                      </div>
                      <h2 className="text-xl font-bold mb-3 text-foreground group-hover:text-primary transition-colors line-clamp-2">
                        {item.title}
                      </h2>
                      <p className="text-muted-foreground mb-4 leading-relaxed line-clamp-2">{item.excerpt}</p>
                      <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <User className="w-4 h-4" />
                          <span>{item.author}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          <span>{item.date}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          <span>{item.readTime}</span>
                        </div>
                      </div>
                    </CardContent>
                  </div>
                </Card>
              </Link>
            ))}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Popular Articles */}
            <Card>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-4 text-foreground">Artikel Populer</h3>
                <div className="space-y-4">
                  {popularArticles.map((article, index) => (
                    <div key={index} className="pb-4 border-b border-border last:border-0 last:pb-0">
                      <h4 className="font-medium text-foreground mb-2 leading-snug hover:text-primary transition-colors cursor-pointer line-clamp-2">
                        {article.title}
                      </h4>
                      <p className="text-sm text-muted-foreground">{article.views} views</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Categories */}
            <Card>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-4 text-foreground">Kategori</h3>
                <div className="flex flex-wrap gap-2">
                  {Object.keys(categoryColors).map((category) => (
                    <Badge key={category} variant="outline" className="cursor-pointer hover:bg-muted">
                      {category}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}

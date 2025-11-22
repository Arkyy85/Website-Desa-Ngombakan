import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, User, Clock, ArrowRight } from "lucide-react"
import { artikelAPI } from "@/lib/api/endpoints"

export default async function ArtikelPage() {
  let artikelList = []
  let error = null

  try {
    const response = await artikelAPI.getAll()

    if (response.success && response.data) {
      artikelList = response.data
        .filter((item) => item.is_published === 1)
        .sort((a, b) => new Date(b.published_at).getTime() - new Date(a.published_at).getTime())
    }
  } catch (err) {
    console.error("Error fetching artikel:", err)
    error = "Gagal memuat artikel"
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric",
    })
  }

  const categoryColors: Record<string, string> = {
    Pertanian: "bg-primary text-primary-foreground",
    Ekonomi: "bg-secondary text-secondary-foreground",
    Kesehatan: "bg-accent text-accent-foreground",
    Budaya: "bg-primary text-primary-foreground",
    Lingkungan: "bg-secondary text-secondary-foreground",
    Teknologi: "bg-accent text-accent-foreground",
    Pendidikan: "bg-primary text-primary-foreground",
  }

  const popularArticles = artikelList
    .sort((a, b) => b.views - a.views)
    .slice(0, 3)
    .map((item) => ({
      id: item.id,
      title: item.judul,
      views: item.views,
    }))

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
          <div className="lg:col-span-3 space-y-6">
            {error ? (
              <Card className="p-6">
                <p className="text-center text-muted-foreground">{error}</p>
              </Card>
            ) : artikelList.length === 0 ? (
              <Card className="p-6">
                <p className="text-center text-muted-foreground">Belum ada artikel tersedia</p>
              </Card>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {artikelList.map((item) => (
                  <Link key={item.id} href={`/artikel/${item.id}`}>
                    <Card className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer group h-full">
                      <div className="aspect-video overflow-hidden bg-muted">
                        <img
                          src={item.gambar_utama || "/placeholder.svg?height=400&width=600"}
                          alt={item.judul}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <CardContent className="p-6">
                        <div className="flex items-center gap-2 mb-3">
                          <Badge className={categoryColors[item.kategori] || "bg-primary text-primary-foreground"}>
                            {item.kategori}
                          </Badge>
                        </div>
                        <h2 className="text-xl font-bold mb-3 text-foreground group-hover:text-primary transition-colors line-clamp-2">
                          {item.judul}
                        </h2>
                        <p className="text-muted-foreground mb-4 leading-relaxed line-clamp-2">{item.ringkasan}</p>
                        <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <User className="w-4 h-4" />
                            <span>{item.penulis}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Calendar className="w-4 h-4" />
                            <span>{formatDate(item.published_at)}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock className="w-4 h-4" />
                            <span>{item.views} views</span>
                          </div>
                        </div>
                        <div className="mt-4 flex items-center gap-2 text-primary font-medium group-hover:gap-3 transition-all">
                          <span>Baca Selengkapnya</span>
                          <ArrowRight className="w-4 h-4" />
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

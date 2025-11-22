import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, User, ArrowRight } from "lucide-react"
import { beritaAPI } from "@/lib/api/endpoints"

export default async function BeritaPage() {
  let beritaList = []
  let error = null

  try {
    const response = await beritaAPI.getAll()

    if (response.success && response.data) {
      beritaList = response.data
        .filter((item) => item.is_published === 1)
        .sort((a, b) => new Date(b.published_at).getTime() - new Date(a.published_at).getTime())
    }
  } catch (err) {
    console.error("Error fetching berita:", err)
    error = "Gagal memuat berita"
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
    Pemerintahan: "bg-primary text-primary-foreground",
    Sosial: "bg-secondary text-secondary-foreground",
    Lingkungan: "bg-accent text-accent-foreground",
    Ekonomi: "bg-primary text-primary-foreground",
    Kesehatan: "bg-secondary text-secondary-foreground",
    Budaya: "bg-accent text-accent-foreground",
    Pembangunan: "bg-primary text-primary-foreground",
  }

  return (
    <div className="py-12 md:py-16">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">Berita Desa</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Informasi terkini dan berita terbaru dari Desa Ngombakan
          </p>
        </div>

        {/* Main Content */}
        <div className="max-w-4xl mx-auto space-y-6">
          {error ? (
            <Card className="p-6">
              <p className="text-center text-muted-foreground">{error}</p>
            </Card>
          ) : beritaList.length === 0 ? (
            <Card className="p-6">
              <p className="text-center text-muted-foreground">Belum ada berita tersedia</p>
            </Card>
          ) : (
            beritaList.map((item) => (
              <Link key={item.id} href={`/berita/${item.id}`}>
                <Card className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer group">
                  <div className="grid md:grid-cols-5 gap-0">
                    <div className="md:col-span-2 aspect-video md:aspect-auto overflow-hidden bg-muted">
                      <img
                        src={item.gambar_utama || "/placeholder.svg?height=400&width=600"}
                        alt={item.judul}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <CardContent className="md:col-span-3 p-6">
                      <div className="flex items-center gap-2 mb-3">
                        <Badge className={categoryColors[item.kategori] || "bg-primary text-primary-foreground"}>
                          {item.kategori}
                        </Badge>
                      </div>
                      <h2 className="text-xl font-bold mb-3 text-foreground group-hover:text-primary transition-colors line-clamp-2">
                        {item.judul}
                      </h2>
                      <p className="text-muted-foreground mb-4 leading-relaxed line-clamp-2">{item.ringkasan}</p>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          <span>{formatDate(item.published_at)}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <User className="w-4 h-4" />
                          <span>{item.penulis}</span>
                        </div>
                      </div>
                      <div className="mt-4 flex items-center gap-2 text-primary font-medium group-hover:gap-3 transition-all">
                        <span>Baca Selengkapnya</span>
                        <ArrowRight className="w-4 h-4" />
                      </div>
                    </CardContent>
                  </div>
                </Card>
              </Link>
            ))
          )}
        </div>
      </div>
    </div>
  )
}

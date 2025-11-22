import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, User, ArrowLeft, Share2, Eye } from "lucide-react"
import { artikelAPI } from "@/lib/api/endpoints"
import { notFound } from "next/navigation"

export default async function ArtikelDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params

  let artikel
  let relatedArticles

  try {
    const response = await artikelAPI.getById(Number.parseInt(id))

    if (!response.success || !response.data) {
      notFound()
    }

    // If data is array, get first item, otherwise use data directly
    artikel = Array.isArray(response.data) ? response.data.find((a) => a.id === Number.parseInt(id)) : response.data

    if (!artikel) {
      notFound()
    }

    const allArticlesResponse = await artikelAPI.getAll()
    if (allArticlesResponse.success && allArticlesResponse.data) {
      relatedArticles = allArticlesResponse.data
        .filter((a) => a.id !== artikel.id && a.kategori === artikel.kategori && a.is_published === 1)
        .slice(0, 2)
    } else {
      relatedArticles = []
    }
  } catch (error) {
    console.error("Error fetching artikel:", error)
    notFound()
  }

  const categoryColors: Record<string, string> = {
    Pertanian: "bg-primary text-primary-foreground",
    Ekonomi: "bg-secondary text-secondary-foreground",
    Kesehatan: "bg-accent text-accent-foreground",
    Budaya: "bg-primary text-primary-foreground",
    Lingkungan: "bg-secondary text-secondary-foreground",
    Pembangunan: "bg-primary text-primary-foreground",
  }

  const formatDate = (dateString: string | null) => {
    if (!dateString) return "-"
    const date = new Date(dateString)
    return new Intl.DateTimeFormat("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(date)
  }

  return (
    <div className="py-12 md:py-16">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Back Button */}
          <Button variant="ghost" asChild className="mb-6">
            <Link href="/artikel" className="gap-2">
              <ArrowLeft className="w-4 h-4" />
              Kembali ke Artikel
            </Link>
          </Button>

          {/* Article */}
          <article>
            {/* Header */}
            <div className="mb-6">
              <Badge className={`mb-4 ${categoryColors[artikel.kategori] || ""}`}>{artikel.kategori}</Badge>
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-foreground text-balance">
                {artikel.judul}
              </h1>
              <div className="flex flex-wrap items-center gap-4 text-muted-foreground mb-6">
                <div className="flex items-center gap-2">
                  <User className="w-4 h-4" />
                  <span>{artikel.penulis}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  <span>{formatDate(artikel.published_at)}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Eye className="w-4 h-4" />
                  <span>{artikel.views} views</span>
                </div>
                <Button variant="outline" size="sm" className="gap-2 ml-auto bg-transparent">
                  <Share2 className="w-4 h-4" />
                  Bagikan
                </Button>
              </div>
            </div>

            {/* Featured Image */}
            {artikel.gambar_utama && (
              <div className="aspect-video rounded-lg overflow-hidden mb-8 bg-muted">
                <img
                  src={artikel.gambar_utama || "/placeholder.svg"}
                  alt={artikel.judul}
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            {/* Ringkasan */}
            {artikel.ringkasan && (
              <div className="bg-muted/50 border-l-4 border-primary p-4 rounded mb-8">
                <p className="text-lg text-foreground italic">{artikel.ringkasan}</p>
              </div>
            )}

            {/* Content */}
            <div
              className="prose prose-lg max-w-none mb-12"
              dangerouslySetInnerHTML={{ __html: artikel.konten }}
              style={{
                color: "var(--color-foreground)",
              }}
            />
          </article>

          {/* Related Articles */}
          {relatedArticles.length > 0 && (
            <div className="mt-16">
              <h2 className="text-2xl font-bold mb-6 text-foreground">Artikel Terkait</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {relatedArticles.map((article) => (
                  <Link key={article.id} href={`/artikel/${article.id}`}>
                    <Card className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer group">
                      {article.gambar_utama && (
                        <div className="aspect-video overflow-hidden bg-muted">
                          <img
                            src={article.gambar_utama || "/placeholder.svg"}
                            alt={article.judul}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                        </div>
                      )}
                      <CardContent className="p-4">
                        <h3 className="font-bold text-foreground mb-2 line-clamp-2 group-hover:text-primary transition-colors">
                          {article.judul}
                        </h3>
                        <p className="text-sm text-muted-foreground">{formatDate(article.published_at)}</p>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, User, ArrowLeft, Share2, Eye } from "lucide-react"
import { beritaAPI } from "@/lib/api/endpoints"
import type { Berita } from "@/lib/api/types"
import { notFound } from "next/navigation"

export default async function BeritaDetailPage({ params }: { params: { id: string } }) {
  const { id } = params
  const beritaId = Number.parseInt(id)

  // Fetch berita detail from server-side
  const response = await beritaAPI.getById(beritaId)

  if (!response.success || !response.data) {
    notFound()
  }

  const berita = response.data

  // Fetch related news
  let relatedNews: Berita[] = []
  const allBeritaResponse = await beritaAPI.getAll()
  if (allBeritaResponse.success && allBeritaResponse.data) {
    // Filter related news by same category, exclude current berita
    relatedNews = allBeritaResponse.data
      .filter((item) => item.is_published === 1 && item.id !== beritaId && item.kategori === berita.kategori)
      .slice(0, 3)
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
        <div className="max-w-4xl mx-auto">
          {/* Back Button */}
          <Button variant="ghost" asChild className="mb-6">
            <Link href="/berita" className="gap-2">
              <ArrowLeft className="w-4 h-4" />
              Kembali ke Berita
            </Link>
          </Button>

          {/* Article */}
          <article>
            {/* Header */}
            <div className="mb-6">
              <Badge className={`mb-4 ${categoryColors[berita.kategori] || "bg-primary text-primary-foreground"}`}>
                {berita.kategori}
              </Badge>
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-foreground text-balance">
                {berita.judul}
              </h1>
              <div className="flex flex-wrap items-center gap-4 text-muted-foreground mb-6">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  <span>{formatDate(berita.published_at)}</span>
                </div>
                <div className="flex items-center gap-2">
                  <User className="w-4 h-4" />
                  <span>{berita.penulis}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Eye className="w-4 h-4" />
                  <span>{berita.views} views</span>
                </div>
                <Button variant="outline" size="sm" className="gap-2 ml-auto bg-transparent">
                  <Share2 className="w-4 h-4" />
                  Bagikan
                </Button>
              </div>
            </div>

            {/* Featured Image */}
            {berita.gambar_utama && (
              <div className="aspect-video rounded-lg overflow-hidden mb-8 bg-muted">
                <img
                  src={berita.gambar_utama || "/placeholder.svg"}
                  alt={berita.judul}
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            {/* Content */}
            <div
              className="prose prose-lg max-w-none mb-12"
              dangerouslySetInnerHTML={{ __html: berita.konten }}
              style={{
                color: "var(--color-foreground)",
              }}
            />
          </article>

          {/* Related News */}
          {relatedNews.length > 0 && (
            <div className="mt-16">
              <h2 className="text-2xl font-bold mb-6 text-foreground">Berita Terkait</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {relatedNews.map((news) => (
                  <Link key={news.id} href={`/berita/${news.id}`}>
                    <Card className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer group">
                      <div className="aspect-video overflow-hidden bg-muted">
                        <img
                          src={news.gambar_utama || "/placeholder.svg?height=200&width=300"}
                          alt={news.judul}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <CardContent className="p-4">
                        <h3 className="font-bold text-foreground mb-2 line-clamp-2 group-hover:text-primary transition-colors">
                          {news.judul}
                        </h3>
                        <p className="text-sm text-muted-foreground">{formatDate(news.published_at)}</p>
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

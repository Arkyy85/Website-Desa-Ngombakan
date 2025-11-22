"use client"

import { Card, CardContent } from "@/components/ui/card"
import { ImageIcon, Video } from "lucide-react"
import { galeriAPI } from "@/lib/api/endpoints"
import type { Galeri } from "@/lib/api/types"
import Link from "next/link"

export default async function GaleriPage() {
  let fotoItems: Galeri[] = []
  let videoItems: Galeri[] = []

  try {
    const response = await galeriAPI.getAll()
    if (response.success) {
      // Filter by type
      fotoItems = response.data.filter((item) => item.tipe === "foto" && item.is_active === 1)
      videoItems = response.data.filter((item) => item.tipe === "video" && item.is_active === 1)

      // Sort by urutan
      fotoItems.sort((a, b) => a.urutan - b.urutan)
      videoItems.sort((a, b) => a.urutan - b.urutan)
    }
  } catch (error) {
    console.error("Error fetching galeri:", error)
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return new Intl.DateTimeFormat("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(date)
  }

  // Extract YouTube video ID from URL
  const getYouTubeId = (url: string) => {
    const match = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&\s]+)/)
    return match ? match[1] : null
  }

  return (
    <div className="py-12 md:py-16">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">Galeri Desa</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Dokumentasi kegiatan dan momen penting di Desa Ngombakan
          </p>
        </div>

        {/* Photo Gallery Section */}
        <section className="mb-16">
          <div className="flex items-center gap-2 mb-6">
            <ImageIcon className="w-6 h-6 text-primary" />
            <h2 className="text-2xl font-bold text-foreground">Foto</h2>
          </div>

          {fotoItems.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {fotoItems.map((foto) => (
                <Card key={foto.id} className="overflow-hidden hover:shadow-lg transition-shadow group">
                  <div className="aspect-video overflow-hidden bg-muted">
                    <img
                      src={foto.file_path || "/placeholder.svg?height=400&width=600"}
                      alt={foto.judul}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <CardContent className="p-4">
                    <h3 className="font-bold text-foreground mb-1 line-clamp-1">{foto.judul}</h3>
                    <p className="text-sm text-muted-foreground mb-2 line-clamp-2">{foto.deskripsi}</p>
                    <p className="text-xs text-muted-foreground">{formatDate(foto.created_at)}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 text-muted-foreground">
              <ImageIcon className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <p>Belum ada foto tersedia</p>
            </div>
          )}
        </section>

        {/* Video Gallery Section */}
        <section>
          <div className="flex items-center gap-2 mb-6">
            <Video className="w-6 h-6 text-primary" />
            <h2 className="text-2xl font-bold text-foreground">Video</h2>
          </div>

          {videoItems.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {videoItems.map((video) => {
                const youtubeId = video.video_url ? getYouTubeId(video.video_url) : null
                const thumbnailUrl =
                  video.thumbnail ||
                  (youtubeId
                    ? `https://img.youtube.com/vi/${youtubeId}/hqdefault.jpg`
                    : "/placeholder.svg?height=400&width=600")

                return (
                  <Card key={video.id} className="overflow-hidden hover:shadow-lg transition-shadow group">
                    <Link href={video.video_url || "#"} target="_blank" rel="noopener noreferrer" className="block">
                      <div className="aspect-video overflow-hidden bg-muted relative">
                        <img
                          src={thumbnailUrl || "/placeholder.svg"}
                          alt={video.judul}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                          <div className="w-16 h-16 rounded-full bg-primary/90 flex items-center justify-center group-hover:scale-110 transition-transform">
                            <Video className="w-8 h-8 text-primary-foreground" />
                          </div>
                        </div>
                      </div>
                      <CardContent className="p-4">
                        <h3 className="font-bold text-foreground mb-1 line-clamp-1">{video.judul}</h3>
                        <p className="text-sm text-muted-foreground mb-2 line-clamp-2">{video.deskripsi}</p>
                        <p className="text-xs text-muted-foreground">{formatDate(video.created_at)}</p>
                      </CardContent>
                    </Link>
                  </Card>
                )
              })}
            </div>
          ) : (
            <div className="text-center py-12 text-muted-foreground">
              <Video className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <p>Belum ada video tersedia</p>
            </div>
          )}
        </section>
      </div>
    </div>
  )
}

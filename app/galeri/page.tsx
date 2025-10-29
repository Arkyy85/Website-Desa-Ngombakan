"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ImageIcon, Video, X } from "lucide-react"
import { SkeletonCard } from "@/components/skeleton-loader"

export default function GaleriPage() {
  const [activeTab, setActiveTab] = useState<"foto" | "video">("foto")
  const [selectedImage, setSelectedImage] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    setIsLoading(true)
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 800)
    return () => clearTimeout(timer)
  }, [activeTab])

  const photos = [
    {
      id: 1,
      title: "Musyawarah Desa 2024",
      image: "/placeholder.svg?height=400&width=600",
      date: "15 Januari 2024",
    },
    {
      id: 2,
      title: "Gotong Royong Pembersihan",
      image: "/placeholder.svg?height=400&width=600",
      date: "10 Januari 2024",
    },
    {
      id: 3,
      title: "Pelatihan UMKM",
      image: "/placeholder.svg?height=400&width=600",
      date: "5 Januari 2024",
    },
    {
      id: 4,
      title: "Posyandu Balita",
      image: "/placeholder.svg?height=400&width=600",
      date: "3 Januari 2024",
    },
    {
      id: 5,
      title: "Festival Budaya Desa",
      image: "/placeholder.svg?height=400&width=600",
      date: "1 Januari 2024",
    },
    {
      id: 6,
      title: "Panen Raya",
      image: "/placeholder.svg?height=400&width=600",
      date: "28 Desember 2023",
    },
    {
      id: 7,
      title: "Pembangunan Jalan Desa",
      image: "/placeholder.svg?height=400&width=600",
      date: "20 Desember 2023",
    },
    {
      id: 8,
      title: "Senam Sehat Bersama",
      image: "/placeholder.svg?height=400&width=600",
      date: "15 Desember 2023",
    },
  ]

  const videos = [
    {
      id: 1,
      title: "Profil Desa Sejahtera 2024",
      thumbnail: "/placeholder.svg?height=400&width=600",
      duration: "5:30",
      date: "20 Januari 2024",
    },
    {
      id: 2,
      title: "Kegiatan Posyandu",
      thumbnail: "/placeholder.svg?height=400&width=600",
      duration: "3:45",
      date: "15 Januari 2024",
    },
    {
      id: 3,
      title: "Festival Budaya Tahunan",
      thumbnail: "/placeholder.svg?height=400&width=600",
      duration: "8:20",
      date: "10 Januari 2024",
    },
    {
      id: 4,
      title: "Pemberdayaan UMKM Desa",
      thumbnail: "/placeholder.svg?height=400&width=600",
      duration: "4:15",
      date: "5 Januari 2024",
    },
  ]

  return (
    <div className="py-12 md:py-16">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">Galeri Desa</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Dokumentasi kegiatan dan momen penting di Desa Sejahtera
          </p>
        </div>

        {/* Tabs */}
        <div className="flex justify-center gap-4 mb-8">
          <Button
            variant={activeTab === "foto" ? "default" : "outline"}
            onClick={() => setActiveTab("foto")}
            className="gap-2"
          >
            <ImageIcon className="w-4 h-4" />
            Foto
          </Button>
          <Button
            variant={activeTab === "video" ? "default" : "outline"}
            onClick={() => setActiveTab("video")}
            className="gap-2"
          >
            <Video className="w-4 h-4" />
            Video
          </Button>
        </div>

        {/* Photo Gallery */}
        {activeTab === "foto" && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {isLoading ? (
              <>
                {Array.from({ length: 8 }).map((_, i) => (
                  <SkeletonCard key={i} />
                ))}
              </>
            ) : (
              photos.map((photo) => (
                <Card
                  key={photo.id}
                  className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer group"
                  onClick={() => setSelectedImage(photo.image)}
                >
                  <div className="aspect-video overflow-hidden bg-muted">
                    <img
                      src={photo.image || "/placeholder.svg"}
                      alt={photo.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <CardContent className="p-4">
                    <h3 className="font-bold text-foreground mb-1 line-clamp-1">{photo.title}</h3>
                    <p className="text-sm text-muted-foreground">{photo.date}</p>
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        )}

        {/* Video Gallery */}
        {activeTab === "video" && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {isLoading ? (
              <>
                {Array.from({ length: 4 }).map((_, i) => (
                  <SkeletonCard key={i} />
                ))}
              </>
            ) : (
              videos.map((video) => (
                <Card key={video.id} className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer group">
                  <div className="aspect-video overflow-hidden bg-muted relative">
                    <img
                      src={video.thumbnail || "/placeholder.svg"}
                      alt={video.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                      <div className="w-16 h-16 rounded-full bg-primary/90 flex items-center justify-center group-hover:scale-110 transition-transform">
                        <Video className="w-8 h-8 text-primary-foreground" />
                      </div>
                    </div>
                    <div className="absolute bottom-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded">
                      {video.duration}
                    </div>
                  </div>
                  <CardContent className="p-4">
                    <h3 className="font-bold text-foreground mb-1 line-clamp-1">{video.title}</h3>
                    <p className="text-sm text-muted-foreground">{video.date}</p>
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        )}

        {/* Image Modal */}
        {selectedImage && (
          <div
            className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <button
              className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
              onClick={() => setSelectedImage(null)}
            >
              <X className="w-6 h-6" />
            </button>
            <img
              src={selectedImage || "/placeholder.svg"}
              alt="Preview"
              className="max-w-full max-h-full object-contain"
              onClick={(e) => e.stopPropagation()}
            />
          </div>
        )}
      </div>
    </div>
  )
}

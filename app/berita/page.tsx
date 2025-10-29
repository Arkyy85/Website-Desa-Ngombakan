"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, User, ArrowRight } from "lucide-react"
import { SkeletonCard } from "@/components/skeleton-loader"

export default function BeritaPage() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 1000)
    return () => clearTimeout(timer)
  }, [])

  const berita = [
    {
      id: 1,
      title: "Musyawarah Desa Tahun 2024 Digelar dengan Sukses",
      excerpt:
        "Musyawarah Desa tahun 2024 telah digelar dengan sukses pada tanggal 15 Januari 2024. Acara ini dihadiri oleh seluruh perangkat desa dan perwakilan masyarakat.",
      image: "/placeholder.svg?height=400&width=600",
      category: "Pemerintahan",
      date: "15 Januari 2024",
      author: "Admin Desa",
    },
    {
      id: 2,
      title: "Program Bantuan Sosial Tahap 1 Telah Disalurkan",
      excerpt:
        "Pemerintah desa telah menyalurkan bantuan sosial tahap 1 kepada 200 keluarga penerima manfaat. Program ini merupakan bagian dari upaya peningkatan kesejahteraan masyarakat.",
      image: "/placeholder.svg?height=400&width=600",
      category: "Sosial",
      date: "10 Januari 2024",
      author: "Admin Desa",
    },
    {
      id: 3,
      title: "Gotong Royong Pembersihan Lingkungan Desa",
      excerpt:
        "Kegiatan gotong royong pembersihan lingkungan desa dilaksanakan serentak di seluruh dusun. Antusiasme masyarakat sangat tinggi dalam menjaga kebersihan lingkungan.",
      image: "/placeholder.svg?height=400&width=600",
      category: "Lingkungan",
      date: "5 Januari 2024",
      author: "Admin Desa",
    },
    {
      id: 4,
      title: "Pelatihan UMKM untuk Meningkatkan Ekonomi Desa",
      excerpt:
        "Dinas Koperasi dan UMKM mengadakan pelatihan bagi pelaku usaha mikro di desa. Pelatihan ini bertujuan untuk meningkatkan kapasitas dan daya saing produk lokal.",
      image: "/placeholder.svg?height=400&width=600",
      category: "Ekonomi",
      date: "3 Januari 2024",
      author: "Admin Desa",
    },
    {
      id: 5,
      title: "Posyandu Balita Rutin Bulan Januari",
      excerpt:
        "Kegiatan Posyandu balita rutin bulan Januari telah dilaksanakan di 8 dusun. Tercatat 150 balita mendapatkan pelayanan kesehatan dan imunisasi.",
      image: "/placeholder.svg?height=400&width=600",
      category: "Kesehatan",
      date: "2 Januari 2024",
      author: "Admin Desa",
    },
    {
      id: 6,
      title: "Festival Budaya Desa Meriahkan Tahun Baru",
      excerpt:
        "Festival budaya desa digelar untuk menyambut tahun baru 2024. Berbagai pertunjukan seni dan budaya lokal ditampilkan dalam acara ini.",
      image: "/placeholder.svg?height=400&width=600",
      category: "Budaya",
      date: "1 Januari 2024",
      author: "Admin Desa",
    },
  ]

  const pengumuman = [
    {
      title: "Jadwal Pelayanan Administrasi Libur Lebaran",
      date: "20 Januari 2024",
    },
    {
      title: "Pendaftaran Bantuan Langsung Tunai Dibuka",
      date: "18 Januari 2024",
    },
    {
      title: "Pemadaman Listrik Terjadwal Minggu Depan",
      date: "15 Januari 2024",
    },
  ]

  const categoryColors: Record<string, string> = {
    Pemerintahan: "bg-primary text-primary-foreground",
    Sosial: "bg-secondary text-secondary-foreground",
    Lingkungan: "bg-accent text-accent-foreground",
    Ekonomi: "bg-primary text-primary-foreground",
    Kesehatan: "bg-secondary text-secondary-foreground",
    Budaya: "bg-accent text-accent-foreground",
  }

  return (
    <div className="py-12 md:py-16">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">Berita & Pengumuman</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Informasi terkini dan pengumuman penting dari Desa Sejahtera
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {isLoading ? (
              <>
                {Array.from({ length: 3 }).map((_, i) => (
                  <SkeletonCard key={i} />
                ))}
              </>
            ) : (
              berita.map((item) => (
                <Link key={item.id} href={`/berita/${item.id}`}>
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
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <Calendar className="w-4 h-4" />
                            <span>{item.date}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <User className="w-4 h-4" />
                            <span>{item.author}</span>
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

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Pengumuman */}
            <Card>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-4 text-foreground">Pengumuman Terbaru</h3>
                <div className="space-y-4">
                  {pengumuman.map((item, index) => (
                    <div key={index} className="pb-4 border-b border-border last:border-0 last:pb-0">
                      <h4 className="font-medium text-foreground mb-2 leading-snug hover:text-primary transition-colors cursor-pointer">
                        {item.title}
                      </h4>
                      <p className="text-sm text-muted-foreground">{item.date}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Kategori */}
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

            {/* Arsip */}
            <Card>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-4 text-foreground">Arsip</h3>
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-sm hover:text-primary transition-colors cursor-pointer">
                    <span className="text-foreground">Januari 2024</span>
                    <span className="text-muted-foreground">(6)</span>
                  </div>
                  <div className="flex justify-between items-center text-sm hover:text-primary transition-colors cursor-pointer">
                    <span className="text-foreground">Desember 2023</span>
                    <span className="text-muted-foreground">(8)</span>
                  </div>
                  <div className="flex justify-between items-center text-sm hover:text-primary transition-colors cursor-pointer">
                    <span className="text-foreground">November 2023</span>
                    <span className="text-muted-foreground">(5)</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Building2, Users, ImageIcon, Newspaper, MessageSquare, FileText, Calendar, Store, FileCheck, Award as IdCard, Baby } from 'lucide-react'
import { ServiceSchedule } from "@/components/service-schedule"
import { beritaAPI } from "@/lib/api/endpoints"

export default async function HomePage() {
  let latestNews = []

  try {
    const newsResponse = await beritaAPI.getAll({ limit: 3 })
    if (newsResponse.success && newsResponse.data) {
      latestNews = newsResponse.data.slice(0, 3)
    }
  } catch (error) {
    console.error('Failed to fetch latest news:', error)
  }

  const features = [
    {
      icon: Building2,
      title: "Profil Desa",
      description: "Informasi lengkap tentang sejarah, visi misi, dan data desa",
      href: "/profil",
      color: "text-primary",
    },
    {
      icon: Users,
      title: "Perangkat Desa",
      description: "Susunan organisasi dan perangkat desa",
      href: "/perangkat-desa",
      color: "text-secondary",
    },
    {
      icon: Newspaper,
      title: "Berita & Pengumuman",
      description: "Informasi terkini dan pengumuman penting",
      href: "/berita",
      color: "text-accent",
    },
    {
      icon: ImageIcon,
      title: "Galeri",
      description: "Dokumentasi foto dan video kegiatan desa",
      href: "/galeri",
      color: "text-primary",
    },
    {
      icon: MessageSquare,
      title: "Aduan Masyarakat",
      description: "Sampaikan aspirasi dan keluhan Anda",
      href: "/aduan",
      color: "text-secondary",
    },
    {
      icon: FileText,
      title: "Cadar Hukum Desa",
      description: "Peraturan dan regulasi desa",
      href: "/cadar-hukum",
      color: "text-accent",
    },
    {
      icon: Store,
      title: "Koperasi Merah Putih",
      description: "Informasi koperasi desa",
      href: "/koperasi",
      color: "text-primary",
    },
    {
      icon: Calendar,
      title: "Agenda Desa",
      description: "Jadwal kegiatan dan acara desa",
      href: "/agenda",
      color: "text-secondary",
    },
    {
      icon: FileCheck,
      title: "Kartu Keluarga (KK)",
      description: "Layanan pembuatan dan pengurusan Kartu Keluarga",
      href: "/layanan/kartu-keluarga",
      color: "text-accent",
    },
    {
      icon: IdCard,
      title: "Kartu Tanda Penduduk (KTP)",
      description: "Layanan pembuatan dan pengurusan KTP",
      href: "/layanan/ktp",
      color: "text-primary",
    },
    {
      icon: Baby,
      title: "Akta Kelahiran",
      description: "Layanan pembuatan dan pengurusan Akta Kelahiran",
      href: "/layanan/akta-kelahiran",
      color: "text-secondary",
    },
  ]

  return (
    <div className="flex flex-col">
      {/* Hero Section - Now completely static */}
      <section className="relative bg-gradient-to-br from-primary to-secondary text-primary-foreground py-32 md:py-40">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="/placeholder.svg?height=800&width=1920"
            alt="Desa Ngombakan"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-primary/90 to-secondary/90" />
        </div>

        {/* Content */}
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-balance">
              Selamat Datang di Desa Ngombakan
            </h1>
            <p className="text-lg md:text-xl mb-8 text-primary-foreground/90 leading-relaxed max-w-3xl mx-auto">
              Portal informasi dan layanan digital untuk masyarakat Desa Ngombakan. Akses informasi desa, berita terkini, dan layanan publik dengan mudah.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Button size="lg" variant="secondary" asChild>
                <Link href="/profil">Tentang Kami</Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
                asChild
              >
                <Link href="/berita">Berita Terbaru</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">Layanan & Informasi</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Berbagai layanan dan informasi yang dapat Anda akses untuk memudahkan interaksi dengan pemerintah desa
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <Link key={index} href={feature.href}>
                  <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer group">
                    <CardContent className="p-6">
                      <div
                        className={`w-12 h-12 rounded-lg bg-muted flex items-center justify-center mb-4 group-hover:scale-110 transition-transform ${feature.color}`}
                      >
                        <Icon className="w-6 h-6" />
                      </div>
                      <h3 className="font-bold text-lg mb-2 text-foreground">{feature.title}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
                    </CardContent>
                  </Card>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* Latest News */}
      <section className="py-16 md:py-24 bg-muted">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-2 text-foreground">Berita Terkini</h2>
              <p className="text-muted-foreground">Informasi dan kegiatan terbaru dari desa</p>
            </div>
            <Button variant="outline" asChild>
              <Link href="/berita">Lihat Semua</Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {latestNews.length > 0 ? (
              latestNews.map((news) => (
                <Link href={`/berita/${news.id}`} key={news.id}>
                  <Card className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer group">
                    <div className="aspect-video overflow-hidden">
                      <img
                        src={news.gambar_utama || "/placeholder.svg?height=200&width=400&query=news"}
                        alt={news.judul}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <CardContent className="p-6">
                      <p className="text-sm text-muted-foreground mb-2">
                        {new Date(news.published_at).toLocaleDateString('id-ID', {
                          day: 'numeric',
                          month: 'long',
                          year: 'numeric'
                        })}
                      </p>
                      <h3 className="font-bold text-lg text-foreground group-hover:text-primary transition-colors line-clamp-2">
                        {news.judul}
                      </h3>
                    </CardContent>
                  </Card>
                </Link>
              ))
            ) : (
              <div className="col-span-full text-center py-12">
                <p className="text-muted-foreground">Belum ada berita terbaru</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Service Schedule Section */}
      <section className="py-16 md:py-24 bg-muted">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <ServiceSchedule />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ada Pertanyaan atau Keluhan?</h2>
          <p className="text-lg mb-8 text-primary-foreground/90 max-w-2xl mx-auto leading-relaxed">
            Kami siap mendengarkan aspirasi dan keluhan Anda untuk meningkatkan pelayanan
          </p>
          <Button size="lg" variant="secondary" asChild>
            <Link href="/aduan">Sampaikan Aduan Sekarang</Link>
          </Button>
        </div>
      </section>
    </div>
  )
}

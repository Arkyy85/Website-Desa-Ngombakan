import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
  Building2,
  Users,
  ImageIcon,
  Newspaper,
  MessageSquare,
  FileText,
  Calendar,
  Store,
  FileCheck,
  Award as IdCard,
  Baby,
} from "lucide-react"
import { ServiceSchedule } from "@/components/service-schedule"

export default function HomePage() {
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
      title: "Struktur Pemerintahan",
      description: "Susunan organisasi dan perangkat desa",
      href: "/struktur-pemerintahan",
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

  const latestNews = [
    {
      title: "Musyawarah Desa Tahun 2024",
      date: "15 Januari 2024",
      image: "/placeholder.svg?height=200&width=400",
    },
    {
      title: "Program Bantuan Sosial Tahap 1",
      date: "10 Januari 2024",
      image: "/placeholder.svg?height=200&width=400",
    },
    {
      title: "Gotong Royong Pembersihan Desa",
      date: "5 Januari 2024",
      image: "/placeholder.svg?height=200&width=400",
    },
  ]

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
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
              Portal informasi dan layanan digital untuk masyarakat Desa Ngombakan. Akses informasi desa, berita
              terkini, dan layanan publik dengan mudah.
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
            {latestNews.map((news, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer group">
                <div className="aspect-video overflow-hidden">
                  <img
                    src={news.image || "/placeholder.svg"}
                    alt={news.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <CardContent className="p-6">
                  <p className="text-sm text-muted-foreground mb-2">{news.date}</p>
                  <h3 className="font-bold text-lg text-foreground group-hover:text-primary transition-colors">
                    {news.title}
                  </h3>
                </CardContent>
              </Card>
            ))}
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

      {/* Map Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">Lokasi Kantor Desa</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Kunjungi kantor desa kami untuk layanan langsung
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="aspect-video rounded-lg overflow-hidden border border-border shadow-lg">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.521260322283!2d106.8195613!3d-6.1944491!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f5d2e764b12d%3A0x3d2ad6e1e0e9bcc8!2sMonas!5e0!3m2!1sen!2sid!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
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

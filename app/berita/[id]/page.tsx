import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, User, ArrowLeft, Share2 } from "lucide-react"

export default function BeritaDetailPage({ params }: { params: { id: string } }) {
  // Dummy data - nantinya akan diambil dari Supabase berdasarkan ID
  const berita = {
    id: params.id,
    title: "Musyawarah Desa Tahun 2024 Digelar dengan Sukses",
    image: "/placeholder.svg?height=600&width=1200",
    category: "Pemerintahan",
    date: "15 Januari 2024",
    author: "Admin Desa",
    content: `
      <p>Musyawarah Desa tahun 2024 telah digelar dengan sukses pada tanggal 15 Januari 2024 di Balai Desa Sejahtera. Acara ini dihadiri oleh seluruh perangkat desa, BPD, dan perwakilan masyarakat dari 8 dusun.</p>
      
      <p>Kepala Desa Budi Santoso, S.Sos dalam sambutannya menyampaikan bahwa Musyawarah Desa ini merupakan forum tertinggi dalam pengambilan keputusan di tingkat desa. "Melalui musyawarah ini, kita akan membahas berbagai program pembangunan dan pemberdayaan masyarakat untuk tahun 2024," ujarnya.</p>
      
      <h3>Agenda Pembahasan</h3>
      <p>Beberapa agenda penting yang dibahas dalam musyawarah ini antara lain:</p>
      <ul>
        <li>Laporan pertanggungjawaban Kepala Desa tahun 2023</li>
        <li>Rencana Kerja Pemerintah Desa (RKPDes) tahun 2024</li>
        <li>Anggaran Pendapatan dan Belanja Desa (APBDes) tahun 2024</li>
        <li>Program prioritas pembangunan infrastruktur desa</li>
        <li>Program pemberdayaan ekonomi masyarakat</li>
      </ul>
      
      <h3>Hasil Musyawarah</h3>
      <p>Musyawarah menghasilkan beberapa keputusan penting, di antaranya:</p>
      <ol>
        <li>Persetujuan RKPDes dan APBDes tahun 2024 dengan total anggaran Rp 2,5 miliar</li>
        <li>Prioritas pembangunan jalan desa sepanjang 3 km di Dusun Mawar dan Melati</li>
        <li>Program pelatihan UMKM untuk 100 pelaku usaha mikro</li>
        <li>Pembangunan 2 unit MCK umum di Dusun Anggrek dan Dahlia</li>
        <li>Program bantuan pendidikan untuk 50 siswa kurang mampu</li>
      </ol>
      
      <p>Sekretaris Desa Siti Aminah, S.Pd menyampaikan apresiasi atas partisipasi aktif masyarakat dalam musyawarah ini. "Kehadiran dan masukan dari masyarakat sangat penting untuk memastikan program-program yang kita jalankan sesuai dengan kebutuhan," katanya.</p>
      
      <p>Musyawarah ditutup dengan komitmen bersama untuk melaksanakan seluruh program yang telah disepakati demi kemajuan dan kesejahteraan masyarakat Desa Sejahtera.</p>
    `,
  }

  const relatedNews = [
    {
      id: 2,
      title: "Program Bantuan Sosial Tahap 1 Telah Disalurkan",
      image: "/placeholder.svg?height=200&width=300",
      date: "10 Januari 2024",
    },
    {
      id: 3,
      title: "Gotong Royong Pembersihan Lingkungan Desa",
      image: "/placeholder.svg?height=200&width=300",
      date: "5 Januari 2024",
    },
    {
      id: 4,
      title: "Pelatihan UMKM untuk Meningkatkan Ekonomi Desa",
      image: "/placeholder.svg?height=200&width=300",
      date: "3 Januari 2024",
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
              <Badge className={`mb-4 ${categoryColors[berita.category] || ""}`}>{berita.category}</Badge>
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-foreground text-balance">
                {berita.title}
              </h1>
              <div className="flex flex-wrap items-center gap-4 text-muted-foreground mb-6">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  <span>{berita.date}</span>
                </div>
                <div className="flex items-center gap-2">
                  <User className="w-4 h-4" />
                  <span>{berita.author}</span>
                </div>
                <Button variant="outline" size="sm" className="gap-2 ml-auto bg-transparent">
                  <Share2 className="w-4 h-4" />
                  Bagikan
                </Button>
              </div>
            </div>

            {/* Featured Image */}
            <div className="aspect-video rounded-lg overflow-hidden mb-8 bg-muted">
              <img src={berita.image || "/placeholder.svg"} alt={berita.title} className="w-full h-full object-cover" />
            </div>

            {/* Content */}
            <div
              className="prose prose-lg max-w-none mb-12"
              dangerouslySetInnerHTML={{ __html: berita.content }}
              style={{
                color: "var(--color-foreground)",
              }}
            />
          </article>

          {/* Related News */}
          <div className="mt-16">
            <h2 className="text-2xl font-bold mb-6 text-foreground">Berita Terkait</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedNews.map((news) => (
                <Link key={news.id} href={`/berita/${news.id}`}>
                  <Card className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer group">
                    <div className="aspect-video overflow-hidden bg-muted">
                      <img
                        src={news.image || "/placeholder.svg"}
                        alt={news.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <CardContent className="p-4">
                      <h3 className="font-bold text-foreground mb-2 line-clamp-2 group-hover:text-primary transition-colors">
                        {news.title}
                      </h3>
                      <p className="text-sm text-muted-foreground">{news.date}</p>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

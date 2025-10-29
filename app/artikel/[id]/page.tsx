import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, User, Clock, ArrowLeft, Share2 } from "lucide-react"

export default function ArtikelDetailPage({ params }: { params: { id: string } }) {
  // Dummy data - nantinya akan diambil dari Supabase berdasarkan ID
  const artikel = {
    id: params.id,
    title: "Tips Meningkatkan Hasil Panen Padi di Musim Hujan",
    image: "/placeholder.svg?height=600&width=1200",
    category: "Pertanian",
    date: "22 Januari 2024",
    author: "Ir. Bambang Sutrisno",
    readTime: "5 menit",
    content: `
      <p>Musim hujan menjadi tantangan tersendiri bagi petani padi. Curah hujan yang tinggi dapat menyebabkan berbagai masalah seperti banjir, serangan hama dan penyakit, serta kualitas gabah yang menurun. Namun dengan pengelolaan yang tepat, hasil panen tetap dapat optimal.</p>
      
      <h3>1. Persiapan Lahan yang Baik</h3>
      <p>Persiapan lahan merupakan kunci utama keberhasilan budidaya padi di musim hujan. Pastikan sistem drainase berfungsi dengan baik untuk mencegah genangan air berlebih. Buat saluran pembuangan air di sekeliling lahan dengan kedalaman minimal 30 cm.</p>
      
      <h3>2. Pemilihan Varietas Unggul</h3>
      <p>Pilih varietas padi yang tahan terhadap penyakit dan memiliki umur panen yang sesuai dengan kondisi musim hujan. Beberapa varietas yang direkomendasikan antara lain:</p>
      <ul>
        <li>Inpari 32 - tahan terhadap penyakit hawar daun bakteri</li>
        <li>Inpari 42 - tahan terhadap wereng coklat</li>
        <li>Ciherang - adaptif terhadap berbagai kondisi lahan</li>
      </ul>
      
      <h3>3. Pengaturan Waktu Tanam</h3>
      <p>Atur waktu tanam agar fase generatif (pembungaan dan pengisian bulir) tidak bertepatan dengan puncak musim hujan. Idealnya, tanam padi 2-3 minggu sebelum musim hujan dimulai atau tunggu hingga intensitas hujan mulai berkurang.</p>
      
      <h3>4. Pengendalian Hama dan Penyakit</h3>
      <p>Musim hujan meningkatkan risiko serangan hama dan penyakit. Lakukan monitoring rutin minimal 2 kali seminggu. Beberapa langkah pencegahan yang dapat dilakukan:</p>
      <ul>
        <li>Gunakan benih bersertifikat yang bebas penyakit</li>
        <li>Terapkan sistem tanam jajar legowo untuk sirkulasi udara yang baik</li>
        <li>Gunakan pestisida nabati atau hayati sebagai prioritas</li>
        <li>Lakukan sanitasi lahan dengan membersihkan gulma dan sisa tanaman</li>
      </ul>
      
      <h3>5. Pemupukan yang Tepat</h3>
      <p>Curah hujan tinggi dapat menyebabkan pencucian unsur hara. Sesuaikan dosis dan waktu pemupukan:</p>
      <ul>
        <li>Berikan pupuk dasar sebelum tanam dengan dosis sesuai rekomendasi</li>
        <li>Lakukan pemupukan susulan dalam dosis kecil tapi lebih sering</li>
        <li>Gunakan pupuk slow release untuk mengurangi kehilangan unsur hara</li>
      </ul>
      
      <h3>6. Pengelolaan Air</h3>
      <p>Meskipun musim hujan, pengelolaan air tetap penting. Jangan biarkan air menggenang terlalu tinggi (maksimal 5-10 cm). Buang air berlebih melalui saluran drainase untuk mencegah keracunan dan serangan penyakit.</p>
      
      <h3>Kesimpulan</h3>
      <p>Dengan penerapan teknik budidaya yang tepat, petani dapat tetap memperoleh hasil panen yang optimal di musim hujan. Kunci utamanya adalah persiapan yang matang, pemilihan varietas yang tepat, dan monitoring yang intensif. Jangan ragu untuk berkonsultasi dengan penyuluh pertanian setempat untuk mendapatkan rekomendasi yang lebih spesifik sesuai kondisi lahan Anda.</p>
    `,
  }

  const relatedArticles = [
    {
      id: 2,
      title: "Memanfaatkan Lahan Pekarangan untuk Ketahanan Pangan",
      image: "/placeholder.svg?height=200&width=300",
      date: "10 Januari 2024",
    },
    {
      id: 3,
      title: "Pengelolaan Sampah Organik Menjadi Pupuk Kompos",
      image: "/placeholder.svg?height=200&width=300",
      date: "8 Januari 2024",
    },
  ]

  const categoryColors: Record<string, string> = {
    Pertanian: "bg-primary text-primary-foreground",
    Ekonomi: "bg-secondary text-secondary-foreground",
    Kesehatan: "bg-accent text-accent-foreground",
    Budaya: "bg-primary text-primary-foreground",
    Lingkungan: "bg-secondary text-secondary-foreground",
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
              <Badge className={`mb-4 ${categoryColors[artikel.category] || ""}`}>{artikel.category}</Badge>
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-foreground text-balance">
                {artikel.title}
              </h1>
              <div className="flex flex-wrap items-center gap-4 text-muted-foreground mb-6">
                <div className="flex items-center gap-2">
                  <User className="w-4 h-4" />
                  <span>{artikel.author}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  <span>{artikel.date}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  <span>{artikel.readTime}</span>
                </div>
                <Button variant="outline" size="sm" className="gap-2 ml-auto bg-transparent">
                  <Share2 className="w-4 h-4" />
                  Bagikan
                </Button>
              </div>
            </div>

            {/* Featured Image */}
            <div className="aspect-video rounded-lg overflow-hidden mb-8 bg-muted">
              <img
                src={artikel.image || "/placeholder.svg"}
                alt={artikel.title}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Content */}
            <div
              className="prose prose-lg max-w-none mb-12"
              dangerouslySetInnerHTML={{ __html: artikel.content }}
              style={{
                color: "var(--color-foreground)",
              }}
            />
          </article>

          {/* Related Articles */}
          <div className="mt-16">
            <h2 className="text-2xl font-bold mb-6 text-foreground">Artikel Terkait</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {relatedArticles.map((article) => (
                <Link key={article.id} href={`/artikel/${article.id}`}>
                  <Card className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer group">
                    <div className="aspect-video overflow-hidden bg-muted">
                      <img
                        src={article.image || "/placeholder.svg"}
                        alt={article.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <CardContent className="p-4">
                      <h3 className="font-bold text-foreground mb-2 line-clamp-2 group-hover:text-primary transition-colors">
                        {article.title}
                      </h3>
                      <p className="text-sm text-muted-foreground">{article.date}</p>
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

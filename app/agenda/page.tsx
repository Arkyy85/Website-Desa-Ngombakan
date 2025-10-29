import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, Clock, MapPin } from "lucide-react"

export default function AgendaPage() {
  const agenda = [
    {
      id: 1,
      title: "Musyawarah Desa Pembahasan APBDes 2025",
      date: "28 Januari 2024",
      time: "09:00 - 12:00 WIB",
      location: "Balai Desa Sejahtera",
      category: "Pemerintahan",
      description: "Pembahasan Anggaran Pendapatan dan Belanja Desa tahun 2025 bersama BPD dan tokoh masyarakat.",
    },
    {
      id: 2,
      title: "Posyandu Balita dan Lansia",
      date: "30 Januari 2024",
      time: "08:00 - 11:00 WIB",
      location: "Balai Dusun Mawar",
      category: "Kesehatan",
      description:
        "Pelayanan kesehatan rutin untuk balita dan lansia meliputi penimbangan, imunisasi, dan pemeriksaan kesehatan.",
    },
    {
      id: 3,
      title: "Pelatihan Digital Marketing untuk UMKM",
      date: "2 Februari 2024",
      time: "13:00 - 16:00 WIB",
      location: "Aula Kantor Desa",
      category: "Ekonomi",
      description: "Pelatihan pemasaran digital untuk pelaku UMKM desa agar dapat memasarkan produk secara online.",
    },
    {
      id: 4,
      title: "Gotong Royong Pembersihan Lingkungan",
      date: "4 Februari 2024",
      time: "07:00 - 10:00 WIB",
      location: "Seluruh Wilayah Desa",
      category: "Lingkungan",
      description: "Kegiatan gotong royong pembersihan lingkungan desa yang dilaksanakan serentak di 8 dusun.",
    },
    {
      id: 5,
      title: "Rapat Koordinasi RT/RW",
      date: "6 Februari 2024",
      time: "19:00 - 21:00 WIB",
      location: "Balai Desa Sejahtera",
      category: "Pemerintahan",
      description:
        "Rapat koordinasi bulanan dengan seluruh RT dan RW untuk evaluasi program dan pembahasan isu terkini.",
    },
    {
      id: 6,
      title: "Festival Budaya Desa",
      date: "10 Februari 2024",
      time: "08:00 - 17:00 WIB",
      location: "Lapangan Desa",
      category: "Budaya",
      description: "Festival budaya tahunan menampilkan berbagai pertunjukan seni dan budaya lokal.",
    },
    {
      id: 7,
      title: "Penyuluhan Pertanian Organik",
      date: "12 Februari 2024",
      time: "14:00 - 16:00 WIB",
      location: "Balai Dusun Melati",
      category: "Pertanian",
      description: "Penyuluhan tentang teknik pertanian organik dan pembuatan pupuk kompos dari limbah pertanian.",
    },
    {
      id: 8,
      title: "Senam Sehat Bersama",
      date: "15 Februari 2024",
      time: "06:00 - 07:30 WIB",
      location: "Lapangan Desa",
      category: "Kesehatan",
      description:
        "Kegiatan senam sehat bersama yang rutin dilaksanakan setiap minggu untuk meningkatkan kesehatan masyarakat.",
    },
  ]

  const categoryColors: Record<string, string> = {
    Pemerintahan: "bg-primary text-primary-foreground",
    Kesehatan: "bg-secondary text-secondary-foreground",
    Ekonomi: "bg-accent text-accent-foreground",
    Lingkungan: "bg-primary text-primary-foreground",
    Budaya: "bg-secondary text-secondary-foreground",
    Pertanian: "bg-accent text-accent-foreground",
  }

  return (
    <div className="py-12 md:py-16">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">Agenda Desa</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Jadwal kegiatan dan acara yang akan dilaksanakan di Desa Sejahtera
          </p>
        </div>

        {/* Calendar View */}
        <div className="max-w-5xl mx-auto space-y-4">
          {agenda.map((item) => (
            <Card key={item.id} className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex flex-col md:flex-row gap-6">
                  {/* Date Box */}
                  <div className="flex-shrink-0">
                    <div className="w-20 h-20 bg-primary rounded-lg flex flex-col items-center justify-center text-primary-foreground">
                      <span className="text-2xl font-bold">{item.date.split(" ")[0]}</span>
                      <span className="text-xs uppercase">{item.date.split(" ")[1]}</span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <div className="flex items-start justify-between gap-4 mb-3">
                      <h3 className="text-xl font-bold text-foreground">{item.title}</h3>
                      <Badge className={categoryColors[item.category] || ""}>{item.category}</Badge>
                    </div>

                    <p className="text-muted-foreground mb-4 leading-relaxed">{item.description}</p>

                    <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        <span>{item.date}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4" />
                        <span>{item.time}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4" />
                        <span>{item.location}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}

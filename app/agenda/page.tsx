import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, Clock, MapPin } from "lucide-react"
import { agendaAPI } from "@/lib/api/endpoints"

export default async function AgendaPage() {
  let agendaList = []
  let error = null

  try {
    const response = await agendaAPI.getAll()

    if (response.success && response.data) {
      // Filter only active agenda and sort by date
      agendaList = response.data
        .filter((item) => item.is_active === 1)
        .sort((a, b) => new Date(a.tanggal_mulai).getTime() - new Date(b.tanggal_mulai).getTime())
    }
  } catch (err) {
    console.error("Error fetching agenda:", err)
    error = "Gagal memuat agenda"
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric",
    })
  }

  const formatTime = (timeString: string) => {
    // Format HH:MM:SS to HH:MM WIB
    return timeString.substring(0, 5) + " WIB"
  }

  const categoryColors: Record<string, string> = {
    Pemerintahan: "bg-primary text-primary-foreground",
    Kesehatan: "bg-secondary text-secondary-foreground",
    Ekonomi: "bg-accent text-accent-foreground",
    Lingkungan: "bg-primary text-primary-foreground",
    Budaya: "bg-secondary text-secondary-foreground",
    Pertanian: "bg-accent text-accent-foreground",
    Pembangunan: "bg-primary text-primary-foreground",
  }

  return (
    <div className="py-12 md:py-16">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">Agenda Desa</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Jadwal kegiatan dan acara yang akan dilaksanakan di Desa Ngombakan
          </p>
        </div>

        {/* Calendar View */}
        <div className="max-w-5xl mx-auto space-y-4">
          {error ? (
            <Card className="p-6">
              <p className="text-center text-muted-foreground">{error}</p>
            </Card>
          ) : agendaList.length === 0 ? (
            <Card className="p-6">
              <p className="text-center text-muted-foreground">Belum ada agenda tersedia</p>
            </Card>
          ) : (
            agendaList.map((item) => (
              <Card key={item.id} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex flex-col md:flex-row gap-6">
                    {/* Date Box */}
                    <div className="flex-shrink-0">
                      <div className="w-20 h-20 bg-primary rounded-lg flex flex-col items-center justify-center text-primary-foreground">
                        <span className="text-2xl font-bold">{new Date(item.tanggal_mulai).getDate()}</span>
                        <span className="text-xs uppercase">
                          {new Date(item.tanggal_mulai).toLocaleDateString("id-ID", { month: "short" })}
                        </span>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex-1">
                      <div className="flex items-start justify-between gap-4 mb-3">
                        <h3 className="text-xl font-bold text-foreground">{item.judul}</h3>
                        <Badge className={categoryColors[item.kategori] || "bg-primary text-primary-foreground"}>
                          {item.kategori}
                        </Badge>
                      </div>

                      {item.deskripsi && <p className="text-muted-foreground mb-4 leading-relaxed">{item.deskripsi}</p>}

                      <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4" />
                          <span>
                            {formatDate(item.tanggal_mulai)}
                            {item.tanggal_selesai !== item.tanggal_mulai && ` - ${formatDate(item.tanggal_selesai)}`}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock className="w-4 h-4" />
                          <span>
                            {formatTime(item.waktu_mulai)} - {formatTime(item.waktu_selesai)}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <MapPin className="w-4 h-4" />
                          <span>{item.lokasi}</span>
                        </div>
                      </div>

                      {item.penyelenggara && (
                        <div className="mt-3 text-sm text-muted-foreground">
                          <span className="font-medium">Penyelenggara:</span> {item.penyelenggara}
                        </div>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </div>
    </div>
  )
}

import { Phone, Mail, Users, Heart, Calendar } from "lucide-react"
import { Card } from "@/components/ui/card"
import { SocialMediaIcons } from "@/components/social-media-icons"

export default function PosyanduPage() {
  const strukturPosyandu = [
    {
      id: 1,
      nama: "Ibu dr. Siti Rahayu",
      jabatan: "Koordinator Posyandu",
      foto: "/placeholder.svg?height=200&width=200",
      phone: "081234567809",
      email: "koordinator.posyandu@desasejahtera.id",
      alamat: "Jl. Kesehatan No. 3, Dusun Makmur",
      socialMedia: {
        facebook: "siti.rahayu",
        twitter: "@sitirahayu",
        instagram: "@siti.rahayu",
      },
    },
    {
      id: 2,
      nama: "Ibu Nur Hidayah, S.Kep",
      jabatan: "Bidan Desa",
      foto: "/placeholder.svg?height=200&width=200",
      phone: "081234567810",
      email: "bidan.posyandu@desasejahtera.id",
      alamat: "Jl. Sehat Sentosa No. 7, Dusun Sejahtera",
      socialMedia: {
        facebook: "nur.hidayah",
        twitter: "@nurhidayah",
        instagram: "@nur.hidayah",
      },
    },
    {
      id: 3,
      nama: "Ibu Fatimah",
      jabatan: "Kader Posyandu",
      foto: "/placeholder.svg?height=200&width=200",
      phone: "081234567811",
      email: "kader1.posyandu@desasejahtera.id",
      alamat: "Jl. Melati No. 10, Dusun Makmur",
      socialMedia: {
        facebook: "fatimah",
        twitter: "@fatimah",
        instagram: "@fatimah",
      },
    },
    {
      id: 4,
      nama: "Ibu Aminah",
      jabatan: "Kader Posyandu",
      foto: "/placeholder.svg?height=200&width=200",
      phone: "081234567812",
      email: "kader2.posyandu@desasejahtera.id",
      alamat: "Jl. Mawar No. 5, Dusun Sejahtera",
      socialMedia: {
        facebook: "aminah",
        twitter: "@aminah",
        instagram: "@aminah",
      },
    },
  ]

  const layananPosyandu = [
    {
      id: 1,
      nama: "Pemeriksaan Ibu Hamil",
      deskripsi: "Pemeriksaan kesehatan rutin untuk ibu hamil dan pemberian vitamin",
      icon: Heart,
    },
    {
      id: 2,
      nama: "Imunisasi Balita",
      deskripsi: "Pemberian imunisasi lengkap untuk bayi dan balita sesuai jadwal",
      icon: Users,
    },
    {
      id: 3,
      nama: "Penimbangan Balita",
      deskripsi: "Pemantauan pertumbuhan dan perkembangan balita secara berkala",
      icon: Heart,
    },
    {
      id: 4,
      nama: "Penyuluhan Kesehatan",
      deskripsi: "Edukasi kesehatan untuk ibu dan keluarga tentang gizi dan kesehatan",
      icon: Users,
    },
  ]

  const jadwalPosyandu = [
    {
      id: 1,
      lokasi: "Posyandu Melati - Dusun Makmur",
      hari: "Setiap Senin",
      waktu: "08:00 - 11:00 WIB",
    },
    {
      id: 2,
      lokasi: "Posyandu Mawar - Dusun Sejahtera",
      hari: "Setiap Rabu",
      waktu: "08:00 - 11:00 WIB",
    },
  ]

  return (
    <div className="min-h-screen bg-background py-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-4">Posyandu (Pos Pelayanan Terpadu)</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Pusat kegiatan masyarakat dalam upaya pelayanan kesehatan dan keluarga berencana yang dilaksanakan oleh,
            dari, dan untuk masyarakat
          </p>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <Card className="p-6 text-center">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="w-6 h-6 text-primary" />
            </div>
            <div className="text-3xl font-bold text-foreground mb-2">{strukturPosyandu.length}</div>
            <div className="text-sm text-muted-foreground">Tenaga Kesehatan</div>
          </Card>
          <Card className="p-6 text-center">
            <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Heart className="w-6 h-6 text-secondary" />
            </div>
            <div className="text-3xl font-bold text-foreground mb-2">{jadwalPosyandu.length}</div>
            <div className="text-sm text-muted-foreground">Lokasi Posyandu</div>
          </Card>
          <Card className="p-6 text-center">
            <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Calendar className="w-6 h-6 text-accent" />
            </div>
            <div className="text-3xl font-bold text-foreground mb-2">{layananPosyandu.length}</div>
            <div className="text-sm text-muted-foreground">Jenis Layanan</div>
          </Card>
        </div>

        {/* Struktur Posyandu */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-foreground mb-6 text-center">Tenaga Kesehatan Posyandu</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {strukturPosyandu.map((petugas) => (
              <Card key={petugas.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="p-6">
                  <div className="text-center mb-4">
                    <img
                      src={petugas.foto || "/placeholder.svg"}
                      alt={petugas.nama}
                      className="w-32 h-32 rounded-full object-cover mx-auto mb-4"
                    />
                    <h3 className="text-lg font-bold text-foreground mb-1">{petugas.nama}</h3>
                    <p className="text-sm font-medium text-primary mb-3">{petugas.jabatan}</p>
                  </div>

                  <div className="space-y-3 mb-4">
                    <div className="flex items-start gap-2 text-sm text-muted-foreground">
                      <Phone className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                      <a href={`tel:${petugas.phone}`} className="hover:text-primary transition-colors">
                        {petugas.phone}
                      </a>
                    </div>
                    <div className="flex items-start gap-2 text-sm text-muted-foreground">
                      <Mail className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                      <a href={`mailto:${petugas.email}`} className="hover:text-primary transition-colors break-all">
                        {petugas.email}
                      </a>
                    </div>
                  </div>

                  <div className="border-t border-border pt-4">
                    <SocialMediaIcons socialMedia={petugas.socialMedia} />
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Layanan Posyandu */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-foreground mb-6 text-center">Layanan Posyandu</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {layananPosyandu.map((layanan) => (
              <Card key={layanan.id} className="p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <layanan.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-foreground mb-2">{layanan.nama}</h3>
                    <p className="text-sm text-muted-foreground">{layanan.deskripsi}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Jadwal Posyandu */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-foreground mb-6 text-center">Jadwal Posyandu</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {jadwalPosyandu.map((jadwal) => (
              <Card key={jadwal.id} className="p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <Calendar className="w-6 h-6 text-secondary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-foreground mb-2">{jadwal.lokasi}</h3>
                    <p className="text-sm text-muted-foreground mb-1">{jadwal.hari}</p>
                    <p className="text-sm font-medium text-primary">{jadwal.waktu}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Info Section */}
        <Card className="p-8">
          <h2 className="text-2xl font-bold text-foreground mb-4">Tentang Posyandu</h2>
          <div className="prose prose-sm max-w-none text-muted-foreground">
            <p className="mb-4">
              Posyandu (Pos Pelayanan Terpadu) adalah pusat kegiatan masyarakat dalam upaya pelayanan kesehatan dan
              keluarga berencana yang dilaksanakan oleh, dari, dan untuk masyarakat dengan dukungan petugas kesehatan.
            </p>
            <h3 className="text-lg font-semibold text-foreground mb-2">5 Meja Posyandu:</h3>
            <ol className="list-decimal list-inside space-y-2">
              <li>Meja 1: Pendaftaran dan pencatatan</li>
              <li>Meja 2: Penimbangan balita</li>
              <li>Meja 3: Pengisian Kartu Menuju Sehat (KMS)</li>
              <li>Meja 4: Penyuluhan kesehatan dan gizi</li>
              <li>Meja 5: Pelayanan kesehatan (imunisasi, vitamin, dll)</li>
            </ol>
          </div>
        </Card>
      </div>
    </div>
  )
}

import { Phone, Mail, Users, Trophy } from "lucide-react"
import { Card } from "@/components/ui/card"
import { SocialMediaIcons } from "@/components/social-media-icons"

export default function KarangTarunaPage() {
  const strukturKarangTaruna = [
    {
      id: 1,
      nama: "Budi Santoso",
      jabatan: "Ketua Karang Taruna",
      foto: "/placeholder.svg?height=200&width=200",
      phone: "081234567805",
      email: "ketua.karangtaruna@desasejahtera.id",
      alamat: "Jl. Pemuda No. 5, Dusun Makmur",
      socialMedia: {
        facebook: "budi.santoso",
        twitter: "@budisantoso",
        instagram: "@budi.santoso",
      },
    },
    {
      id: 2,
      nama: "Rina Wulandari",
      jabatan: "Wakil Ketua",
      foto: "/placeholder.svg?height=200&width=200",
      phone: "081234567806",
      email: "wakil.karangtaruna@desasejahtera.id",
      alamat: "Jl. Diponegoro No. 12, Dusun Sejahtera",
      socialMedia: {
        facebook: "rina.wulandari",
        twitter: "@rinawulandari",
        instagram: "@rina.wulandari",
      },
    },
    {
      id: 3,
      nama: "Ahmad Fauzi",
      jabatan: "Sekretaris",
      foto: "/placeholder.svg?height=200&width=200",
      phone: "081234567807",
      email: "sekretaris.karangtaruna@desasejahtera.id",
      alamat: "Jl. Sudirman No. 8, Dusun Makmur",
      socialMedia: {
        facebook: "ahmad.fauzi",
        twitter: "@ahmadfauzi",
        instagram: "@ahmad.fauzi",
      },
    },
    {
      id: 4,
      nama: "Dewi Lestari",
      jabatan: "Bendahara",
      foto: "/placeholder.svg?height=200&width=200",
      phone: "081234567808",
      email: "bendahara.karangtaruna@desasejahtera.id",
      alamat: "Jl. Gatot Subroto No. 15, Dusun Sejahtera",
      socialMedia: {
        facebook: "dewi.lestari",
        twitter: "@dewilestari",
        instagram: "@dewi.lestari",
      },
    },
  ]

  const kegiatanKarangTaruna = [
    {
      id: 1,
      nama: "Olahraga Rutin",
      deskripsi: "Kegiatan olahraga bersama setiap minggu untuk menjaga kesehatan pemuda",
      jadwal: "Setiap Minggu, 16:00 WIB",
    },
    {
      id: 2,
      nama: "Pelatihan Keterampilan",
      deskripsi: "Workshop dan pelatihan untuk meningkatkan keterampilan pemuda",
      jadwal: "Setiap bulan",
    },
    {
      id: 3,
      nama: "Bakti Sosial",
      deskripsi: "Kegiatan sosial untuk membantu masyarakat yang membutuhkan",
      jadwal: "Setiap 3 bulan",
    },
    {
      id: 4,
      nama: "Peringatan Hari Besar",
      deskripsi: "Memeriahkan peringatan hari besar nasional dan keagamaan",
      jadwal: "Sesuai kalender",
    },
  ]

  return (
    <div className="min-h-screen bg-background py-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-4">Karang Taruna</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Organisasi kepemudaan di Indonesia sebagai wadah pengembangan generasi muda yang tumbuh dan berkembang atas
            dasar kesadaran dan tanggung jawab sosial
          </p>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <Card className="p-6 text-center">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="w-6 h-6 text-primary" />
            </div>
            <div className="text-3xl font-bold text-foreground mb-2">{strukturKarangTaruna.length}</div>
            <div className="text-sm text-muted-foreground">Pengurus Aktif</div>
          </Card>
          <Card className="p-6 text-center">
            <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="w-6 h-6 text-secondary" />
            </div>
            <div className="text-3xl font-bold text-foreground mb-2">45</div>
            <div className="text-sm text-muted-foreground">Anggota Aktif</div>
          </Card>
          <Card className="p-6 text-center">
            <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Trophy className="w-6 h-6 text-accent" />
            </div>
            <div className="text-3xl font-bold text-foreground mb-2">{kegiatanKarangTaruna.length}</div>
            <div className="text-sm text-muted-foreground">Program Rutin</div>
          </Card>
        </div>

        {/* Struktur Karang Taruna */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-foreground mb-6 text-center">Struktur Pengurus</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {strukturKarangTaruna.map((pengurus) => (
              <Card key={pengurus.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="p-6">
                  <div className="text-center mb-4">
                    <img
                      src={pengurus.foto || "/placeholder.svg"}
                      alt={pengurus.nama}
                      className="w-32 h-32 rounded-full object-cover mx-auto mb-4"
                    />
                    <h3 className="text-lg font-bold text-foreground mb-1">{pengurus.nama}</h3>
                    <p className="text-sm font-medium text-primary mb-3">{pengurus.jabatan}</p>
                  </div>

                  <div className="space-y-3 mb-4">
                    <div className="flex items-start gap-2 text-sm text-muted-foreground">
                      <Phone className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                      <a href={`tel:${pengurus.phone}`} className="hover:text-primary transition-colors">
                        {pengurus.phone}
                      </a>
                    </div>
                    <div className="flex items-start gap-2 text-sm text-muted-foreground">
                      <Mail className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                      <a href={`mailto:${pengurus.email}`} className="hover:text-primary transition-colors break-all">
                        {pengurus.email}
                      </a>
                    </div>
                  </div>

                  <div className="border-t border-border pt-4">
                    <SocialMediaIcons socialMedia={pengurus.socialMedia} />
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Kegiatan Karang Taruna */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-foreground mb-6 text-center">Program dan Kegiatan</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {kegiatanKarangTaruna.map((kegiatan) => (
              <Card key={kegiatan.id} className="p-6 hover:shadow-lg transition-shadow">
                <h3 className="text-lg font-bold text-foreground mb-2">{kegiatan.nama}</h3>
                <p className="text-sm text-muted-foreground mb-3">{kegiatan.deskripsi}</p>
                <div className="flex items-center gap-2 text-sm text-primary">
                  <Trophy className="w-4 h-4" />
                  <span>{kegiatan.jadwal}</span>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Info Section */}
        <Card className="p-8">
          <h2 className="text-2xl font-bold text-foreground mb-4">Tentang Karang Taruna</h2>
          <div className="prose prose-sm max-w-none text-muted-foreground">
            <p className="mb-4">
              Karang Taruna adalah organisasi kepemudaan di Indonesia sebagai wadah pengembangan generasi muda yang
              tumbuh dan berkembang atas dasar kesadaran dan tanggung jawab sosial dari, oleh, dan untuk masyarakat
              terutama generasi muda.
            </p>
            <h3 className="text-lg font-semibold text-foreground mb-2">Tujuan Karang Taruna:</h3>
            <ul className="list-disc list-inside space-y-2">
              <li>Terwujudnya pertumbuhan dan perkembangan kesadaran tanggung jawab sosial setiap generasi muda</li>
              <li>Terbentuknya jiwa dan semangat kejuangan generasi muda yang trampil dan berkepribadian</li>
              <li>Tumbuhnya potensi dan kemampuan generasi muda dalam berorganisasi</li>
              <li>Tercapainya kesejahteraan sosial yang semakin meningkat bagi generasi muda</li>
            </ul>
          </div>
        </Card>
      </div>
    </div>
  )
}

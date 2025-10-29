import { Phone, Mail, Users, Heart } from "lucide-react"
import { Card } from "@/components/ui/card"
import { SocialMediaIcons } from "@/components/social-media-icons"

export default function PKKPage() {
  const strukturPKK = [
    {
      id: 1,
      nama: "Ibu Sri Mulyani",
      jabatan: "Ketua PKK",
      foto: "/placeholder.svg?height=200&width=200",
      phone: "081234567801",
      email: "ketua.pkk@desasejahtera.id",
      alamat: "Jl. Kartini No. 12, Dusun Makmur",
      socialMedia: {
        facebook: "sri.mulyani",
        twitter: "@srimulyani",
        instagram: "@sri.mulyani",
      },
    },
    {
      id: 2,
      nama: "Ibu Ani Yudhoyono",
      jabatan: "Wakil Ketua PKK",
      foto: "/placeholder.svg?height=200&width=200",
      phone: "081234567802",
      email: "wakil.pkk@desasejahtera.id",
      alamat: "Jl. Dewi Sartika No. 7, Dusun Sejahtera",
      socialMedia: {
        facebook: "ani.yudhoyono",
        twitter: "@aniyudhoyono",
        instagram: "@ani.yudhoyono",
      },
    },
    {
      id: 3,
      nama: "Ibu Susi Pudjiastuti",
      jabatan: "Sekretaris PKK",
      foto: "/placeholder.svg?height=200&width=200",
      phone: "081234567803",
      email: "sekretaris.pkk@desasejahtera.id",
      alamat: "Jl. Cut Nyak Dien No. 3, Dusun Makmur",
      socialMedia: {
        facebook: "susi.pudjiastuti",
        twitter: "@susipudjiastuti",
        instagram: "@susi.pudjiastuti",
      },
    },
    {
      id: 4,
      nama: "Ibu Khofifah Indar",
      jabatan: "Bendahara PKK",
      foto: "/placeholder.svg?height=200&width=200",
      phone: "081234567804",
      email: "bendahara.pkk@desasejahtera.id",
      alamat: "Jl. Martha Christina No. 9, Dusun Sejahtera",
      socialMedia: {
        facebook: "khofifah.indar",
        twitter: "@khofifahindar",
        instagram: "@khofifah.indar",
      },
    },
  ]

  const programPKK = [
    {
      id: 1,
      nama: "Pokja I - Penghayatan dan Pengamalan Pancasila",
      deskripsi: "Pembinaan mental spiritual dan gotong royong",
      icon: Heart,
    },
    {
      id: 2,
      nama: "Pokja II - Gotong Royong",
      deskripsi: "Pembinaan sandang, pangan, dan perumahan",
      icon: Users,
    },
    {
      id: 3,
      nama: "Pokja III - Pangan, Sandang, dan Perumahan",
      deskripsi: "Peningkatan gizi keluarga dan kesehatan",
      icon: Heart,
    },
    {
      id: 4,
      nama: "Pokja IV - Pendidikan dan Keterampilan",
      deskripsi: "Peningkatan pendidikan dan keterampilan keluarga",
      icon: Users,
    },
  ]

  return (
    <div className="min-h-screen bg-background py-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-4">Pemberdayaan Kesejahteraan Keluarga (PKK)</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Organisasi kemasyarakatan yang memberdayakan wanita untuk turut berpartisipasi dalam pembangunan Indonesia
          </p>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12 max-w-2xl mx-auto">
          <Card className="p-6 text-center">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="w-6 h-6 text-primary" />
            </div>
            <div className="text-3xl font-bold text-foreground mb-2">{strukturPKK.length}</div>
            <div className="text-sm text-muted-foreground">Pengurus PKK</div>
          </Card>
          <Card className="p-6 text-center">
            <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Heart className="w-6 h-6 text-secondary" />
            </div>
            <div className="text-3xl font-bold text-foreground mb-2">{programPKK.length}</div>
            <div className="text-sm text-muted-foreground">Kelompok Kerja (Pokja)</div>
          </Card>
        </div>

        {/* PKK Structure */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-foreground mb-6 text-center">Struktur Pengurus PKK</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {strukturPKK.map((pengurus) => (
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

        {/* Program PKK */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-foreground mb-6 text-center">Program Kerja PKK</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {programPKK.map((program) => (
              <Card key={program.id} className="p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <program.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-foreground mb-2">{program.nama}</h3>
                    <p className="text-sm text-muted-foreground">{program.deskripsi}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Info Section */}
        <Card className="p-8">
          <h2 className="text-2xl font-bold text-foreground mb-4">Tentang PKK</h2>
          <div className="prose prose-sm max-w-none text-muted-foreground">
            <p className="mb-4">
              Pemberdayaan Kesejahteraan Keluarga (PKK) adalah organisasi kemasyarakatan yang memberdayakan wanita untuk
              turut berpartisipasi dalam pembangunan Indonesia. PKK bertujuan meningkatkan kesejahteraan keluarga
              melalui berbagai program pemberdayaan.
            </p>
            <h3 className="text-lg font-semibold text-foreground mb-2">10 Program Pokok PKK:</h3>
            <ol className="list-decimal list-inside space-y-2">
              <li>Penghayatan dan Pengamalan Pancasila</li>
              <li>Gotong Royong</li>
              <li>Pangan</li>
              <li>Sandang</li>
              <li>Perumahan dan Tata Laksana Rumah Tangga</li>
              <li>Pendidikan dan Keterampilan</li>
              <li>Kesehatan</li>
              <li>Mengembangkan Kehidupan Berkoperasi</li>
              <li>Kelestarian Lingkungan Hidup</li>
              <li>Perencanaan Sehat</li>
            </ol>
          </div>
        </Card>
      </div>
    </div>
  )
}

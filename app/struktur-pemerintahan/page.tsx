import { Card, CardContent } from "@/components/ui/card"
import { Mail, Phone, MapPin } from "lucide-react"
import { SocialMediaIcons } from "@/components/social-media-icons"

export default function StrukturPemerintahanPage() {
  const kepalaDesaData = {
    name: "Budi Santoso, S.Sos",
    position: "Kepala Desa",
    photo: "/placeholder.svg?height=300&width=300",
    phone: "0812-3456-7890",
    email: "kepala.desa@desasejahtera.id",
    address: "Jl. Raya Desa No. 1, Desa Sejahtera",
    socials: [
      { platform: "facebook" as const, username: "budisantoso", url: "https://facebook.com/budisantoso" },
      { platform: "twitter" as const, username: "budisantoso", url: "https://twitter.com/budisantoso" },
      { platform: "instagram" as const, username: "budisantoso", url: "https://instagram.com/budisantoso" },
    ],
  }

  const perangkatDesa = [
    {
      name: "Siti Aminah, S.Pd",
      position: "Sekretaris Desa",
      photo: "/placeholder.svg?height=200&width=200",
      phone: "0813-4567-8901",
      email: "sekretaris@desasejahtera.id",
      address: "Jl. Merdeka No. 5, Desa Sejahtera",
      socials: [
        { platform: "facebook" as const, username: "sitiaminah", url: "https://facebook.com/sitiaminah" },
        { platform: "twitter" as const, username: "sitiaminah", url: "https://twitter.com/sitiaminah" },
        { platform: "instagram" as const, username: "sitiaminah", url: "https://instagram.com/sitiaminah" },
      ],
    },
    {
      name: "Ahmad Yani, SE",
      position: "Kaur Keuangan",
      photo: "/placeholder.svg?height=200&width=200",
      phone: "0814-5678-9012",
      email: "keuangan@desasejahtera.id",
      address: "Jl. Sudirman No. 12, Desa Sejahtera",
      socials: [
        { platform: "facebook" as const, username: "ahmadyani", url: "https://facebook.com/ahmadyani" },
        { platform: "twitter" as const, username: "ahmadyani", url: "https://twitter.com/ahmadyani" },
        { platform: "instagram" as const, username: "ahmadyani", url: "https://instagram.com/ahmadyani" },
      ],
    },
    {
      name: "Dewi Lestari, S.Kom",
      position: "Kaur Umum",
      photo: "/placeholder.svg?height=200&width=200",
      phone: "0815-6789-0123",
      email: "umum@desasejahtera.id",
      address: "Jl. Gatot Subroto No. 8, Desa Sejahtera",
      socials: [
        { platform: "facebook" as const, username: "dewilestari", url: "https://facebook.com/dewilestari" },
        { platform: "twitter" as const, username: "dewilestari", url: "https://twitter.com/dewilestari" },
        { platform: "instagram" as const, username: "dewilestari", url: "https://instagram.com/dewilestari" },
      ],
    },
    {
      name: "Hendra Wijaya",
      position: "Kaur Perencanaan",
      photo: "/placeholder.svg?height=200&width=200",
      phone: "0816-7890-1234",
      email: "perencanaan@desasejahtera.id",
      address: "Jl. Ahmad Yani No. 15, Desa Sejahtera",
      socials: [
        { platform: "facebook" as const, username: "hendrawijaya", url: "https://facebook.com/hendrawijaya" },
        { platform: "twitter" as const, username: "hendrawijaya", url: "https://twitter.com/hendrawijaya" },
        { platform: "instagram" as const, username: "hendrawijaya", url: "https://instagram.com/hendrawijaya" },
      ],
    },
    {
      name: "Rina Kusuma",
      position: "Kasi Pemerintahan",
      photo: "/placeholder.svg?height=200&width=200",
      phone: "0817-8901-2345",
      email: "pemerintahan@desasejahtera.id",
      address: "Jl. Diponegoro No. 20, Desa Sejahtera",
      socials: [
        { platform: "facebook" as const, username: "rinakusuma", url: "https://facebook.com/rinakusuma" },
        { platform: "twitter" as const, username: "rinakusuma", url: "https://twitter.com/rinakusuma" },
        { platform: "instagram" as const, username: "rinakusuma", url: "https://instagram.com/rinakusuma" },
      ],
    },
    {
      name: "Bambang Sutrisno",
      position: "Kasi Kesejahteraan",
      photo: "/placeholder.svg?height=200&width=200",
      phone: "0818-9012-3456",
      email: "kesejahteraan@desasejahtera.id",
      address: "Jl. Kartini No. 7, Desa Sejahtera",
      socials: [
        { platform: "facebook" as const, username: "bambangsutrisno", url: "https://facebook.com/bambangsutrisno" },
        { platform: "twitter" as const, username: "bambangsutrisno", url: "https://twitter.com/bambangsutrisno" },
        { platform: "instagram" as const, username: "bambangsutrisno", url: "https://instagram.com/bambangsutrisno" },
      ],
    },
    {
      name: "Yuni Astuti",
      position: "Kasi Pelayanan",
      photo: "/placeholder.svg?height=200&width=200",
      phone: "0819-0123-4567",
      email: "pelayanan@desasejahtera.id",
      address: "Jl. Imam Bonjol No. 3, Desa Sejahtera",
      socials: [
        { platform: "facebook" as const, username: "yuniastuti", url: "https://facebook.com/yuniastuti" },
        { platform: "twitter" as const, username: "yuniastuti", url: "https://twitter.com/yuniastuti" },
        { platform: "instagram" as const, username: "yuniastuti", url: "https://instagram.com/yuniastuti" },
      ],
    },
  ]

  const kepalaDusun = [
    {
      name: "Suparman",
      position: "Kepala Dusun I",
      area: "Dusun Mawar",
      photo: "/placeholder.svg?height=200&width=200",
      address: "Jl. Mawar No. 1, Dusun Mawar",
      socials: [
        { platform: "facebook" as const, username: "suparman", url: "https://facebook.com/suparman" },
        { platform: "twitter" as const, username: "suparman", url: "https://twitter.com/suparman" },
        { platform: "instagram" as const, username: "suparman", url: "https://instagram.com/suparman" },
      ],
    },
    {
      name: "Joko Susilo",
      position: "Kepala Dusun II",
      area: "Dusun Melati",
      photo: "/placeholder.svg?height=200&width=200",
      address: "Jl. Melati No. 2, Dusun Melati",
      socials: [
        { platform: "facebook" as const, username: "jokosusilo", url: "https://facebook.com/jokosusilo" },
        { platform: "twitter" as const, username: "jokosusilo", url: "https://twitter.com/jokosusilo" },
        { platform: "instagram" as const, username: "jokosusilo", url: "https://instagram.com/jokosusilo" },
      ],
    },
    {
      name: "Sutarno",
      position: "Kepala Dusun III",
      area: "Dusun Anggrek",
      photo: "/placeholder.svg?height=200&width=200",
      address: "Jl. Anggrek No. 3, Dusun Anggrek",
      socials: [
        { platform: "facebook" as const, username: "sutarno", url: "https://facebook.com/sutarno" },
        { platform: "twitter" as const, username: "sutarno", url: "https://twitter.com/sutarno" },
        { platform: "instagram" as const, username: "sutarno", url: "https://instagram.com/sutarno" },
      ],
    },
    {
      name: "Wawan Setiawan",
      position: "Kepala Dusun IV",
      area: "Dusun Dahlia",
      photo: "/placeholder.svg?height=200&width=200",
      address: "Jl. Dahlia No. 4, Dusun Dahlia",
      socials: [
        { platform: "facebook" as const, username: "wawansetiawan", url: "https://facebook.com/wawansetiawan" },
        { platform: "twitter" as const, username: "wawansetiawan", url: "https://twitter.com/wawansetiawan" },
        { platform: "instagram" as const, username: "wawansetiawan", url: "https://instagram.com/wawansetiawan" },
      ],
    },
    {
      name: "Agus Priyanto",
      position: "Kepala Dusun V",
      area: "Dusun Kenanga",
      photo: "/placeholder.svg?height=200&width=200",
      address: "Jl. Kenanga No. 5, Dusun Kenanga",
      socials: [
        { platform: "facebook" as const, username: "aguspriyanto", url: "https://facebook.com/aguspriyanto" },
        { platform: "twitter" as const, username: "aguspriyanto", url: "https://twitter.com/aguspriyanto" },
        { platform: "instagram" as const, username: "aguspriyanto", url: "https://instagram.com/aguspriyanto" },
      ],
    },
    {
      name: "Rudi Hartono",
      position: "Kepala Dusun VI",
      area: "Dusun Tulip",
      photo: "/placeholder.svg?height=200&width=200",
      address: "Jl. Tulip No. 6, Dusun Tulip",
      socials: [
        { platform: "facebook" as const, username: "rudihartono", url: "https://facebook.com/rudihartono" },
        { platform: "twitter" as const, username: "rudihartono", url: "https://twitter.com/rudihartono" },
        { platform: "instagram" as const, username: "rudihartono", url: "https://instagram.com/rudihartono" },
      ],
    },
    {
      name: "Eko Prasetyo",
      position: "Kepala Dusun VII",
      area: "Dusun Sakura",
      photo: "/placeholder.svg?height=200&width=200",
      address: "Jl. Sakura No. 7, Dusun Sakura",
      socials: [
        { platform: "facebook" as const, username: "ekoprasetyo", url: "https://facebook.com/ekoprasetyo" },
        { platform: "twitter" as const, username: "ekoprasetyo", url: "https://twitter.com/ekoprasetyo" },
        { platform: "instagram" as const, username: "ekoprasetyo", url: "https://instagram.com/ekoprasetyo" },
      ],
    },
    {
      name: "Dedi Kurniawan",
      position: "Kepala Dusun VIII",
      area: "Dusun Teratai",
      photo: "/placeholder.svg?height=200&width=200",
      address: "Jl. Teratai No. 8, Dusun Teratai",
      socials: [
        { platform: "facebook" as const, username: "dedikurniawan", url: "https://facebook.com/dedikurniawan" },
        { platform: "twitter" as const, username: "dedikurniawan", url: "https://twitter.com/dedikurniawan" },
        { platform: "instagram" as const, username: "dedikurniawan", url: "https://instagram.com/dedikurniawan" },
      ],
    },
  ]

  return (
    <div className="py-12 md:py-16">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">Struktur Pemerintahan Desa</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Susunan organisasi dan perangkat Desa Sejahtera periode 2021-2027
          </p>
        </div>

        {/* Kepala Desa */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold mb-6 text-center text-foreground">Kepala Desa</h2>
          <Card className="max-w-2xl mx-auto">
            <CardContent className="p-8">
              <div className="flex flex-col md:flex-row items-center gap-6">
                <div className="w-48 h-48 rounded-lg overflow-hidden flex-shrink-0 bg-muted">
                  <img
                    src={kepalaDesaData.photo || "/placeholder.svg"}
                    alt={kepalaDesaData.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold mb-2 text-foreground text-center md:text-left">
                    {kepalaDesaData.name}
                  </h3>
                  <p className="text-lg text-primary font-medium mb-4 text-center md:text-left">
                    {kepalaDesaData.position}
                  </p>
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center gap-2 justify-center md:justify-start text-muted-foreground">
                      <Phone className="w-4 h-4 flex-shrink-0" />
                      <span className="text-sm">{kepalaDesaData.phone}</span>
                    </div>
                    <div className="flex items-center gap-2 justify-center md:justify-start text-muted-foreground">
                      <Mail className="w-4 h-4 flex-shrink-0" />
                      <a
                        href={`mailto:${kepalaDesaData.email}`}
                        className="text-sm hover:text-primary transition-colors"
                      >
                        {kepalaDesaData.email}
                      </a>
                    </div>
                    <div className="flex items-start gap-2 justify-center md:justify-start text-muted-foreground">
                      <MapPin className="w-4 h-4 flex-shrink-0 mt-0.5" />
                      <span className="text-sm">{kepalaDesaData.address}</span>
                    </div>
                  </div>
                  <SocialMediaIcons socials={kepalaDesaData.socials} />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Perangkat Desa */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold mb-6 text-center text-foreground">Perangkat Desa</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {perangkatDesa.map((perangkat, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="w-full aspect-square rounded-lg overflow-hidden mb-4 bg-muted">
                    <img
                      src={perangkat.photo || "/placeholder.svg"}
                      alt={perangkat.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <h3 className="font-bold text-lg mb-1 text-foreground text-center">{perangkat.name}</h3>
                  <p className="text-sm text-primary font-medium mb-3 text-center">{perangkat.position}</p>

                  <div className="space-y-2 mb-4 text-xs text-muted-foreground">
                    <div className="flex items-center gap-2 justify-center">
                      <Phone className="w-3 h-3 flex-shrink-0" />
                      <span>{perangkat.phone}</span>
                    </div>
                    <div className="flex items-center gap-2 justify-center">
                      <Mail className="w-3 h-3 flex-shrink-0" />
                      <a href={`mailto:${perangkat.email}`} className="hover:text-primary transition-colors">
                        {perangkat.email}
                      </a>
                    </div>
                    <div className="flex items-start gap-2 justify-center">
                      <MapPin className="w-3 h-3 flex-shrink-0 mt-0.5" />
                      <span className="text-center">{perangkat.address}</span>
                    </div>
                  </div>

                  <SocialMediaIcons socials={perangkat.socials} />
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Kepala Dusun */}
        <div>
          <h2 className="text-2xl font-bold mb-6 text-center text-foreground">Kepala Dusun</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {kepalaDusun.map((kadus, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="w-full aspect-square rounded-lg overflow-hidden mb-4 bg-muted">
                    <img
                      src={kadus.photo || "/placeholder.svg"}
                      alt={kadus.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <h3 className="font-bold text-lg mb-1 text-foreground text-center">{kadus.name}</h3>
                  <p className="text-sm text-primary font-medium text-center">{kadus.position}</p>
                  <p className="text-xs text-muted-foreground text-center mt-1 mb-3">{kadus.area}</p>

                  <div className="space-y-2 mb-4 text-xs text-muted-foreground">
                    <div className="flex items-start gap-2 justify-center">
                      <MapPin className="w-3 h-3 flex-shrink-0 mt-0.5" />
                      <span className="text-center">{kadus.address}</span>
                    </div>
                  </div>

                  <SocialMediaIcons socials={kadus.socials} />
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

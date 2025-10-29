import { Phone, Mail, Users } from "lucide-react"
import { Card } from "@/components/ui/card"
import { SocialMediaIcons } from "@/components/social-media-icons"

export default function BPDPage() {
  const strukturBPD = [
    {
      id: 1,
      nama: "Bapak Joko Widodo",
      jabatan: "Ketua BPD",
      foto: "/placeholder.svg?height=200&width=200",
      phone: "081234567896",
      email: "ketua.bpd@desasejahtera.id",
      alamat: "Jl. Merdeka No. 10, Dusun Makmur",
      socialMedia: {
        facebook: "joko.widodo",
        twitter: "@jokowidodo",
        instagram: "@joko.widodo",
      },
    },
    {
      id: 2,
      nama: "Ibu Mega Wati",
      jabatan: "Wakil Ketua BPD",
      foto: "/placeholder.svg?height=200&width=200",
      phone: "081234567897",
      email: "wakil.bpd@desasejahtera.id",
      alamat: "Jl. Proklamasi No. 5, Dusun Sejahtera",
      socialMedia: {
        facebook: "mega.wati",
        twitter: "@megawati",
        instagram: "@mega.wati",
      },
    },
    {
      id: 3,
      nama: "Bapak Susilo Bambang",
      jabatan: "Sekretaris BPD",
      foto: "/placeholder.svg?height=200&width=200",
      phone: "081234567898",
      email: "sekretaris.bpd@desasejahtera.id",
      alamat: "Jl. Kemerdekaan No. 15, Dusun Makmur",
      socialMedia: {
        facebook: "susilo.bambang",
        twitter: "@susilobambang",
        instagram: "@susilo.bambang",
      },
    },
    {
      id: 4,
      nama: "Bapak Prabowo Subianto",
      jabatan: "Anggota BPD",
      foto: "/placeholder.svg?height=200&width=200",
      phone: "081234567899",
      email: "anggota1.bpd@desasejahtera.id",
      alamat: "Jl. Pahlawan No. 20, Dusun Sejahtera",
      socialMedia: {
        facebook: "prabowo.subianto",
        twitter: "@prabowo",
        instagram: "@prabowo.subianto",
      },
    },
    {
      id: 5,
      nama: "Ibu Retno Marsudi",
      jabatan: "Anggota BPD",
      foto: "/placeholder.svg?height=200&width=200",
      phone: "081234567800",
      email: "anggota2.bpd@desasejahtera.id",
      alamat: "Jl. Veteran No. 8, Dusun Makmur",
      socialMedia: {
        facebook: "retno.marsudi",
        twitter: "@retnomarsudi",
        instagram: "@retno.marsudi",
      },
    },
  ]

  return (
    <div className="min-h-screen bg-background py-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-4">Badan Permusyawaratan Desa (BPD)</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Struktur organisasi Badan Permusyawaratan Desa Sejahtera yang bertugas mengawasi dan memberikan masukan
            kepada pemerintah desa
          </p>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12 max-w-2xl mx-auto">
          <Card className="p-6 text-center">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="w-6 h-6 text-primary" />
            </div>
            <div className="text-3xl font-bold text-foreground mb-2">{strukturBPD.length}</div>
            <div className="text-sm text-muted-foreground">Total Anggota BPD</div>
          </Card>
          <Card className="p-6 text-center">
            <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="w-6 h-6 text-secondary" />
            </div>
            <div className="text-3xl font-bold text-foreground mb-2">3</div>
            <div className="text-sm text-muted-foreground">Periode Jabatan (Tahun)</div>
          </Card>
        </div>

        {/* BPD Structure */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {strukturBPD.map((anggota) => (
            <Card key={anggota.id} className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="p-6">
                <div className="text-center mb-4">
                  <img
                    src={anggota.foto || "/placeholder.svg"}
                    alt={anggota.nama}
                    className="w-32 h-32 rounded-full object-cover mx-auto mb-4"
                  />
                  <h3 className="text-xl font-bold text-foreground mb-1">{anggota.nama}</h3>
                  <p className="text-sm font-medium text-primary mb-3">{anggota.jabatan}</p>
                </div>

                <div className="space-y-3 mb-4">
                  <div className="flex items-start gap-2 text-sm text-muted-foreground">
                    <Phone className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                    <a href={`tel:${anggota.phone}`} className="hover:text-primary transition-colors">
                      {anggota.phone}
                    </a>
                  </div>
                  <div className="flex items-start gap-2 text-sm text-muted-foreground">
                    <Mail className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                    <a href={`mailto:${anggota.email}`} className="hover:text-primary transition-colors break-all">
                      {anggota.email}
                    </a>
                  </div>
                </div>

                <div className="border-t border-border pt-4">
                  <SocialMediaIcons socialMedia={anggota.socialMedia} />
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Info Section */}
        <Card className="mt-12 p-8">
          <h2 className="text-2xl font-bold text-foreground mb-4">Tentang BPD</h2>
          <div className="prose prose-sm max-w-none text-muted-foreground">
            <p className="mb-4">
              Badan Permusyawaratan Desa (BPD) adalah lembaga yang melaksanakan fungsi pemerintahan yang anggotanya
              merupakan wakil dari penduduk desa berdasarkan keterwakilan wilayah dan ditetapkan secara demokratis.
            </p>
            <h3 className="text-lg font-semibold text-foreground mb-2">Tugas dan Fungsi BPD:</h3>
            <ul className="list-disc list-inside space-y-2 mb-4">
              <li>Membahas dan menyepakati Rancangan Peraturan Desa bersama Kepala Desa</li>
              <li>Menampung dan menyalurkan aspirasi masyarakat desa</li>
              <li>Melakukan pengawasan kinerja Kepala Desa</li>
              <li>Mengusulkan pengangkatan dan pemberhentian Kepala Desa</li>
              <li>Membentuk panitia pemilihan Kepala Desa</li>
            </ul>
          </div>
        </Card>
      </div>
    </div>
  )
}

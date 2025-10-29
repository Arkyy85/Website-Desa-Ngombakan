import { Card, CardContent } from "@/components/ui/card"
import { Users, MapPin, Building2, TrendingUp } from "lucide-react"
import { ServiceSchedule } from "@/components/service-schedule"

export default function ProfilPage() {
  const stats = [
    {
      icon: Users,
      label: "Jumlah Penduduk",
      value: "5,234",
      color: "text-primary",
    },
    {
      icon: Building2,
      label: "Jumlah KK",
      value: "1,456",
      color: "text-secondary",
    },
    {
      icon: MapPin,
      label: "Luas Wilayah",
      value: "12.5 km²",
      color: "text-accent",
    },
    {
      icon: TrendingUp,
      label: "Dusun",
      value: "8",
      color: "text-primary",
    },
  ]

  return (
    <div className="py-12 md:py-16">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">Profil Desa Ngombakan</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Mengenal lebih dekat tentang Desa Ngombakan, sejarah, visi misi, dan data demografis
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <Card key={index}>
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-lg bg-muted flex items-center justify-center ${stat.color}`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">{stat.label}</p>
                      <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Sejarah */}
            <Card>
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold mb-4 text-foreground">Sejarah Desa</h2>
                <div className="prose prose-sm max-w-none">
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    Desa Ngombakan didirikan pada tahun 1945, tepat setelah kemerdekaan Indonesia. Nama "Ngombakan"
                    berasal dari bahasa Jawa yang memiliki makna filosofis tentang kebersamaan dan gotong royong
                    masyarakat.
                  </p>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    Pada awalnya, desa ini merupakan perkampungan kecil dengan sekitar 50 kepala keluarga yang mayoritas
                    bermata pencaharian sebagai petani. Seiring berjalannya waktu, desa ini berkembang pesat dengan
                    berbagai program pembangunan yang dilaksanakan oleh pemerintah desa bersama masyarakat.
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    Kini, Desa Ngombakan telah menjadi salah satu desa percontohan di Kabupaten Sukoharjo dengan berbagai
                    prestasi dan inovasi dalam pelayanan publik serta pemberdayaan masyarakat.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Visi Misi */}
            <Card>
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold mb-6 text-foreground">Visi & Misi</h2>

                <div className="mb-8">
                  <h3 className="text-xl font-bold mb-3 text-primary">Visi</h3>
                  <p className="text-muted-foreground leading-relaxed italic">
                    "Terwujudnya Desa Ngombakan yang Maju, Mandiri, dan Berkeadilan Menuju Masyarakat yang Sejahtera dan
                    Bermartabat"
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-bold mb-3 text-primary">Misi</h3>
                  <ol className="list-decimal list-inside space-y-3 text-muted-foreground">
                    <li className="leading-relaxed">
                      Meningkatkan kualitas pelayanan publik yang profesional dan transparan
                    </li>
                    <li className="leading-relaxed">
                      Mengembangkan potensi ekonomi desa melalui pemberdayaan UMKM dan koperasi
                    </li>
                    <li className="leading-relaxed">Meningkatkan kualitas pendidikan dan kesehatan masyarakat</li>
                    <li className="leading-relaxed">Melestarikan nilai-nilai budaya dan kearifan lokal</li>
                    <li className="leading-relaxed">Membangun infrastruktur desa yang memadai dan berkelanjutan</li>
                  </ol>
                </div>
              </CardContent>
            </Card>

            {/* Geografis */}
            <Card>
              <CardContent className="p-8">
                <h2 className="text-2xl font-bold mb-4 text-foreground">Kondisi Geografis</h2>
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm font-medium text-muted-foreground mb-1">Luas Wilayah</p>
                      <p className="text-foreground">12.5 km²</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground mb-1">Ketinggian</p>
                      <p className="text-foreground">450 mdpl</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground mb-1">Batas Utara</p>
                      <p className="text-foreground">Desa Makmur</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground mb-1">Batas Selatan</p>
                      <p className="text-foreground">Desa Sentosa</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground mb-1">Batas Timur</p>
                      <p className="text-foreground">Desa Jaya</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-muted-foreground mb-1">Batas Barat</p>
                      <p className="text-foreground">Desa Maju</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <ServiceSchedule />

            {/* Demografi */}
            <Card>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-4 text-foreground">Data Demografi</h3>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm text-muted-foreground">Laki-laki</span>
                      <span className="text-sm font-medium text-foreground">2,650</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div className="bg-primary h-2 rounded-full" style={{ width: "51%" }} />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm text-muted-foreground">Perempuan</span>
                      <span className="text-sm font-medium text-foreground">2,584</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div className="bg-secondary h-2 rounded-full" style={{ width: "49%" }} />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Mata Pencaharian */}
            <Card>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-4 text-foreground">Mata Pencaharian</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Petani</span>
                    <span className="text-sm font-medium text-foreground">45%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Pedagang</span>
                    <span className="text-sm font-medium text-foreground">25%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">PNS/TNI/Polri</span>
                    <span className="text-sm font-medium text-foreground">15%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Wiraswasta</span>
                    <span className="text-sm font-medium text-foreground">10%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Lainnya</span>
                    <span className="text-sm font-medium text-foreground">5%</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Pendidikan */}
            <Card>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-4 text-foreground">Tingkat Pendidikan</h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">SD/Sederajat</span>
                    <span className="text-sm font-medium text-foreground">35%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">SMP/Sederajat</span>
                    <span className="text-sm font-medium text-foreground">30%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">SMA/Sederajat</span>
                    <span className="text-sm font-medium text-foreground">25%</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Diploma/Sarjana</span>
                    <span className="text-sm font-medium text-foreground">10%</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}

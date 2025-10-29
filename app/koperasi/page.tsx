import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Store, Users, TrendingUp, Package, Phone, Mail, MapPin } from "lucide-react"

export default function KoperasiPage() {
  const stats = [
    {
      icon: Users,
      label: "Anggota",
      value: "234",
      color: "text-primary",
    },
    {
      icon: Package,
      label: "Produk",
      value: "45+",
      color: "text-secondary",
    },
    {
      icon: TrendingUp,
      label: "Omzet/Bulan",
      value: "Rp 125 Jt",
      color: "text-accent",
    },
  ]

  const products = [
    {
      name: "Beras Premium",
      price: "Rp 12.000/kg",
      image: "/placeholder.svg?height=200&width=200",
    },
    {
      name: "Telur Ayam Kampung",
      price: "Rp 35.000/kg",
      image: "/placeholder.svg?height=200&width=200",
    },
    {
      name: "Sayuran Organik",
      price: "Rp 8.000/ikat",
      image: "/placeholder.svg?height=200&width=200",
    },
    {
      name: "Madu Murni",
      price: "Rp 75.000/botol",
      image: "/placeholder.svg?height=200&width=200",
    },
  ]

  const services = [
    {
      title: "Simpan Pinjam",
      description: "Layanan simpanan dan pinjaman dengan bunga rendah untuk anggota koperasi",
      icon: TrendingUp,
    },
    {
      title: "Toko Kebutuhan Pokok",
      description: "Menyediakan berbagai kebutuhan pokok dengan harga terjangkau",
      icon: Store,
    },
    {
      title: "Pemasaran Produk Lokal",
      description: "Membantu memasarkan produk UMKM dan hasil pertanian warga desa",
      icon: Package,
    },
  ]

  return (
    <div className="py-12 md:py-16">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center mx-auto mb-6">
            <Store className="w-10 h-10 text-primary-foreground" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">Koperasi Merah Putih</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Koperasi desa yang melayani kebutuhan masyarakat dan memberdayakan ekonomi lokal
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16 max-w-4xl mx-auto">
          {stats.map((stat, index) => {
            const Icon = stat.icon
            return (
              <Card key={index}>
                <CardContent className="p-6 text-center">
                  <div
                    className={`w-12 h-12 rounded-lg bg-muted flex items-center justify-center mx-auto mb-4 ${stat.color}`}
                  >
                    <Icon className="w-6 h-6" />
                  </div>
                  <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
                  <p className="text-3xl font-bold text-foreground">{stat.value}</p>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* About */}
        <div className="max-w-4xl mx-auto mb-16">
          <Card>
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold mb-4 text-foreground">Tentang Koperasi</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Koperasi Merah Putih didirikan pada tahun 2015 dengan tujuan meningkatkan kesejahteraan anggota dan
                masyarakat desa. Koperasi ini bergerak di bidang simpan pinjam, penyediaan kebutuhan pokok, dan
                pemasaran produk lokal.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Dengan semangat gotong royong dan kekeluargaan, Koperasi Merah Putih terus berkembang dan memberikan
                manfaat nyata bagi masyarakat Desa Sejahtera. Kami berkomitmen untuk menjadi mitra terpercaya dalam
                meningkatkan ekonomi desa.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Services */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold mb-8 text-center text-foreground">Layanan Kami</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {services.map((service, index) => {
              const Icon = service.icon
              return (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6 text-center">
                    <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                      <Icon className="w-8 h-8 text-primary-foreground" />
                    </div>
                    <h3 className="text-xl font-bold mb-3 text-foreground">{service.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{service.description}</p>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>

        {/* Products */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold mb-8 text-center text-foreground">Produk Unggulan</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {products.map((product, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <div className="aspect-square overflow-hidden bg-muted">
                  <img
                    src={product.image || "/placeholder.svg"}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardContent className="p-4 text-center">
                  <h3 className="font-bold text-foreground mb-1">{product.name}</h3>
                  <p className="text-sm text-primary font-medium">{product.price}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Contact */}
        <div className="max-w-4xl mx-auto">
          <Card className="bg-primary text-primary-foreground">
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold mb-6 text-center">Hubungi Kami</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="w-12 h-12 bg-primary-foreground/10 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Phone className="w-6 h-6" />
                  </div>
                  <p className="font-medium mb-1">Telepon</p>
                  <p className="text-sm opacity-90">(021) 9876-5432</p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-primary-foreground/10 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Mail className="w-6 h-6" />
                  </div>
                  <p className="font-medium mb-1">Email</p>
                  <p className="text-sm opacity-90">koperasi@desasejahtera.id</p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-primary-foreground/10 rounded-full flex items-center justify-center mx-auto mb-3">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <p className="font-medium mb-1">Lokasi</p>
                  <p className="text-sm opacity-90">Jl. Raya Desa No. 45</p>
                </div>
              </div>
              <div className="text-center mt-8">
                <Button variant="secondary" size="lg">
                  Daftar Menjadi Anggota
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

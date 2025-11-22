import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Store, Users, TrendingUp, Package, Phone, Mail, MapPin, ArrowRight, Clock } from "lucide-react"
import Link from "next/link"
import { koperasiAPI } from "@/lib/api/endpoints"

async function fetchKoperasiData() {
  try {
    const [infoResponse, kepengurusanResponse, layananResponse, produkResponse] = await Promise.all([
      koperasiAPI.getInfo(),
      koperasiAPI.getKepengurusan(),
      koperasiAPI.getLayanan(),
      koperasiAPI.getProduk(),
    ])

    return {
      info: infoResponse.status === "success" ? infoResponse.data : null,
      kepengurusan: kepengurusanResponse.status === "success" ? kepengurusanResponse.data : [],
      layanan: layananResponse.status === "success" ? layananResponse.data : [],
      produk: produkResponse.success === true ? produkResponse.data : [],
    }
  } catch (error) {
    console.error("Error fetching koperasi data:", error)
    return { info: null, kepengurusan: [], layanan: [], produk: [] }
  }
}

export default async function KoperasiPage() {
  const { info, kepengurusan, layanan, produk } = await fetchKoperasiData()

  const koperasiInfo = info || {
    deskripsi: "Koperasi desa yang melayani kebutuhan masyarakat dan memberdayakan ekonomi lokal",
    tahun_berdiri: "2015",
    visi: "Menjadi koperasi unggulan yang memberdayakan ekonomi desa",
    misi: "Memberikan pelayanan terbaik kepada anggota dan masyarakat",
    alamat: "Jl. Raya Ngombakan No. 45",
    telepon: "(021) 9876-5432",
    email: "koperasi@desasejahtera.id",
    jam_operasional: "Senin - Jumat, 08.00 - 16.00",
    jumlah_anggota: 234,
    omzet_bulanan: "125000000",
  }

  const activeKepengurusan = kepengurusan.filter((p) => p.status === "aktif").sort((a, b) => a.urutan - b.urutan)
  const activeLayanan = layanan.filter((l) => l.status === "aktif").sort((a, b) => a.urutan - b.urutan)
  const activeProduk = produk.filter((p) => p.is_active === 1).slice(0, 4)

  const stats = [
    {
      icon: Users,
      label: "Anggota",
      value: koperasiInfo.jumlah_anggota.toString(),
      color: "text-primary",
    },
    {
      icon: Package,
      label: "Tahun Berdiri",
      value: koperasiInfo.tahun_berdiri,
      color: "text-secondary",
    },
    {
      icon: TrendingUp,
      label: "Omzet/Bulan",
      value: `Rp ${(Number.parseInt(koperasiInfo.omzet_bulanan) / 1000000).toFixed(0)} Jt`,
      color: "text-accent",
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
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">{koperasiInfo.deskripsi}</p>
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

        {/* About - Visi Misi */}
        <div className="max-w-4xl mx-auto mb-16">
          <Card>
            <CardContent className="p-8">
              <h2 className="text-2xl font-bold mb-4 text-foreground">Tentang Koperasi</h2>
              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold text-lg mb-2 text-foreground">Visi</h3>
                  <p className="text-muted-foreground leading-relaxed">{koperasiInfo.visi}</p>
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-2 text-foreground">Misi</h3>
                  <p className="text-muted-foreground leading-relaxed">{koperasiInfo.misi}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Layanan - horizontal scroll */}
        {activeLayanan.length > 0 && (
          <div className="mb-16">
            <h2 className="text-3xl font-bold mb-8 text-center text-foreground">Layanan Kami</h2>
            <div className="overflow-x-auto pb-4 -mx-4 px-4">
              <div className="flex gap-6 min-w-max">
                {activeLayanan.map((service) => (
                  <Card key={service.id} className="hover:shadow-lg transition-shadow w-80 flex-shrink-0">
                    <CardContent className="p-6 text-center">
                      <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                        <Package className="w-8 h-8 text-primary-foreground" />
                      </div>
                      <h3 className="text-xl font-bold mb-3 text-foreground">{service.judul}</h3>
                      <p className="text-muted-foreground leading-relaxed">{service.deskripsi}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Produk Unggulan */}
        <div className="mb-16">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold text-foreground">Produk Unggulan</h2>
            <Link href="/koperasi/produk">
              <Button variant="outline" className="gap-2 bg-transparent">
                Lihat Semua Produk
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {activeProduk.length > 0 ? (
              activeProduk.map((product) => (
                <Card key={product.id} className="hover:shadow-lg transition-shadow">
                  <div className="aspect-square overflow-hidden bg-muted">
                    <img
                      src={
                        product.gambar
                          ? `https://ftp2.hallosemarang.com/${product.gambar}`
                          : "/placeholder.svg?height=200&width=200"
                      }
                      alt={product.nama_produk}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <CardContent className="p-4 text-center">
                    <h3 className="font-bold text-foreground mb-1">{product.nama_produk}</h3>
                    <p className="text-sm text-primary font-medium">
                      Rp {Number.parseInt(product.harga).toLocaleString("id-ID")}
                      {product.satuan ? `/${product.satuan}` : ""}
                    </p>
                  </CardContent>
                </Card>
              ))
            ) : (
              <p className="col-span-4 text-center text-muted-foreground">Belum ada produk tersedia</p>
            )}
          </div>
        </div>

        {/* Struktur Kepengurusan */}
        {activeKepengurusan.length > 0 && (
          <div className="mb-16">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-3xl font-bold text-foreground">Struktur Kepengurusan</h2>
              <Link href="/koperasi/pengurus-anggota">
                <Button variant="outline" className="gap-2 bg-transparent">
                  Lihat Semua Pengurus & Anggota
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 max-w-6xl mx-auto">
              {activeKepengurusan.slice(0, 5).map((pengurus) => (
                <Card key={pengurus.id} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="w-full aspect-square rounded-lg overflow-hidden mb-4 bg-muted">
                      <img
                        src={pengurus.foto || "/placeholder.svg?height=200&width=200&query=profile"}
                        alt={pengurus.nama}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <h3 className="font-bold text-lg mb-1 text-foreground text-center">{pengurus.nama}</h3>
                    <p className="text-sm text-primary font-medium mb-3 text-center">{pengurus.jabatan}</p>

                    <div className="space-y-2 text-xs text-muted-foreground">
                      <div className="flex items-center gap-2 justify-center">
                        <Phone className="w-3 h-3 flex-shrink-0" />
                        <span className="truncate">{pengurus.telepon}</span>
                      </div>
                      <div className="flex items-center gap-2 justify-center">
                        <Mail className="w-3 h-3 flex-shrink-0" />
                        <a href={`mailto:${pengurus.email}`} className="hover:text-primary transition-colors truncate">
                          {pengurus.email}
                        </a>
                      </div>
                      <div className="flex items-start gap-2 justify-center">
                        <MapPin className="w-3 h-3 flex-shrink-0 mt-0.5" />
                        <span className="text-center line-clamp-2">{pengurus.alamat}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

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
                  <p className="text-sm opacity-90">{koperasiInfo.telepon}</p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-primary-foreground/10 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Mail className="w-6 h-6" />
                  </div>
                  <p className="font-medium mb-1">Email</p>
                  <p className="text-sm opacity-90">{koperasiInfo.email}</p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-primary-foreground/10 rounded-full flex items-center justify-center mx-auto mb-3">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <p className="font-medium mb-1">Lokasi</p>
                  <p className="text-sm opacity-90">{koperasiInfo.alamat}</p>
                </div>
              </div>
              <div className="flex items-center justify-center gap-2 mt-6 text-sm opacity-90">
                <Clock className="w-4 h-4" />
                <span>{koperasiInfo.jam_operasional}</span>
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

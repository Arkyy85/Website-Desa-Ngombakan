import { notFound } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { CheckCircle2, Clock, DollarSign, FileText } from "lucide-react"
import { getLayanan } from "@/lib/api/endpoints"

function createSlug(nama: string): string {
  return nama
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^\w-]+/g, "")
}

export default async function LayananDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params

  console.log("[v0] Fetching layanan with slug:", slug)

  const response = await getLayanan()
  console.log("[v0] Layanan API response:", response)

  if (!response.success || !response.data) {
    console.log("[v0] API failed or no data")
    notFound()
  }

  const layanan = response.data.find((item) => createSlug(item.nama_layanan) === slug && item.is_active === 1)

  console.log("[v0] Found layanan:", layanan)

  if (!layanan) {
    console.log("[v0] Layanan not found for slug:", slug)
    notFound()
  }

  const formatBiaya = (biaya: string) => {
    const amount = Number.parseFloat(biaya)
    if (amount === 0) return "Gratis"
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(amount)
  }

  return (
    <div className="flex flex-col">
      {/* Header */}
      <section className="bg-gradient-to-br from-primary to-secondary text-primary-foreground py-12 md:py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{layanan.nama_layanan}</h1>
          <p className="text-lg text-primary-foreground/90 max-w-2xl">{layanan.deskripsi}</p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 md:py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
            {/* Info Cards */}
            {layanan.waktu_proses && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Clock className="w-5 h-5 text-primary" />
                    Waktu Proses
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-2xl font-bold text-primary mb-2">{layanan.waktu_proses}</p>
                  <p className="text-sm text-muted-foreground">Waktu pemrosesan setelah dokumen lengkap</p>
                </CardContent>
              </Card>
            )}

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <DollarSign className="w-5 h-5 text-secondary" />
                  Biaya
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold text-secondary mb-2">{formatBiaya(layanan.biaya)}</p>
                <p className="text-sm text-muted-foreground">Biaya administrasi layanan</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="w-5 h-5 text-accent" />
                  Informasi
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  {layanan.catatan || "Pastikan semua dokumen lengkap dan sesuai syarat"}
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Requirements Section */}
          {layanan.syarat && layanan.syarat.length > 0 && (
            <div className="mb-12">
              <h2 className="text-3xl font-bold mb-6 text-foreground">Syarat dan Ketentuan</h2>
              <Card>
                <CardContent className="p-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {layanan.syarat.map((req, index) => (
                      <div key={index} className="flex gap-3">
                        <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                        <p className="text-foreground">{req}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Process Section */}
          {layanan.prosedur && layanan.prosedur.length > 0 && (
            <div className="mb-12">
              <h2 className="text-3xl font-bold mb-6 text-foreground">Prosedur Pelayanan</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {layanan.prosedur.map((item, index) => (
                  <Card key={index} className="relative">
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <div className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold flex-shrink-0">
                          {index + 1}
                        </div>
                        <div>
                          <p className="text-sm text-foreground">{item}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {/* CTA Section */}
          <Card className="bg-primary text-primary-foreground">
            <CardContent className="p-8">
              <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                <div>
                  <h3 className="text-2xl font-bold mb-2">Siap Menggunakan Layanan Ini?</h3>
                  <p className="text-primary-foreground/90">
                    Hubungi kantor desa kami untuk informasi lebih lanjut atau kunjungi langsung
                  </p>
                </div>
                <Button variant="secondary" size="lg" asChild>
                  <Link href="/#kontak">Hubungi Kami</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  )
}

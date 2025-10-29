import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { CheckCircle2, FileText, Clock, DollarSign } from "lucide-react"

export default function KTPPage() {
  const requirements = [
    "Fotokopi Kartu Keluarga (KK) yang masih berlaku",
    "Fotokopi Akta Kelahiran atau Surat Keterangan Lahir",
    "Fotokopi KTP lama (jika ada/perpanjangan)",
    "Surat Keterangan Pindah dari desa asal (jika pindah)",
    "Surat Keterangan Domisili dari RT/RW",
    "Pas foto 4x6 cm berwarna sebanyak 6 lembar",
    "Surat permohonan yang ditandatangani pemohon",
    "Untuk perubahan data: Dokumen pendukung (Akta Pernikahan, Akta Cerai, dll)",
  ]

  const process = [
    {
      step: 1,
      title: "Persiapan Dokumen",
      description: "Siapkan semua dokumen yang diperlukan sesuai dengan daftar syarat di atas",
    },
    {
      step: 2,
      title: "Datang ke Kantor Desa",
      description: "Kunjungi kantor desa dengan membawa semua dokumen asli dan fotokopi",
    },
    {
      step: 3,
      title: "Pengisian Formulir",
      description: "Isi formulir permohonan KTP yang disediakan oleh petugas",
    },
    {
      step: 4,
      title: "Foto dan Sidik Jari",
      description: "Lakukan pengambilan foto dan sidik jari di kantor desa",
    },
    {
      step: 5,
      title: "Verifikasi Data",
      description: "Petugas akan memverifikasi data dan dokumen yang Anda bawa",
    },
    {
      step: 6,
      title: "Pengiriman ke Dukcapil",
      description: "Dokumen dikirim ke Dinas Kependudukan dan Pencatatan Sipil (7-14 hari)",
    },
    {
      step: 7,
      title: "Pengambilan KTP",
      description: "Ambil KTP yang sudah jadi di kantor desa sesuai jadwal yang ditentukan",
    },
  ]

  return (
    <div className="flex flex-col">
      {/* Header */}
      <section className="bg-gradient-to-br from-primary to-secondary text-primary-foreground py-12 md:py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Layanan Kartu Tanda Penduduk (KTP)</h1>
          <p className="text-lg text-primary-foreground/90 max-w-2xl">
            Layanan pembuatan dan pengurusan KTP untuk masyarakat Desa Sejahtera
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 md:py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
            {/* Info Cards */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="w-5 h-5 text-primary" />
                  Waktu Proses
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold text-primary mb-2">7-14 Hari Kerja</p>
                <p className="text-sm text-muted-foreground">Waktu pemrosesan di Dukcapil setelah dokumen dikirim</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <DollarSign className="w-5 h-5 text-secondary" />
                  Biaya
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold text-secondary mb-2">Rp 30.000</p>
                <p className="text-sm text-muted-foreground">Biaya administrasi untuk pembuatan KTP baru</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="w-5 h-5 text-accent" />
                  Berlaku 30 Tahun
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">KTP berlaku selama 30 tahun sejak tanggal penerbitan</p>
              </CardContent>
            </Card>
          </div>

          {/* Requirements Section */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold mb-6 text-foreground">Syarat dan Ketentuan</h2>
            <Card>
              <CardContent className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {requirements.map((req, index) => (
                    <div key={index} className="flex gap-3">
                      <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <p className="text-foreground">{req}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Process Section */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold mb-6 text-foreground">Proses Pembuatan</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {process.map((item) => (
                <Card key={item.step} className="relative">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold flex-shrink-0">
                        {item.step}
                      </div>
                      <div>
                        <h3 className="font-bold text-lg mb-2 text-foreground">{item.title}</h3>
                        <p className="text-sm text-muted-foreground">{item.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* CTA Section */}
          <Card className="bg-primary text-primary-foreground">
            <CardContent className="p-8">
              <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                <div>
                  <h3 className="text-2xl font-bold mb-2">Siap Mengurus KTP?</h3>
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

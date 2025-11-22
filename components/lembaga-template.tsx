import { Phone, Mail, Users, MapPin } from "lucide-react"
import { Card } from "@/components/ui/card"
import { SocialMediaIcons } from "@/components/social-media-icons"

interface LembagaData {
  nama_lembaga: string
  deskripsi: string | null
  jumlah_anggota: number
  alamat_sekretariat: string | null
  telepon: string | null
  email: string | null
  program_kegiatan: string | null
}

interface PengurusData {
  nama: string
  jabatan: string
  foto: string | null
  email: string | null
  telepon: string | null
  alamat: string | null
  facebook: string | null
  twitter: string | null
  instagram: string | null
  urutan: number
}

interface LembagaTemplateProps {
  lembagaData: LembagaData
  pengurusList: PengurusData[]
  isLoading?: boolean
}

export function LembagaTemplate({ lembagaData, pengurusList, isLoading = false }: LembagaTemplateProps) {
  const parseProgramKegiatan = (programKegiatan: string | null) => {
    if (!programKegiatan) return null

    try {
      const parsed = JSON.parse(programKegiatan)
      if (Array.isArray(parsed)) {
        return parsed.filter((item) => item && item.trim()).join("\n")
      }
      return programKegiatan
    } catch {
      return programKegiatan
    }
  }

  const programKegiatanText = parseProgramKegiatan(lembagaData.program_kegiatan)

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background py-12">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <div className="h-10 bg-muted animate-pulse rounded w-64 mx-auto mb-4" />
            <div className="h-6 bg-muted animate-pulse rounded w-96 mx-auto" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12 max-w-4xl mx-auto">
            <div className="h-40 bg-muted animate-pulse rounded" />
            <div className="h-40 bg-muted animate-pulse rounded" />
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background py-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-4">{lembagaData.nama_lembaga}</h1>
          {lembagaData.deskripsi && <p className="text-muted-foreground max-w-2xl mx-auto">{lembagaData.deskripsi}</p>}
        </div>

        {/* Statistics & Contact Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12 max-w-4xl mx-auto">
          <Card className="p-6 text-center">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="w-6 h-6 text-primary" />
            </div>
            <div className="text-3xl font-bold text-foreground mb-2">{lembagaData.jumlah_anggota}</div>
            <div className="text-sm text-muted-foreground">Total Anggota</div>
          </Card>

          <Card className="p-6">
            <h3 className="font-semibold text-foreground mb-4 text-center">Informasi Kontak</h3>
            <div className="space-y-3">
              {lembagaData.alamat_sekretariat && (
                <div className="flex items-start gap-2 text-sm text-muted-foreground">
                  <MapPin className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                  <span>{lembagaData.alamat_sekretariat}</span>
                </div>
              )}
              {lembagaData.telepon && (
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Phone className="w-4 h-4 text-primary flex-shrink-0" />
                  <a href={`tel:${lembagaData.telepon}`} className="hover:text-primary transition-colors">
                    {lembagaData.telepon}
                  </a>
                </div>
              )}
              {lembagaData.email && (
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Mail className="w-4 h-4 text-primary flex-shrink-0" />
                  <a href={`mailto:${lembagaData.email}`} className="hover:text-primary transition-colors break-words">
                    {lembagaData.email}
                  </a>
                </div>
              )}
            </div>
          </Card>
        </div>

        {/* Struktur Pengurus */}
        {pengurusList.length > 0 && (
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-foreground mb-6 text-center">Struktur Pengurus</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {pengurusList.map((pengurus, index) => {
                const socials = []
                if (pengurus.facebook) {
                  socials.push({
                    platform: "facebook" as const,
                    username: pengurus.facebook,
                    url: `https://facebook.com/${pengurus.facebook}`,
                  })
                }
                if (pengurus.twitter) {
                  socials.push({
                    platform: "twitter" as const,
                    username: pengurus.twitter,
                    url: `https://twitter.com/${pengurus.twitter}`,
                  })
                }
                if (pengurus.instagram) {
                  socials.push({
                    platform: "instagram" as const,
                    username: pengurus.instagram,
                    url: `https://instagram.com/${pengurus.instagram}`,
                  })
                }

                return (
                  <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow">
                    <div className="p-6">
                      <div className="text-center mb-4">
                        <img
                          src={pengurus.foto || "/placeholder.svg?height=200&width=200"}
                          alt={pengurus.nama}
                          className="w-32 h-32 rounded-full object-cover mx-auto mb-4"
                        />
                        <h3 className="text-lg font-bold text-foreground mb-1">{pengurus.nama}</h3>
                        <p className="text-sm font-medium text-primary mb-3">{pengurus.jabatan}</p>
                      </div>

                      <div className="space-y-3 mb-4">
                        {pengurus.telepon && (
                          <div className="flex items-start gap-2 text-sm text-muted-foreground">
                            <Phone className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                            <a href={`tel:${pengurus.telepon}`} className="hover:text-primary transition-colors">
                              {pengurus.telepon}
                            </a>
                          </div>
                        )}
                        {pengurus.email && (
                          <div className="flex items-start gap-2 text-sm text-muted-foreground">
                            <Mail className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                            <a
                              href={`mailto:${pengurus.email}`}
                              className="hover:text-primary transition-colors break-words"
                            >
                              {pengurus.email}
                            </a>
                          </div>
                        )}
                        {pengurus.alamat && (
                          <div className="flex items-start gap-2 text-sm text-muted-foreground">
                            <MapPin className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                            <span className="text-center">{pengurus.alamat}</span>
                          </div>
                        )}
                      </div>

                      {socials.length > 0 && (
                        <div className="border-t border-border pt-4">
                          <SocialMediaIcons socials={socials} />
                        </div>
                      )}
                    </div>
                  </Card>
                )
              })}
            </div>
          </div>
        )}

        {/* Program & Kegiatan */}
        {programKegiatanText && (
          <Card className="p-8">
            <h2 className="text-2xl font-bold text-foreground mb-4">Program & Kegiatan</h2>
            <div className="prose prose-sm max-w-none text-muted-foreground">
              <p className="whitespace-pre-line">{programKegiatanText}</p>
            </div>
          </Card>
        )}
      </div>
    </div>
  )
}

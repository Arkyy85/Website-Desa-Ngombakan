import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Phone, Mail, MapPin, Users } from "lucide-react"
import Link from "next/link"
import { koperasiAPI } from "@/lib/api/endpoints"

async function fetchKepengurusan() {
  try {
    const response = await koperasiAPI.getKepengurusan()
    if (response.status === "success" && response.data) {
      return response.data.filter((k) => k.status === "aktif").sort((a, b) => a.urutan - b.urutan)
    }
    return []
  } catch (error) {
    console.error("[v0] Error fetching koperasi kepengurusan:", error)
    return []
  }
}

export default async function PengurusAnggotaPage() {
  const allKepengurusan = await fetchKepengurusan()

  const kepengurusan = allKepengurusan.filter(
    (k) => k.jabatan.toLowerCase() !== "anggota" && k.jabatan.toLowerCase() !== "pengurus",
  )
  const keanggotaan = allKepengurusan.filter(
    (k) => k.jabatan.toLowerCase() === "anggota" || k.jabatan.toLowerCase() === "pengurus",
  )

  return (
    <div className="py-12 md:py-16">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">Pengurus & Anggota</h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Struktur kepengurusan dan keanggotaan Koperasi Merah Putih
              </p>
            </div>
            <Link href="/koperasi">
              <Button variant="outline">Kembali</Button>
            </Link>
          </div>
        </div>

        {/* Kepengurusan Section */}
        {kepengurusan.length > 0 && (
          <div className="mb-16">
            <h2 className="text-3xl font-bold mb-8 text-foreground">Struktur Kepengurusan</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {kepengurusan.map((pengurus) => (
                <Card key={pengurus.id} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="w-full aspect-square rounded-lg overflow-hidden mb-4 bg-muted">
                      <img
                        src={
                          pengurus.foto
                            ? `https://ftp2.hallosemarang.com/${pengurus.foto}`
                            : "/placeholder.svg?height=200&width=200"
                        }
                        alt={pengurus.nama}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <h3 className="font-bold text-lg mb-1 text-foreground text-center">{pengurus.nama}</h3>
                    <p className="text-sm text-primary font-medium mb-3 text-center">{pengurus.jabatan}</p>

                    <div className="space-y-2 text-xs text-muted-foreground">
                      {pengurus.telepon && (
                        <div className="flex items-center gap-2 justify-center">
                          <Phone className="w-3 h-3 flex-shrink-0" />
                          <span>{pengurus.telepon}</span>
                        </div>
                      )}
                      {pengurus.email && (
                        <div className="flex items-center gap-2 justify-center">
                          <Mail className="w-3 h-3 flex-shrink-0" />
                          <a
                            href={`mailto:${pengurus.email}`}
                            className="hover:text-primary transition-colors break-words text-center"
                          >
                            {pengurus.email}
                          </a>
                        </div>
                      )}
                      {pengurus.alamat && (
                        <div className="flex items-start gap-2 justify-center">
                          <MapPin className="w-3 h-3 flex-shrink-0 mt-0.5" />
                          <span className="text-center break-words">{pengurus.alamat}</span>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Keanggotaan Section */}
        {keanggotaan.length > 0 && (
          <div className="mb-16">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                <Users className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h2 className="text-3xl font-bold text-foreground">Keanggotaan</h2>
                <p className="text-sm text-muted-foreground">Total {keanggotaan.length} anggota aktif</p>
              </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
              {keanggotaan.map((anggota) => (
                <Card key={anggota.id} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-4">
                    <div className="w-full aspect-square rounded-lg overflow-hidden mb-3 bg-muted">
                      <img
                        src={
                          anggota.foto
                            ? `https://ftp2.hallosemarang.com/${anggota.foto}`
                            : "/placeholder.svg?height=200&width=200"
                        }
                        alt={anggota.nama}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <h3 className="font-bold text-sm mb-2 text-foreground text-center">{anggota.nama}</h3>

                    <div className="space-y-1.5 text-xs text-muted-foreground">
                      {anggota.telepon && (
                        <div className="flex items-center gap-1.5 justify-center">
                          <Phone className="w-3 h-3 flex-shrink-0" />
                          <span className="truncate">{anggota.telepon}</span>
                        </div>
                      )}
                      {anggota.email && (
                        <div className="flex items-center gap-1.5 justify-center">
                          <Mail className="w-3 h-3 flex-shrink-0" />
                          <span className="truncate">{anggota.email}</span>
                        </div>
                      )}
                      {anggota.alamat && (
                        <div className="flex items-start gap-1.5 justify-center">
                          <MapPin className="w-3 h-3 flex-shrink-0 mt-0.5" />
                          <span className="text-center line-clamp-2 break-words">{anggota.alamat}</span>
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Empty State */}
        {kepengurusan.length === 0 && keanggotaan.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">Belum ada data kepengurusan tersedia</p>
          </div>
        )}
      </div>
    </div>
  )
}

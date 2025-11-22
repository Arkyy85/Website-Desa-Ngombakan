import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ExternalLink, FileText, Calendar, Folder } from "lucide-react"

interface BuktiDummy {
  id: number
  judul_bukti: string
  link_gdrive: string
  tahun: number
  urutan: number
}

interface JenisBuktiDummy {
  id: number
  nama_jenis: string
  urutan: number
  bukti: BuktiDummy[]
}

interface IndikatorDummy {
  id: number
  judul_indikator: string
  urutan: number
  jenis_bukti: JenisBuktiDummy[]
}

const dummyData: IndikatorDummy[] = [
  {
    id: 1,
    judul_indikator: "Peraturan Desa Berbasis Kearifan Lokal",
    urutan: 1,
    jenis_bukti: [
      {
        id: 1,
        nama_jenis: "Perdes atau peraturan kepala desa yang mengatur nilai-nilai kearifan lokal anti korupsi",
        urutan: 1,
        bukti: [
          {
            id: 1,
            judul_bukti: "Perdes tentang Tata Tertib Musyawarah Desa",
            link_gdrive: "https://drive.google.com/file/d/example27",
            tahun: 2024,
            urutan: 1,
          },
          {
            id: 2,
            judul_bukti: "SK Kepala Desa tentang Gotong Royong",
            link_gdrive: "https://drive.google.com/file/d/example28",
            tahun: 2024,
            urutan: 2,
          },
          {
            id: 3,
            judul_bukti: "Dokumentasi Penerapan Kearifan Lokal",
            link_gdrive: "https://drive.google.com/file/d/example29",
            tahun: 2023,
            urutan: 1,
          },
        ],
      },
    ],
  },
  {
    id: 2,
    judul_indikator: "Budaya Gotong Royong dalam Pembangunan Desa",
    urutan: 2,
    jenis_bukti: [
      {
        id: 2,
        nama_jenis: "Dokumentasi kegiatan gotong royong dan swadaya masyarakat",
        urutan: 1,
        bukti: [
          {
            id: 4,
            judul_bukti: "Laporan Kegiatan Gotong Royong",
            link_gdrive: "https://drive.google.com/file/d/example30",
            tahun: 2024,
            urutan: 1,
          },
          {
            id: 5,
            judul_bukti: "Foto Dokumentasi Gotong Royong",
            link_gdrive: "https://drive.google.com/file/d/example31",
            tahun: 2024,
            urutan: 2,
          },
        ],
      },
      {
        id: 3,
        nama_jenis: "Laporan kontribusi swadaya masyarakat",
        urutan: 2,
        bukti: [
          {
            id: 6,
            judul_bukti: "Daftar Kontribusi Swadaya Masyarakat 2024",
            link_gdrive: "https://drive.google.com/file/d/example32",
            tahun: 2024,
            urutan: 1,
          },
        ],
      },
    ],
  },
]

export default async function KearifanLokalPage() {
  const data = dummyData

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-5xl mx-auto">
        <div className="mb-8">
          <Badge className="mb-2">Desa Anti Korupsi</Badge>
          <h1 className="text-4xl font-bold mb-4">Kearifan Lokal</h1>
          <p className="text-muted-foreground text-lg">
            Dokumen dan bukti pendukung pemanfaatan nilai-nilai kearifan lokal dalam pencegahan korupsi dan penguatan
            integritas di desa.
          </p>
        </div>

        <div className="space-y-6">
          {data.length > 0 ? (
            data.map((indikator) => (
              <Card key={indikator.id}>
                <CardHeader>
                  <CardTitle className="flex items-start gap-3">
                    <FileText className="w-6 h-6 text-primary mt-1 flex-shrink-0" />
                    <span>{indikator.judul_indikator}</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {indikator.jenis_bukti
                      .sort((a, b) => a.urutan - b.urutan)
                      .map((jenis) => (
                        <div key={jenis.id}>
                          <div className="flex items-start gap-3 p-4 bg-accent border-l-4 border-primary rounded-lg mb-4">
                            <Folder className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                            <div>
                              <h3 className="font-semibold text-sm mb-1">Jenis Bukti/Dokumen:</h3>
                              <p className="text-sm text-muted-foreground">{jenis.nama_jenis}</p>
                            </div>
                          </div>

                          {jenis.bukti.length > 0 ? (
                            <div className="space-y-4 ml-4">
                              {Object.entries(
                                jenis.bukti
                                  .sort((a, b) => b.tahun - a.tahun)
                                  .reduce(
                                    (acc, bukti) => {
                                      if (!acc[bukti.tahun]) acc[bukti.tahun] = []
                                      acc[bukti.tahun].push(bukti)
                                      return acc
                                    },
                                    {} as Record<number, BuktiDummy[]>,
                                  ),
                              ).map(([tahun, buktiList]) => (
                                <div key={tahun}>
                                  <div className="flex items-center gap-2 mb-2">
                                    <Calendar className="w-4 h-4 text-muted-foreground" />
                                    <h4 className="font-semibold text-sm text-muted-foreground">Tahun {tahun}</h4>
                                  </div>
                                  <div className="grid gap-2 ml-6">
                                    {buktiList
                                      .sort((a, b) => a.urutan - b.urutan)
                                      .map((bukti) => (
                                        <a
                                          key={bukti.id}
                                          href={bukti.link_gdrive}
                                          target="_blank"
                                          rel="noopener noreferrer"
                                          className="flex items-center gap-2 p-3 rounded-lg border border-border hover:border-primary hover:bg-accent transition-colors group"
                                        >
                                          <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                                          <span className="text-sm group-hover:text-primary transition-colors">
                                            {bukti.judul_bukti}
                                          </span>
                                        </a>
                                      ))}
                                  </div>
                                </div>
                              ))}
                            </div>
                          ) : (
                            <p className="text-sm text-muted-foreground ml-4">
                              Belum ada dokumen bukti tersedia untuk jenis ini.
                            </p>
                          )}
                        </div>
                      ))}
                  </div>
                </CardContent>
              </Card>
            ))
          ) : (
            <Card>
              <CardContent className="py-12">
                <p className="text-center text-muted-foreground">Belum ada data indikator tersedia.</p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}

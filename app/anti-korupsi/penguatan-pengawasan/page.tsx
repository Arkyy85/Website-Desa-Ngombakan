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
    judul_indikator: "Transparansi Anggaran Pendapatan dan Belanja Desa (APBDes)",
    urutan: 1,
    jenis_bukti: [
      {
        id: 1,
        nama_jenis: "APBDes dan laporan realisasi anggaran yang dipublikasikan",
        urutan: 1,
        bukti: [
          {
            id: 1,
            judul_bukti: "APBDes 2024",
            link_gdrive: "https://drive.google.com/file/d/example10",
            tahun: 2024,
            urutan: 1,
          },
          {
            id: 2,
            judul_bukti: "Laporan Realisasi Semester 1 2024",
            link_gdrive: "https://drive.google.com/file/d/example11",
            tahun: 2024,
            urutan: 2,
          },
          {
            id: 3,
            judul_bukti: "APBDes 2023",
            link_gdrive: "https://drive.google.com/file/d/example12",
            tahun: 2023,
            urutan: 1,
          },
          {
            id: 4,
            judul_bukti: "Laporan Realisasi Semester 2 2023",
            link_gdrive: "https://drive.google.com/file/d/example13",
            tahun: 2023,
            urutan: 2,
          },
        ],
      },
      {
        id: 2,
        nama_jenis: "Dokumentasi publikasi APBDes di media desa",
        urutan: 2,
        bukti: [
          {
            id: 5,
            judul_bukti: "Foto Papan Informasi APBDes 2024",
            link_gdrive: "https://drive.google.com/file/d/example14",
            tahun: 2024,
            urutan: 1,
          },
          {
            id: 6,
            judul_bukti: "Screenshot Website Desa APBDes",
            link_gdrive: "https://drive.google.com/file/d/example15",
            tahun: 2024,
            urutan: 2,
          },
        ],
      },
    ],
  },
  {
    id: 2,
    judul_indikator: "Laporan Pertanggungjawaban Kepala Desa",
    urutan: 2,
    jenis_bukti: [
      {
        id: 3,
        nama_jenis: "LPJ Kepala Desa yang disampaikan ke BPD dan dipublikasikan",
        urutan: 1,
        bukti: [
          {
            id: 7,
            judul_bukti: "LPJ Kepala Desa 2024",
            link_gdrive: "https://drive.google.com/file/d/example16",
            tahun: 2024,
            urutan: 1,
          },
          {
            id: 8,
            judul_bukti: "Berita Acara Penyampaian LPJ ke BPD",
            link_gdrive: "https://drive.google.com/file/d/example17",
            tahun: 2024,
            urutan: 2,
          },
          {
            id: 9,
            judul_bukti: "LPJ Kepala Desa 2023",
            link_gdrive: "https://drive.google.com/file/d/example18",
            tahun: 2023,
            urutan: 1,
          },
        ],
      },
    ],
  },
]

export default async function PenguatanPengawasanPage() {
  const data = dummyData

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-5xl mx-auto">
        <div className="mb-8">
          <Badge className="mb-2">Desa Anti Korupsi</Badge>
          <h1 className="text-4xl font-bold mb-4">Penguatan Pengawasan</h1>
          <p className="text-muted-foreground text-lg">
            Dokumen dan bukti pendukung program penguatan pengawasan internal dan eksternal dalam pencegahan korupsi di
            desa.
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

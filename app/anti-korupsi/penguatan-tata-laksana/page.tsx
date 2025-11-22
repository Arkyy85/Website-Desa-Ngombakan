import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ExternalLink, FileText, Calendar, FolderOpen } from "lucide-react"

interface BuktiDummy {
  id: number
  judul_bukti: string
  link_gdrive: string
  tahun: number
  urutan: number
}

interface JenisBuktiDummy {
  id: number
  jenis_bukti: string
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
    judul_indikator: "Adanya Layanan Pengaduan Bagi Masyarakat",
    urutan: 1,
    jenis_bukti: [
      {
        id: 1,
        jenis_bukti: "Prosedur baku penerimaan, penanganan dan tindak lanjut pengaduan",
        urutan: 1,
        bukti: [
          {
            id: 1,
            judul_bukti: "Prosedur Pengaduan Masyarakat",
            link_gdrive: "https://drive.google.com/file/d/example1",
            tahun: 2024,
            urutan: 1,
          },
          {
            id: 2,
            judul_bukti: "Formulir Pengaduan",
            link_gdrive: "https://drive.google.com/file/d/example2",
            tahun: 2024,
            urutan: 2,
          },
          {
            id: 3,
            judul_bukti: "SOP Penanganan Pengaduan",
            link_gdrive: "https://drive.google.com/file/d/example3",
            tahun: 2023,
            urutan: 1,
          },
        ],
      },
      {
        id: 2,
        jenis_bukti: "Dokumentasi dan laporan rekapitulasi pengaduan",
        urutan: 2,
        bukti: [
          {
            id: 4,
            judul_bukti: "Laporan Rekapitulasi Pengaduan 2024",
            link_gdrive: "https://drive.google.com/file/d/example4",
            tahun: 2024,
            urutan: 1,
          },
          {
            id: 5,
            judul_bukti: "Foto Kotak Pengaduan",
            link_gdrive: "https://drive.google.com/file/d/example5",
            tahun: 2024,
            urutan: 2,
          },
          {
            id: 6,
            judul_bukti: "Laporan Rekapitulasi Pengaduan 2023",
            link_gdrive: "https://drive.google.com/file/d/example6",
            tahun: 2023,
            urutan: 1,
          },
        ],
      },
    ],
  },
  {
    id: 2,
    judul_indikator: "Tersedianya Sarana Prasarana Informasi Publik",
    urutan: 2,
    jenis_bukti: [
      {
        id: 3,
        jenis_bukti: "Papan informasi dan media informasi fisik",
        urutan: 1,
        bukti: [
          {
            id: 7,
            judul_bukti: "Foto Papan Informasi Kantor Desa",
            link_gdrive: "https://drive.google.com/file/d/example7",
            tahun: 2024,
            urutan: 1,
          },
          {
            id: 8,
            judul_bukti: "Foto Papan Informasi Balai Desa",
            link_gdrive: "https://drive.google.com/file/d/example8",
            tahun: 2024,
            urutan: 2,
          },
        ],
      },
      {
        id: 4,
        jenis_bukti: "Website dan media sosial resmi desa",
        urutan: 2,
        bukti: [
          {
            id: 9,
            judul_bukti: "Dokumentasi Website Desa",
            link_gdrive: "https://drive.google.com/file/d/example9",
            tahun: 2024,
            urutan: 1,
          },
          {
            id: 10,
            judul_bukti: "Screenshot Media Sosial Resmi",
            link_gdrive: "https://drive.google.com/file/d/example10",
            tahun: 2024,
            urutan: 2,
          },
          {
            id: 11,
            judul_bukti: "Laporan Aktivitas Medsos 2023",
            link_gdrive: "https://drive.google.com/file/d/example11",
            tahun: 2023,
            urutan: 1,
          },
        ],
      },
    ],
  },
  {
    id: 3,
    judul_indikator: "Penerapan Standar Pelayanan Minimal (SPM)",
    urutan: 3,
    jenis_bukti: [
      {
        id: 5,
        jenis_bukti: "SK penetapan SPM dan SOP pelayanan administrasi desa",
        urutan: 1,
        bukti: [
          {
            id: 12,
            judul_bukti: "SK Penetapan SPM Desa",
            link_gdrive: "https://drive.google.com/file/d/example12",
            tahun: 2024,
            urutan: 1,
          },
          {
            id: 13,
            judul_bukti: "SOP Pelayanan KTP",
            link_gdrive: "https://drive.google.com/file/d/example13",
            tahun: 2024,
            urutan: 2,
          },
          {
            id: 14,
            judul_bukti: "SOP Pelayanan Kartu Keluarga",
            link_gdrive: "https://drive.google.com/file/d/example14",
            tahun: 2024,
            urutan: 3,
          },
        ],
      },
    ],
  },
]

export default async function PenguatanTataLaksanaPage() {
  const data = dummyData

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Badge className="mb-2">Desa Anti Korupsi</Badge>
          <h1 className="text-4xl font-bold mb-4">Penguatan Tata Laksana</h1>
          <p className="text-muted-foreground text-lg">
            Dokumen dan bukti pendukung program penguatan tata laksana pemerintahan desa yang baik, bersih, dan bebas
            dari korupsi.
          </p>
        </div>

        {/* Content */}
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
                <CardContent className="ml-9 space-y-6">
                  {indikator.jenis_bukti.length > 0 ? (
                    indikator.jenis_bukti.map((jenisBukti) => (
                      <div key={jenisBukti.id} className="space-y-3">
                        {/* Highlighted Jenis Bukti */}
                        <div className="flex items-start gap-2 bg-accent/50 p-3 rounded-lg border-l-4 border-primary">
                          <FolderOpen className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                          <p className="font-semibold text-sm leading-relaxed">{jenisBukti.jenis_bukti}</p>
                        </div>

                        {/* Links grouped by year */}
                        {jenisBukti.bukti.length > 0 ? (
                          <div className="space-y-4 ml-7">
                            {Object.entries(
                              jenisBukti.bukti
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
                                        <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors flex-shrink-0" />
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
                          <p className="text-sm text-muted-foreground ml-7">
                            Belum ada dokumen bukti tersedia untuk jenis ini.
                          </p>
                        )}
                      </div>
                    ))
                  ) : (
                    <p className="text-sm text-muted-foreground">Belum ada jenis bukti tersedia.</p>
                  )}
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

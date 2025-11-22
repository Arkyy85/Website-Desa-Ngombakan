"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { FileText, Download, Eye, ArrowLeft } from "lucide-react"
import Link from "next/link"
import { useState } from "react"

export default function PeraturanPage() {
  const [searchTerm, setSearchTerm] = useState("")

  const allRegulations = [
    {
      id: 1,
      title: "Peraturan Desa No. 1 Tahun 2024",
      description: "Tentang Anggaran Pendapatan dan Belanja Desa",
      date: "15 Januari 2024",
      size: "2.5 MB",
      category: "Keuangan",
    },
    {
      id: 2,
      title: "Peraturan Desa No. 12 Tahun 2023",
      description: "Tentang Tata Tertib Pengelolaan Keuangan Desa",
      date: "20 Desember 2023",
      size: "1.8 MB",
      category: "Keuangan",
    },
    {
      id: 3,
      title: "Keputusan Kepala Desa No. 5 Tahun 2023",
      description: "Tentang Penetapan Pengurus BUMDes",
      date: "10 November 2023",
      size: "1.2 MB",
      category: "Organisasi",
    },
    {
      id: 4,
      title: "Peraturan Desa No. 8 Tahun 2023",
      description: "Tentang Tata Tertib Rapat Desa",
      date: "5 Oktober 2023",
      size: "0.9 MB",
      category: "Administrasi",
    },
    {
      id: 5,
      title: "Keputusan Kepala Desa No. 3 Tahun 2023",
      description: "Tentang Pembentukan Tim Penggerak PKK",
      date: "15 September 2023",
      size: "0.7 MB",
      category: "Sosial",
    },
    {
      id: 6,
      title: "Peraturan Desa No. 6 Tahun 2023",
      description: "Tentang Pengelolaan Aset Desa",
      date: "1 Agustus 2023",
      size: "2.1 MB",
      category: "Aset",
    },
  ]

  const filteredRegulations = allRegulations.filter(
    (reg) =>
      reg.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      reg.description.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  return (
    <div className="py-12 md:py-16">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <Link href="/cadar-hukum">
            <Button variant="ghost" className="gap-2 mb-4">
              <ArrowLeft className="w-4 h-4" />
              Kembali
            </Button>
          </Link>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">Semua Peraturan Desa</h1>
          <p className="text-lg text-muted-foreground">
            Daftar lengkap peraturan, keputusan, dan dokumen hukum Desa Sejahtera
          </p>
        </div>

        {/* Search */}
        <div className="mb-8">
          <input
            type="text"
            placeholder="Cari peraturan..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-4 py-2 border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        {/* Regulations List */}
        <div className="space-y-4">
          {filteredRegulations.length > 0 ? (
            filteredRegulations.map((reg) => (
              <Card key={reg.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <FileText className="w-6 h-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-start justify-between gap-4 mb-2">
                        <div>
                          <h3 className="font-bold text-foreground text-lg">{reg.title}</h3>
                          <p className="text-muted-foreground">{reg.description}</p>
                        </div>
                        <span className="px-3 py-1 bg-primary/10 text-primary text-xs font-semibold rounded-full whitespace-nowrap">
                          {reg.category}
                        </span>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                        <span>{reg.date}</span>
                        <span>•</span>
                        <span>{reg.size}</span>
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline" className="gap-2 bg-transparent">
                          <Eye className="w-4 h-4" />
                          View
                        </Button>
                        <Button size="sm" className="gap-2">
                          <Download className="w-4 h-4" />
                          Download
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          ) : (
            <Card>
              <CardContent className="p-12 text-center">
                <FileText className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-foreground mb-2">Tidak ada hasil</h3>
                <p className="text-muted-foreground">Coba gunakan kata kunci yang berbeda</p>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Stats */}
        <div className="mt-12 p-6 bg-muted rounded-lg text-center">
          <p className="text-muted-foreground">
            Total <span className="font-bold text-foreground">{allRegulations.length}</span> dokumen hukum desa
          </p>
        </div>
      </div>
    </div>
  )
}

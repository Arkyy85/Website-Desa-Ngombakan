"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { MessageSquare, CheckCircle2, AlertCircle } from "lucide-react"
import { LoadingSpinner } from "@/components/loading-spinner"
import { getAduan, createAduan } from "@/lib/api/endpoints"
import type { Aduan } from "@/lib/api/types"

export default function AduanPage() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [recentReports, setRecentReports] = useState<Aduan[]>([])
  const [isLoadingReports, setIsLoadingReports] = useState(true)
  const [formData, setFormData] = useState({
    nama: "",
    email: "",
    telepon: "",
    kategori: "",
    judul: "",
    deskripsi: "",
    lokasi: "",
  })

  useEffect(() => {
    const fetchReports = async () => {
      try {
        const response = await getAduan()
        if (response.success) {
          // Get latest 3 reports
          setRecentReports(response.data.slice(0, 3))
        }
      } catch (error) {
        console.error("Error fetching aduan:", error)
      } finally {
        setIsLoadingReports(false)
      }
    }

    fetchReports()
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const payload = {
        nama_pelapor: formData.nama,
        email: formData.email,
        telepon: formData.telepon,
        kategori: formData.kategori,
        judul: formData.judul,
        deskripsi: formData.deskripsi,
        lokasi: formData.lokasi,
      }

      const response = await createAduan(payload)

      if (response.success) {
        setIsSuccess(true)

        // Reset form
        setFormData({
          nama: "",
          email: "",
          telepon: "",
          kategori: "",
          judul: "",
          deskripsi: "",
          lokasi: "",
        })

        // Refresh recent reports
        const updatedReports = await getAduan()
        if (updatedReports.success) {
          setRecentReports(updatedReports.data.slice(0, 3))
        }

        // Reset success message after 5 seconds
        setTimeout(() => setIsSuccess(false), 5000)
      }
    } catch (error) {
      console.error("Error submitting aduan:", error)
      alert("Gagal mengirim aduan. Silakan coba lagi.")
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const statusColors: Record<string, string> = {
    pending: "bg-secondary text-secondary-foreground",
    diproses: "bg-blue-500 text-white",
    selesai: "bg-primary text-primary-foreground",
    ditolak: "bg-destructive text-destructive-foreground",
  }

  const formatStatus = (status: string) => {
    const statusMap: Record<string, string> = {
      pending: "Menunggu",
      diproses: "Diproses",
      selesai: "Selesai",
      ditolak: "Ditolak",
    }
    return statusMap[status] || status
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric",
    })
  }

  return (
    <div className="py-12 md:py-16">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
            <MessageSquare className="w-8 h-8 text-primary-foreground" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">Aduan Masyarakat</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Sampaikan aspirasi, keluhan, atau laporan Anda. Kami akan menindaklanjuti setiap aduan yang masuk.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Form Aduan</CardTitle>
              </CardHeader>
              <CardContent>
                {isSuccess && (
                  <div className="mb-6 p-4 bg-primary/10 border border-primary rounded-lg flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-medium text-foreground">Aduan Berhasil Dikirim!</p>
                      <p className="text-sm text-muted-foreground mt-1">
                        Terima kasih atas laporan Anda. Kami akan segera menindaklanjuti aduan ini.
                      </p>
                    </div>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Nama */}
                  <div className="space-y-2">
                    <Label htmlFor="nama">
                      Nama Lengkap <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="nama"
                      placeholder="Masukkan nama lengkap Anda"
                      value={formData.nama}
                      onChange={(e) => handleChange("nama", e.target.value)}
                      required
                    />
                  </div>

                  {/* Email & Telepon */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="email">
                        Email <span className="text-destructive">*</span>
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="email@example.com"
                        value={formData.email}
                        onChange={(e) => handleChange("email", e.target.value)}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="telepon">
                        No. Telepon <span className="text-destructive">*</span>
                      </Label>
                      <Input
                        id="telepon"
                        type="tel"
                        placeholder="08xxxxxxxxxx"
                        value={formData.telepon}
                        onChange={(e) => handleChange("telepon", e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  {/* Kategori */}
                  <div className="space-y-2">
                    <Label htmlFor="kategori">
                      Kategori Aduan <span className="text-destructive">*</span>
                    </Label>
                    <Select
                      value={formData.kategori}
                      onValueChange={(value) => handleChange("kategori", value)}
                      required
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Pilih kategori aduan" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Infrastruktur">Infrastruktur</SelectItem>
                        <SelectItem value="Fasilitas Umum">Fasilitas Umum</SelectItem>
                        <SelectItem value="Kebersihan">Kebersihan</SelectItem>
                        <SelectItem value="Keamanan">Keamanan</SelectItem>
                        <SelectItem value="Pelayanan Publik">Pelayanan Publik</SelectItem>
                        <SelectItem value="Kesehatan">Kesehatan</SelectItem>
                        <SelectItem value="Pendidikan">Pendidikan</SelectItem>
                        <SelectItem value="Lainnya">Lainnya</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Judul */}
                  <div className="space-y-2">
                    <Label htmlFor="judul">
                      Judul Aduan <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="judul"
                      placeholder="Ringkasan singkat aduan Anda"
                      value={formData.judul}
                      onChange={(e) => handleChange("judul", e.target.value)}
                      required
                    />
                  </div>

                  {/* Deskripsi */}
                  <div className="space-y-2">
                    <Label htmlFor="deskripsi">
                      Deskripsi Aduan <span className="text-destructive">*</span>
                    </Label>
                    <Textarea
                      id="deskripsi"
                      placeholder="Jelaskan aduan Anda secara detail..."
                      rows={6}
                      value={formData.deskripsi}
                      onChange={(e) => handleChange("deskripsi", e.target.value)}
                      required
                    />
                    <p className="text-sm text-muted-foreground">Minimal 20 karakter</p>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="lokasi">
                      Lokasi <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="lokasi"
                      placeholder="Contoh: RT 04 RW 02, Desa Ngombakan"
                      value={formData.lokasi}
                      onChange={(e) => handleChange("lokasi", e.target.value)}
                      required
                    />
                  </div>

                  {/* Submit Button */}
                  <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
                    {isSubmitting ? (
                      <span className="flex items-center gap-2">
                        <LoadingSpinner size="sm" />
                        Mengirim...
                      </span>
                    ) : (
                      "Kirim Aduan"
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Info */}
            <Card>
              <CardContent className="p-6">
                <div className="flex items-start gap-3 mb-4">
                  <AlertCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-bold text-foreground mb-2">Informasi Penting</h3>
                    <ul className="text-sm text-muted-foreground space-y-2 leading-relaxed">
                      <li>• Pastikan data yang Anda masukkan benar dan lengkap</li>
                      <li>• Aduan akan ditindaklanjuti maksimal 3x24 jam</li>
                      <li>• Anda akan menerima notifikasi melalui email</li>
                      <li>• Gunakan bahasa yang sopan dan santun</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Aduan Terbaru</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {isLoadingReports ? (
                  <div className="flex justify-center py-8">
                    <LoadingSpinner />
                  </div>
                ) : recentReports.length > 0 ? (
                  recentReports.map((report) => (
                    <div key={report.id} className="pb-4 border-b border-border last:border-0 last:pb-0">
                      <h4 className="font-medium text-foreground mb-2 line-clamp-1">{report.judul}</h4>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs text-muted-foreground">{report.kategori}</span>
                        <span className={`text-xs px-2 py-1 rounded ${statusColors[report.status]}`}>
                          {formatStatus(report.status)}
                        </span>
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">{formatDate(report.created_at)}</p>
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-muted-foreground text-center py-4">Belum ada aduan</p>
                )}
              </CardContent>
            </Card>

            {/* Contact */}
            <Card>
              <CardContent className="p-6">
                <h3 className="font-bold text-foreground mb-3">Kontak Darurat</h3>
                <div className="space-y-2 text-sm">
                  <div>
                    <p className="text-muted-foreground">Kantor Desa</p>
                    <p className="font-medium text-foreground">(021) 1234-5678</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">WhatsApp</p>
                    <p className="font-medium text-foreground">0812-3456-7890</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground">Email</p>
                    <p className="font-medium text-foreground">aduan@desangombakan.id</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}

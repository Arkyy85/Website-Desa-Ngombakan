"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { CheckCircle2, XCircle, Loader2, Upload, Database, ImageIcon, Trash2, Edit, List } from "lucide-react"
import { createBrowserClient } from "@/lib/supabase/client"
import { Textarea } from "@/components/ui/textarea"

export default function TestConnectionPage() {
  const [supabaseStatus, setSupabaseStatus] = useState<"idle" | "loading" | "success" | "error">("idle")
  const [cloudinaryStatus, setCloudinaryStatus] = useState<"idle" | "loading" | "success" | "error">("idle")
  const [uploadStatus, setUploadStatus] = useState<"idle" | "loading" | "success" | "error">("idle")
  const [insertStatus, setInsertStatus] = useState<"idle" | "loading" | "success" | "error">("idle")
  const [readStatus, setReadStatus] = useState<"idle" | "loading" | "success" | "error">("idle")
  const [updateStatus, setUpdateStatus] = useState<"idle" | "loading" | "success" | "error">("idle")
  const [deleteStatus, setDeleteStatus] = useState<"idle" | "loading" | "success" | "error">("idle")

  const [supabaseMessage, setSupabaseMessage] = useState("")
  const [cloudinaryMessage, setCloudinaryMessage] = useState("")
  const [uploadMessage, setUploadMessage] = useState("")
  const [insertMessage, setInsertMessage] = useState("")
  const [readMessage, setReadMessage] = useState("")
  const [updateMessage, setUpdateMessage] = useState("")
  const [deleteMessage, setDeleteMessage] = useState("")

  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [uploadedUrl, setUploadedUrl] = useState("")

  const [beritaList, setBeritaList] = useState<any[]>([])
  const [selectedBeritaId, setSelectedBeritaId] = useState("")
  const [updateJudul, setUpdateJudul] = useState("")
  const [updateKonten, setUpdateKonten] = useState("")

  const testSupabase = async () => {
    setSupabaseStatus("loading")
    setSupabaseMessage("")

    try {
      const supabase = createBrowserClient()

      if (!supabase) {
        throw new Error("Supabase client tidak dapat dibuat")
      }

      const { data, error } = await supabase.from("profil_desa").select("count").limit(1)

      if (error) {
        throw new Error(`Database error: ${error.message}`)
      }

      setSupabaseStatus("success")
      setSupabaseMessage("✓ Supabase terkoneksi dengan baik! Database dapat diakses.")
    } catch (error: any) {
      setSupabaseStatus("error")
      setSupabaseMessage(`✗ Koneksi gagal: ${error.message}`)
    }
  }

  const testCloudinary = async () => {
    setCloudinaryStatus("loading")
    setCloudinaryMessage("")

    try {
      const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME
      const uploadPreset = process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET

      if (!cloudName) {
        throw new Error("NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME belum diset")
      }

      if (!uploadPreset) {
        throw new Error("NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET belum diset")
      }

      if (cloudName.length < 3) {
        throw new Error("NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME tidak valid")
      }

      setCloudinaryStatus("success")
      setCloudinaryMessage(
        `✓ Environment variables Cloudinary sudah diset dengan benar! Cloud Name: ${cloudName}. Silakan test upload file untuk memastikan koneksi penuh.`,
      )
    } catch (error: any) {
      setCloudinaryStatus("error")
      setCloudinaryMessage(`✗ Koneksi gagal: ${error.message}`)
    }
  }

  const handleImageUpload = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!selectedFile) {
      setUploadMessage("Pilih file terlebih dahulu")
      return
    }

    setUploadStatus("loading")
    setUploadMessage("")
    setUploadedUrl("")

    try {
      const formData = new FormData()
      formData.append("file", selectedFile)
      formData.append("folder", "test")

      const response = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || "Upload gagal")
      }

      setUploadStatus("success")
      setUploadMessage("✓ File berhasil diupload ke Cloudinary!")
      setUploadedUrl(data.url)
    } catch (error: any) {
      setUploadStatus("error")
      setUploadMessage(`✗ Upload gagal: ${error.message}`)
    }
  }

  const insertDummyData = async () => {
    setInsertStatus("loading")
    setInsertMessage("")

    try {
      const supabase = createBrowserClient()

      const { error: profilError } = await supabase.from("profil_desa").insert({
        nama_desa: "Desa Test",
        kecamatan: "Kecamatan Test",
        kabupaten: "Kabupaten Test",
        provinsi: "Provinsi Test",
        kode_pos: "12345",
        sejarah: "Ini adalah data test untuk memastikan koneksi database berfungsi dengan baik.",
        visi: "Visi desa test",
        misi: "Misi desa test",
        luas_wilayah: "100 Ha",
        batas_utara: "Utara",
        batas_selatan: "Selatan",
        batas_timur: "Timur",
        batas_barat: "Barat",
        jumlah_penduduk: 1000,
        jumlah_kk: 250,
      })

      if (profilError) throw profilError

      const { error: beritaError } = await supabase.from("berita").insert({
        judul: "Berita Test - Koneksi Database Berhasil",
        slug: "berita-test-koneksi-database-berhasil",
        konten: "Ini adalah berita test untuk memastikan insert data ke database berfungsi dengan baik.",
        kategori: "pengumuman",
        gambar_url: "https://via.placeholder.com/800x400",
        penulis: "Admin Test",
        status: "published",
      })

      if (beritaError) throw beritaError

      setInsertStatus("success")
      setInsertMessage("✓ Data dummy berhasil diinsert ke database! Cek table profil_desa dan berita.")
    } catch (error: any) {
      setInsertStatus("error")
      setInsertMessage(`✗ Insert gagal: ${error.message}`)
    }
  }

  const readBeritaData = async () => {
    setReadStatus("loading")
    setReadMessage("")
    setBeritaList([])

    try {
      const supabase = createBrowserClient()

      const { data, error } = await supabase
        .from("berita")
        .select("id, judul, konten, kategori, penulis, created_at")
        .order("created_at", { ascending: false })
        .limit(10)

      if (error) throw error

      if (!data || data.length === 0) {
        setReadStatus("success")
        setReadMessage("✓ Query berhasil, tetapi tidak ada data berita. Silakan insert data dummy terlebih dahulu.")
        return
      }

      setBeritaList(data)
      setReadStatus("success")
      setReadMessage(`✓ Berhasil membaca ${data.length} data berita dari database!`)
    } catch (error: any) {
      setReadStatus("error")
      setReadMessage(`✗ Read gagal: ${error.message}`)
    }
  }

  const updateBeritaData = async (e: React.FormEvent) => {
    e.preventDefault()
    setUpdateStatus("loading")
    setUpdateMessage("")

    if (!selectedBeritaId) {
      setUpdateStatus("error")
      setUpdateMessage("✗ Pilih berita yang ingin diupdate terlebih dahulu")
      return
    }

    try {
      const supabase = createBrowserClient()

      const updateData: any = {}
      if (updateJudul) updateData.judul = updateJudul
      if (updateKonten) updateData.konten = updateKonten
      updateData.updated_at = new Date().toISOString()

      const { error } = await supabase.from("berita").update(updateData).eq("id", selectedBeritaId)

      if (error) throw error

      setUpdateStatus("success")
      setUpdateMessage("✓ Data berita berhasil diupdate!")
      setUpdateJudul("")
      setUpdateKonten("")

      readBeritaData()
    } catch (error: any) {
      setUpdateStatus("error")
      setUpdateMessage(`✗ Update gagal: ${error.message}`)
    }
  }

  const deleteBeritaData = async () => {
    if (!selectedBeritaId) {
      setDeleteStatus("error")
      setDeleteMessage("✗ Pilih berita yang ingin dihapus terlebih dahulu")
      return
    }

    if (!confirm("Apakah Anda yakin ingin menghapus berita ini?")) {
      return
    }

    setDeleteStatus("loading")
    setDeleteMessage("")

    try {
      const supabase = createBrowserClient()

      const { error } = await supabase.from("berita").delete().eq("id", selectedBeritaId)

      if (error) throw error

      setDeleteStatus("success")
      setDeleteMessage("✓ Data berita berhasil dihapus!")
      setSelectedBeritaId("")
      setUpdateJudul("")
      setUpdateKonten("")

      readBeritaData()
    } catch (error: any) {
      setDeleteStatus("error")
      setDeleteMessage(`✗ Delete gagal: ${error.message}`)
    }
  }

  const StatusIcon = ({ status }: { status: string }) => {
    switch (status) {
      case "loading":
        return <Loader2 className="h-5 w-5 animate-spin text-blue-500" />
      case "success":
        return <CheckCircle2 className="h-5 w-5 text-green-500" />
      case "error":
        return <XCircle className="h-5 w-5 text-red-500" />
      default:
        return null
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Test Koneksi Integrasi</h1>
          <p className="text-gray-600">Pastikan Supabase dan Cloudinary sudah terkoneksi dengan baik</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Database className="h-5 w-5" />
              Test Koneksi Supabase
            </CardTitle>
            <CardDescription>Cek apakah koneksi ke database Supabase berfungsi dengan baik</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button onClick={testSupabase} disabled={supabaseStatus === "loading"} className="w-full">
              {supabaseStatus === "loading" ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Testing...
                </>
              ) : (
                "Test Koneksi Supabase"
              )}
            </Button>

            {supabaseMessage && (
              <Alert
                className={supabaseStatus === "success" ? "border-green-500 bg-green-50" : "border-red-500 bg-red-50"}
              >
                <StatusIcon status={supabaseStatus} />
                <AlertDescription className="ml-2">{supabaseMessage}</AlertDescription>
              </Alert>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <ImageIcon className="h-5 w-5" />
              Test Koneksi Cloudinary
            </CardTitle>
            <CardDescription>Cek apakah koneksi ke Cloudinary API berfungsi dengan baik</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button onClick={testCloudinary} disabled={cloudinaryStatus === "loading"} className="w-full">
              {cloudinaryStatus === "loading" ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Testing...
                </>
              ) : (
                "Test Koneksi Cloudinary"
              )}
            </Button>

            {cloudinaryMessage && (
              <Alert
                className={cloudinaryStatus === "success" ? "border-green-500 bg-green-50" : "border-red-500 bg-red-50"}
              >
                <StatusIcon status={cloudinaryStatus} />
                <AlertDescription className="ml-2">{cloudinaryMessage}</AlertDescription>
              </Alert>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Upload className="h-5 w-5" />
              Test Upload File ke Cloudinary
            </CardTitle>
            <CardDescription>Upload file test untuk memastikan integrasi Cloudinary berfungsi</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleImageUpload} className="space-y-4">
              <div>
                <Label htmlFor="file">Pilih File (Gambar)</Label>
                <Input
                  id="file"
                  type="file"
                  accept="image/*"
                  onChange={(e) => setSelectedFile(e.target.files?.[0] || null)}
                  className="mt-1"
                />
              </div>

              <Button type="submit" disabled={uploadStatus === "loading" || !selectedFile} className="w-full">
                {uploadStatus === "loading" ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Uploading...
                  </>
                ) : (
                  "Upload File Test"
                )}
              </Button>

              {uploadMessage && (
                <Alert
                  className={uploadStatus === "success" ? "border-green-500 bg-green-50" : "border-red-500 bg-red-50"}
                >
                  <StatusIcon status={uploadStatus} />
                  <AlertDescription className="ml-2">{uploadMessage}</AlertDescription>
                </Alert>
              )}

              {uploadedUrl && (
                <div className="mt-4">
                  <Label>Preview Gambar yang Diupload:</Label>
                  <img
                    src={uploadedUrl || "/placeholder.svg"}
                    alt="Uploaded"
                    className="mt-2 max-w-full h-auto rounded-lg border"
                  />
                  <p className="mt-2 text-sm text-gray-600 break-all">URL: {uploadedUrl}</p>
                </div>
              )}
            </form>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Database className="h-5 w-5" />
              Insert Data Dummy ke Database
            </CardTitle>
            <CardDescription>
              Insert data test ke table profil_desa dan berita untuk memastikan database berfungsi
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button onClick={insertDummyData} disabled={insertStatus === "loading"} className="w-full">
              {insertStatus === "loading" ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Inserting...
                </>
              ) : (
                "Insert Data Dummy"
              )}
            </Button>

            {insertMessage && (
              <Alert
                className={insertStatus === "success" ? "border-green-500 bg-green-50" : "border-red-500 bg-red-50"}
              >
                <StatusIcon status={insertStatus} />
                <AlertDescription className="ml-2">{insertMessage}</AlertDescription>
              </Alert>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <List className="h-5 w-5" />
              Read Data dari Database (SELECT)
            </CardTitle>
            <CardDescription>Ambil dan tampilkan data berita dari database untuk test operasi READ</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button onClick={readBeritaData} disabled={readStatus === "loading"} className="w-full">
              {readStatus === "loading" ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Loading...
                </>
              ) : (
                "Tampilkan Data Berita"
              )}
            </Button>

            {readMessage && (
              <Alert className={readStatus === "success" ? "border-green-500 bg-green-50" : "border-red-500 bg-red-50"}>
                <StatusIcon status={readStatus} />
                <AlertDescription className="ml-2">{readMessage}</AlertDescription>
              </Alert>
            )}

            {beritaList.length > 0 && (
              <div className="mt-4 space-y-2">
                <Label>Data Berita:</Label>
                <div className="max-h-96 overflow-y-auto space-y-2">
                  {beritaList.map((berita) => (
                    <div
                      key={berita.id}
                      className={`p-3 border rounded-lg cursor-pointer transition-colors ${
                        selectedBeritaId === berita.id
                          ? "border-primary bg-primary/5"
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                      onClick={() => {
                        setSelectedBeritaId(berita.id)
                        setUpdateJudul(berita.judul)
                        setUpdateKonten(berita.konten)
                      }}
                    >
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <h4 className="font-semibold text-sm">{berita.judul}</h4>
                          <p className="text-xs text-gray-600 mt-1 line-clamp-2">{berita.konten}</p>
                          <div className="flex gap-2 mt-2">
                            <span className="text-xs bg-gray-100 px-2 py-1 rounded">{berita.kategori}</span>
                            <span className="text-xs text-gray-500">{berita.penulis}</span>
                          </div>
                        </div>
                      </div>
                      <p className="text-xs text-gray-400 mt-2">ID: {berita.id}</p>
                    </div>
                  ))}
                </div>
                <p className="text-xs text-gray-500 mt-2">
                  Klik pada item untuk memilih data yang akan diupdate/delete
                </p>
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Edit className="h-5 w-5" />
              Update Data di Database
            </CardTitle>
            <CardDescription>Update data berita yang sudah ada untuk test operasi UPDATE</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={updateBeritaData} className="space-y-4">
              {selectedBeritaId && (
                <Alert className="border-blue-500 bg-blue-50">
                  <AlertDescription className="text-sm text-blue-800">
                    Berita terpilih: <strong>{selectedBeritaId}</strong>
                  </AlertDescription>
                </Alert>
              )}

              <div>
                <Label htmlFor="update-judul">Judul Baru (opsional)</Label>
                <Input
                  id="update-judul"
                  type="text"
                  value={updateJudul}
                  onChange={(e) => setUpdateJudul(e.target.value)}
                  placeholder="Masukkan judul baru"
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="update-konten">Konten Baru (opsional)</Label>
                <Textarea
                  id="update-konten"
                  value={updateKonten}
                  onChange={(e) => setUpdateKonten(e.target.value)}
                  placeholder="Masukkan konten baru"
                  rows={4}
                  className="mt-1"
                />
              </div>

              <Button type="submit" disabled={updateStatus === "loading" || !selectedBeritaId} className="w-full">
                {updateStatus === "loading" ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Updating...
                  </>
                ) : (
                  "Update Data Berita"
                )}
              </Button>

              {updateMessage && (
                <Alert
                  className={updateStatus === "success" ? "border-green-500 bg-green-50" : "border-red-500 bg-red-50"}
                >
                  <StatusIcon status={updateStatus} />
                  <AlertDescription className="ml-2">{updateMessage}</AlertDescription>
                </Alert>
              )}
            </form>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Trash2 className="h-5 w-5" />
              Delete Data dari Database
            </CardTitle>
            <CardDescription>Hapus data berita yang sudah ada untuk test operasi DELETE</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {selectedBeritaId && (
              <Alert className="border-blue-500 bg-blue-50">
                <AlertDescription className="text-sm text-blue-800">
                  Berita terpilih: <strong>{selectedBeritaId}</strong>
                </AlertDescription>
              </Alert>
            )}

            <Button
              onClick={deleteBeritaData}
              disabled={deleteStatus === "loading" || !selectedBeritaId}
              variant="destructive"
              className="w-full"
            >
              {deleteStatus === "loading" ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Deleting...
                </>
              ) : (
                "Delete Data Berita"
              )}
            </Button>

            {deleteMessage && (
              <Alert
                className={deleteStatus === "success" ? "border-green-500 bg-green-50" : "border-red-500 bg-red-50"}
              >
                <StatusIcon status={deleteStatus} />
                <AlertDescription className="ml-2">{deleteMessage}</AlertDescription>
              </Alert>
            )}
          </CardContent>
        </Card>

        <Card className="bg-blue-50 border-blue-200">
          <CardHeader>
            <CardTitle className="text-blue-900">Panduan Penggunaan CRUD Operations</CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-blue-800 space-y-2">
            <p>
              <strong>1. Test Koneksi:</strong> Pastikan koneksi Supabase dan Cloudinary berhasil terlebih dahulu.
            </p>
            <p>
              <strong>2. INSERT (Create):</strong> Klik "Insert Data Dummy" untuk menambahkan data test ke database.
            </p>
            <p>
              <strong>3. READ (Select):</strong> Klik "Tampilkan Data Berita" untuk melihat semua data berita dari
              database.
            </p>
            <p>
              <strong>4. UPDATE:</strong> Pilih berita dari list (klik pada item), edit judul/konten, lalu klik "Update
              Data Berita".
            </p>
            <p>
              <strong>5. DELETE:</strong> Pilih berita dari list (klik pada item), lalu klik "Delete Data Berita" untuk
              menghapus.
            </p>
            <p className="mt-4 pt-4 border-t border-blue-300">
              <strong>Catatan RLS (Row Level Security):</strong> Jika Anda mendapat error "permission denied", pastikan
              RLS policies sudah dijalankan dengan benar di Supabase. Untuk testing, Anda bisa temporary disable RLS
              atau tambahkan policy yang allow all operations.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

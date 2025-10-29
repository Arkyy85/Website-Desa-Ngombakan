"use client"

import { RegulationsSidebar } from "@/components/regulations-sidebar"
import { FAQAccordion } from "@/components/faq-accordion"

export default function CadarHukumPage() {
  const regulations = [
    {
      id: 1,
      title: "Peraturan Desa No. 1 Tahun 2024",
      description: "Tentang Anggaran Pendapatan dan Belanja Desa",
      date: "15 Januari 2024",
      size: "2.5 MB",
    },
    {
      id: 2,
      title: "Peraturan Desa No. 12 Tahun 2023",
      description: "Tentang Tata Tertib Pengelolaan Keuangan Desa",
      date: "20 Desember 2023",
      size: "1.8 MB",
    },
    {
      id: 3,
      title: "Keputusan Kepala Desa No. 5 Tahun 2023",
      description: "Tentang Penetapan Pengurus BUMDes",
      date: "10 November 2023",
      size: "1.2 MB",
    },
  ]

  const faqItems = [
    {
      id: 1,
      question: "Bagaimana cara mengakses peraturan desa?",
      answer:
        "Anda dapat mengakses semua peraturan desa melalui halaman ini. Setiap peraturan dapat dilihat secara online atau diunduh dalam format PDF. Klik tombol 'View' untuk membaca online atau 'Download' untuk menyimpan ke perangkat Anda.",
    },
    {
      id: 2,
      question: "Apakah semua dokumen hukum desa tersedia?",
      answer:
        "Ya, semua dokumen hukum desa yang telah disahkan tersedia di halaman ini. Kami terus memperbarui koleksi dokumen sesuai dengan peraturan dan keputusan terbaru yang dikeluarkan oleh pemerintah desa.",
    },
    {
      id: 3,
      question: "Bagaimana jika saya tidak menemukan dokumen yang saya cari?",
      answer:
        "Jika Anda tidak menemukan dokumen yang dicari, silakan hubungi kantor desa melalui kontak yang tersedia di halaman kontak. Tim kami siap membantu Anda menemukan dokumen yang Anda butuhkan.",
    },
    {
      id: 4,
      question: "Apakah ada biaya untuk mengunduh dokumen?",
      answer:
        "Tidak ada biaya untuk mengakses atau mengunduh dokumen hukum desa. Semua dokumen tersedia gratis untuk masyarakat umum.",
    },
    {
      id: 5,
      question: "Berapa lama dokumen berlaku?",
      answer:
        "Dokumen berlaku sesuai dengan tanggal yang tertera pada dokumen tersebut. Beberapa dokumen mungkin telah diubah atau dicabut dengan peraturan yang lebih baru. Pastikan Anda selalu menggunakan versi terbaru dari dokumen.",
    },
  ]

  return (
    <div className="py-12 md:py-16">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">Cadar Hukum Desa</h1>
          <p className="text-lg text-muted-foreground max-w-2xl leading-relaxed">
            Kumpulan peraturan, keputusan, dan dokumen hukum Desa Sejahtera yang dapat diakses oleh seluruh masyarakat.
          </p>
        </div>

        {/* Main Content with Sidebar */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {/* Left Column - Article Content */}
          <div className="lg:col-span-2">
            <div className="prose prose-sm max-w-none">
              <h2 className="text-2xl font-bold text-foreground mb-4">Tentang Cadar Hukum Desa</h2>

              <p className="text-muted-foreground leading-relaxed mb-4">
                Cadar Hukum Desa adalah kumpulan lengkap dari semua peraturan, keputusan, dan dokumen hukum yang telah
                disahkan oleh pemerintah Desa Sejahtera. Dokumen-dokumen ini mengatur berbagai aspek kehidupan
                bermasyarakat dan penyelenggaraan pemerintahan desa.
              </p>

              <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">Jenis-Jenis Dokumen Hukum</h3>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Dokumen hukum desa mencakup berbagai jenis peraturan yang mengatur kehidupan masyarakat, antara lain:
              </p>

              <ul className="list-disc list-inside space-y-2 text-muted-foreground mb-4">
                <li>Peraturan Desa (Perdes) - Peraturan umum yang mengatur berbagai aspek kehidupan desa</li>
                <li>Keputusan Kepala Desa (Kepdesa) - Keputusan khusus yang dikeluarkan oleh kepala desa</li>
                <li>Peraturan Bersama - Peraturan yang disepakati bersama dengan pihak lain</li>
                <li>Instruksi Kepala Desa - Instruksi teknis untuk pelaksanaan peraturan</li>
              </ul>

              <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">Tujuan Cadar Hukum Desa</h3>
              <p className="text-muted-foreground leading-relaxed mb-4">Cadar Hukum Desa dibuat dengan tujuan untuk:</p>

              <ul className="list-disc list-inside space-y-2 text-muted-foreground mb-4">
                <li>Memberikan transparansi kepada masyarakat tentang peraturan yang berlaku</li>
                <li>Memudahkan akses masyarakat terhadap dokumen hukum desa</li>
                <li>Meningkatkan kesadaran hukum masyarakat</li>
                <li>Mendukung pelaksanaan pemerintahan desa yang baik dan transparan</li>
              </ul>

              <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">Cara Menggunakan Cadar Hukum Desa</h3>
              <p className="text-muted-foreground leading-relaxed">
                Anda dapat menelusuri dokumen hukum desa melalui sidebar di sebelah kanan. Setiap dokumen dilengkapi
                dengan informasi tanggal pengesahan dan ukuran file. Anda dapat membaca dokumen secara online atau
                mengunduhnya untuk disimpan di perangkat Anda. Untuk melihat semua dokumen yang tersedia, klik tombol
                "Lihat Selengkapnya" di atas daftar peraturan.
              </p>
            </div>
          </div>

          {/* Right Column - Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-4">
              <RegulationsSidebar regulations={regulations} />
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="w-full">
          <FAQAccordion items={faqItems} initialVisibleCount={3} />
        </div>
      </div>
    </div>
  )
}

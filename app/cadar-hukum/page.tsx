"use client"

import { FAQAccordion } from "@/components/faq-accordion"
import { Card, CardContent } from "@/components/ui/card"

export default function CadarHukumPage() {
  const faqLimbahEtanol = [
    {
      id: 1,
      question: "Apa itu limbah etanol?",
      answer:
        "Limbah etanol adalah air sisa dari proses pembuatan etanol yang mengandung bahan organik dan alkohol cukup tinggi. Limbah ini tidak boleh dibuang langsung ke lingkungan karena bisa menimbulkan bau dan mencemari air.",
    },
    {
      id: 2,
      question: "Apa dampak limbah etanol bagi lingkungan?",
      answer:
        "Limbah etanol bisa menurunkan kualitas air, mengganggu kesehatan, dan menimbulkan bau tidak sedap. Jika masuk ke sungai atau sumur, limbah dapat merusak ekosistem dan mengganggu aktivitas warga.",
    },
    {
      id: 3,
      question: "Kenapa limbah etanol perlu diolah terlebih dahulu?",
      answer:
        "Pengolahan limbah wajib dilakukan untuk memenuhi aturan lingkungan dan mencegah pencemaran. Aturan nasional mengharuskan setiap kegiatan produksi mengolah limbah hingga memenuhi baku mutu sebelum dibuang.",
    },
    {
      id: 4,
      question: "Apa itu IPAL?",
      answer:
        "IPAL (Instalasi Pengolahan Air Limbah) adalah sistem yang berfungsi membersihkan limbah cair sebelum dilepas ke lingkungan. IPAL dapat menyaring, mengendapkan, dan menetralkan limbah secara aman.",
    },
    {
      id: 5,
      question: "Mengapa ada rencana pembangunan IPAL di Desa Ngombakan?",
      answer:
        "IPAL direncanakan karena produksi etanol di desa Ngombakan menghasilkan limbah yang semakin banyak. Pemerintah desa ingin menjaga kualitas lingkungan, mencegah bau, dan melindungi kesehatan warga.",
    },
    {
      id: 6,
      question: "Apakah limbah yang sudah diolah bisa dipakai lagi?",
      answer:
        "Air hasil olahan IPAL bisa dimanfaatkan untuk penyiraman tanaman atau kolam ikan setelah melalui proses filtrasi. Pemerintah desa menargetkan sistem yang aman dan bermanfaat kembali untuk warga.",
    },
    {
      id: 7,
      question: "Apa manfaat terbesar IPAL bagi desa?",
      answer:
        "IPAL menjaga kualitas lingkungan, mengurangi bau, meningkatkan kesehatan warga, mendukung produksi etanol lebih berkelanjutan, dan memperkuat kesadaran hukum lingkungan masyarakat.",
    },
    {
      id: 8,
      question: "Bagaimana warga dapat melaporkan masalah terkait limbah?",
      answer:
        "Warga dapat melapor ke ketua RT/RW, perangkat dusun, atau langsung ke pemerintah desa. Laporan membantu desa melakukan pengawasan, pendataan, dan penanganan lebih cepat.",
    },
    {
      id: 9,
      question: "Bagaimana peran warga dalam rencana pembangunan IPAL?",
      answer:
        "Warga dapat berpartisipasi mulai dari musyawarah, sosialisasi, gotong royong pembangunan, hingga ikut menjaga dan menggunakan IPAL secara tertib. Partisipasi warga adalah kunci keberhasilan pengelolaan limbah.",
    },
    {
      id: 10,
      question: "Apa peran pemerintah desa dalam pengelolaan limbah etanol?",
      answer:
        "Pemerintah desa berperan sebagai fasilitator, pengatur kebijakan, dan pengawas. Desa dapat membuat peraturan, membentuk kelompok pengelola, mencari dukungan pendanaan, serta melakukan edukasi hukum lingkungan kepada warga.",
    },
  ]

  const faqBalikNama = [
    {
      id: 1,
      question: "Apa itu balik nama sertipikat tanah?",
      answer:
        "Balik nama adalah proses mengganti nama pemilik lama dengan nama pemilik baru pada sertipikat tanah setelah terjadi peralihan hak, seperti warisan, jual beli, hibah, atau putusan pengadilan.",
    },
    {
      id: 2,
      question: "Kapan warga harus melakukan balik nama?",
      answer:
        "Balik nama wajib dilakukan segera setelah terjadi peralihan hak. Jika ditunda terlalu lama, data pertanahan tidak sesuai dan dapat menimbulkan sengketa di keluarga atau hambatan saat tanah ingin dijual, dibagi waris, atau dijadikan jaminan.",
    },
    {
      id: 3,
      question: "Di mana proses balik nama dilakukan?",
      answer:
        "Proses utama dilakukan di Kantor Pertanahan (BPN). Di desa, perangkat desa dapat membantu verifikasi awal dokumen, membuat surat keterangan waris, atau memastikan berkas warga sudah lengkap sebelum diajukan ke PPAT/BPN.",
    },
    {
      id: 4,
      question: "Apa saja dokumen yang biasanya diperlukan untuk balik nama?",
      answer:
        "Dokumen umum meliputi: Sertipikat tanah asli, KTP & KK para pihak, Surat keterangan waris (untuk peralihan karena warisan), Akta jual beli/hibah (jika melalui transaksi), Bukti pembayaran PPh & BPHTB (untuk jual beli), Formulir BPN yang ditandatangani pihak terkait. Jenis dokumen bisa berbeda tergantung jenis peralihannya.",
    },
    {
      id: 5,
      question: "Apakah semua ahli waris harus hadir?",
      answer:
        "Hadirnya seluruh ahli waris sangat dianjurkan karena dibutuhkan tanda tangan untuk mengesahkan pernyataan waris atau persetujuan peralihan hak. Jika ada ahli waris meninggal atau tidak bisa hadir, perlu dibuat keterangan tambahan seperti surat kuasa, akta kematian, atau pernyataan tertulis dari ahli waris yang lain.",
    },
    {
      id: 6,
      question: "Mengapa biaya balik nama bisa berbeda antara satu warga dan yang lain?",
      answer:
        "Perbedaan biaya terjadi karena jenis peralihannya berbeda (misalnya warisan, jual beli, atau hibah), kondisi dokumen awal tidak selalu sama, dan ada biaya yang bersifat wajib serta biaya tambahan yang terkait dengan kebutuhan pengurusan dokumen tertentu. Setiap kasus memiliki karakteristik yang tidak selalu sama.",
    },
    {
      id: 7,
      question: "Bisakah warga mengurus balik nama tanpa PPAT?",
      answer:
        "Untuk jual beli, hibah, tukar-menukar, akta PPAT wajib menurut hukum. Untuk warisan, beberapa dokumen dapat disiapkan sendiri seperti surat keterangan waris, tetapi proses akhirnya tetap harus didaftarkan ke BPN agar perubahan pemiliknya sah secara hukum.",
    },
    {
      id: 8,
      question: "Apa yang terjadi kalau balik nama tidak dilakukan?",
      answer:
        "Risikonya meliputi: Kepemilikan tanah tidak diakui secara hukum bagi pemilik baru; Potensi sengketa di kemudian hari; Kesulitan saat mengurus pembagian waris; Tidak bisa menjaminkan atau menjual tanah secara resmi.",
    },
    {
      id: 9,
      question: "Bagaimana cara desa membantu proses balik nama?",
      answer:
        "Desa dapat membantu melalui: Pengecekan awal kelengkapan berkas; Pembuatan surat keterangan waris; Pengarahan prosedur balik nama sesuai jenis peralihan; Pendampingan administrasi bagi warga yang kesulitan memahami prosedur.",
    },
    {
      id: 10,
      question: "Berapa lama proses balik nama biasanya selesai?",
      answer:
        "Durasi bervariasi, tetapi umumnya: PPAT: 1–7 hari untuk pengurusan akta, BPN: 7–30 hari untuk proses balik nama. Lama waktu dapat memanjang jika dokumen belum lengkap.",
    },
  ]

  return (
    <div className="py-12 md:py-16">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-12 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">Cadar Hukum Desa</h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Kumpulan informasi hukum dan regulasi yang berlaku di Desa Ngombakan untuk meningkatkan kesadaran dan
            pemahaman masyarakat tentang hak dan kewajiban mereka.
          </p>
        </div>

        {/* Artikel 1: Limbah Etanol */}
        <Card className="mb-12">
          <CardContent className="p-8">
            <article className="prose prose-sm max-w-none">
              <h2 className="text-3xl font-bold text-foreground mb-4">
                Desa Ngombakan Dorong Pengelolaan Limbah Etanol Lewat Rencana Pembangunan IPAL Komunal
              </h2>
              <p className="text-sm text-muted-foreground mb-6">Ngombakan, Polokarto</p>

              <p className="text-muted-foreground leading-relaxed mb-4">
                Pemerintah Desa Ngombakan mulai mengintensifkan upaya penanganan limbah produksi etanol yang selama ini
                menjadi perhatian warga. Aktivitas produksi etanol yang memanfaatkan bahan baku lokal berupa tetes tebu
                memberi dampak ekonomi bagi masyarakat, namun turut menghasilkan limbah cair dengan kadar organik
                tinggi. Kondisi ini memunculkan keluhan warga terkait bau menyengat dan penurunan kualitas air di
                beberapa titik aliran lingkungan.
              </p>

              <p className="text-muted-foreground leading-relaxed mb-4">
                Perangkat desa bersama warga telah melakukan sejumlah diskusi untuk mencari solusi yang tepat. Kepala
                Dusun 1, Bapak Suranto, menjelaskan bahwa pemerintah desa telah lama mempertimbangkan pembangunan
                Instalasi Pengolahan Air Limbah (IPAL) sebagai langkah pengendalian pencemaran. "Dari LH (Dinas
                Lingkungan Hidup) kabupaten, LH Provinsi sudah disuruh membuat IPAL, mbak" ujarnya.
              </p>

              <p className="text-muted-foreground leading-relaxed mb-4">
                Rencana pembangunan IPAL menjadi salah satu agenda prioritas karena berkaitan langsung dengan kewajiban
                pemerintah desa dalam menjaga kelestarian lingkungan sebagaimana diatur dalam peraturan
                perundang-undangan. Pemerintah desa sudah pernah menyusun sketsa detail engineering design (DED) dan
                memperkirakan kebutuhan lahan sekitar 2.000 meter persegi. Tantangan muncul saat rencana awal
                memanfaatkan tanah kas desa tidak dapat dilanjutkan akibat keterbatasan izin pemanfaatan aset desa.
                "Kemarin sudah buat mbak, istilahnya gambar dan lain sebagainya. Tapi lahannya, lahan kas desa dan itu
                ngga boleh," sebagaimana yang disampaikan Bapak Suranto. Sehingga, sampai saat ini proses pencarian
                lahan alternatif masih berlangsung.
              </p>

              <p className="text-muted-foreground leading-relaxed mb-4">
                Upaya perencanaan ini mendapat dukungan positif dari masyarakat, terutama para pelaku produksi etanol.
                Sosialisasi awal menunjukkan antusiasme warga sepanjang proses pembangunan tidak membebani biaya
                individual. Pemerintah desa merencanakan model gotong royong dalam pembangunan fisik IPAL serta
                pembentukan kelompok pengelola khusus untuk menjalankan operasionalnya.
              </p>

              <p className="text-muted-foreground leading-relaxed mb-4">
                Selain menyiapkan rancangan teknis, pemerintah desa bisa menggandeng perguruan tinggi dan instansi
                terkait untuk pendampingan desain dan edukasi masyarakat. Pendekatan ini diharapkan memperkuat pemahaman
                warga tentang pentingnya pengolahan limbah dan mendorong lahirnya pengelolaan lingkungan berbasis
                partisipasi.
              </p>

              <p className="text-muted-foreground leading-relaxed mb-4">
                Pemerintah Desa Ngombakan juga berkoordinasi dengan Pemerintah Kabupaten Sukoharjo untuk membuka akses
                pendanaan tambahan. Proposal bantuan ke tingkat provinsi tengah disiapkan agar pembangunan IPAL tidak
                mengganggu alokasi anggaran rutin desa.
              </p>

              <p className="text-muted-foreground leading-relaxed">
                Rencana pembangunan IPAL ini diharapkan menjadi tonggak awal peningkatan kualitas lingkungan di Desa
                Ngombakan. Pemerintah desa menargetkan sistem pengolahan yang mampu menampung limbah etanol dari
                berbagai titik produksi, sekaligus menjadi contoh pengelolaan limbah berbasis masyarakat di wilayah
                Polokarto. Pemerintah desa menegaskan bahwa komitmen terhadap kebersihan lingkungan harus berjalan
                seiring dengan keberlanjutan ekonomi warga.
              </p>
            </article>
          </CardContent>
        </Card>

        {/* FAQ 1: Limbah Etanol */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-foreground mb-6 text-center">FAQ: Limbah Etanol</h2>
          <FAQAccordion items={faqLimbahEtanol} />
        </div>

        {/* Artikel 2: Balik Nama Sertifikat Tanah */}
        <Card className="mb-12">
          <CardContent className="p-8">
            <article className="prose prose-sm max-w-none">
              <h2 className="text-3xl font-bold text-foreground mb-4">
                Permasalahan Balik Nama Sertifikat Tanah Masih Jadi Keluhan Warga Ngombakan, Pemerintah Desa Siapkan
                Skema Pendampingan
              </h2>
              <p className="text-sm text-muted-foreground mb-6">Ngombakan, Polokarto</p>

              <p className="text-muted-foreground leading-relaxed mb-4">
                Pengurusan balik nama sertifikat tanah masih menjadi salah satu persoalan administrasi yang paling
                sering dikeluhkan warga Desa Ngombakan, Kecamatan Polokarto, Kabupaten Sukoharjo. Berdasarkan hasil
                pengamatan dan wawancara dengan aparat desa, sejumlah warga merasa proses administrasi tersebut cukup
                membebani, terutama dari sisi biaya dan persyaratan kehadiran seluruh pihak terkait.
              </p>

              <p className="text-muted-foreground leading-relaxed mb-4">
                Selama beberapa tahun terakhir, transaksi tanah dan peralihan hak karena warisan di Ngombakan terus
                meningkat. Kondisi tersebut membuat kebutuhan masyarakat untuk mengurus balik nama sertifikat tanah
                semakin tinggi. Namun, sebagian warga mengakui belum memahami mekanisme hukum yang berlaku dan sering
                kali menunda pengurusan karena dianggap rumit.
              </p>

              <p className="text-muted-foreground leading-relaxed mb-4">
                Aparat desa menjelaskan bahwa kendala utama yang muncul adalah biaya pengurusan yang dinilai cukup besar
                karena melibatkan Pejabat Pembuat Akta Tanah (PPAT) serta proses lanjutan di Kantor Pertanahan. Masalah
                lain yang sering muncul adalah ketidakmampuan menghadirkan seluruh ahli waris secara bersamaan, terutama
                jika salah satu pihak berdomisili jauh atau pemilik tanah sebelumnya telah meninggal dunia. Situasi ini
                membuat proses balik nama tertunda dalam waktu yang lama.
              </p>

              <p className="text-muted-foreground leading-relaxed mb-4">
                Kondisi tersebut berdampak pada tidak mutakhirnya data pertanahan warga. Dalam beberapa kasus,
                ketidaksesuaian nama dalam sertifikat berpotensi menimbulkan sengketa keluarga dan hambatan administrasi
                ketika tanah akan dijual, dijadikan agunan, atau diwariskan kembali. Pemerintah desa menilai diperlukan
                upaya kolaboratif agar pelayanan administrasi pertanahan dapat diakses lebih mudah oleh warga.
              </p>

              <p className="text-muted-foreground leading-relaxed mb-4">
                Dalam meminimalisisr kendala tersebut, pemerintah Desa Ngombakan bisa mulai menyiapkan langkah
                pendampingan administrasi, termasuk verifikasi dokumen awal, penyusunan surat keterangan waris, serta
                pemberian informasi prosedur balik nama yang benar. Upaya ini diharapkan dapat membantu warga mengurangi
                biaya jasa pihak ketiga dan mempercepat proses pengurusan. Selain itu, desa juga dapat mendorong
                sosialisasi literasi hukum terkait pendaftaran tanah agar warga lebih memahami syarat dan mekanisme
                balik nama.
              </p>

              <p className="text-muted-foreground leading-relaxed mb-4">
                Saat ini website desa belum menyediakan panduan administrasi pertanahan secara khusus, sehingga
                masyarakat masih bergantung pada layanan tatap muka dan informasi lisan. Pendampingan administrasi
                disebut menjadi langkah awal untuk mengurangi hambatan sosial dan ekonomi masyarakat dalam pengurusan
                sertifikat tanah. Pemerintah desa berharap warga dapat lebih mudah menyelesaikan proses balik nama
                sehingga hak atas tanah memiliki kepastian hukum yang jelas dan tidak menimbulkan persoalan di kemudian
                hari.
              </p>
            </article>
          </CardContent>
        </Card>

        {/* FAQ 2: Balik Nama Sertifikat Tanah */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-foreground mb-6 text-center">FAQ: Balik Nama Sertifikat Tanah</h2>
          <FAQAccordion items={faqBalikNama} />
        </div>
      </div>
    </div>
  )
}

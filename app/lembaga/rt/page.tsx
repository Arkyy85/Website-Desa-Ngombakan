import { MapPin, Phone, Mail, Users } from "lucide-react"
import { Card } from "@/components/ui/card"

export default function RTPage() {
  const rtList = [
    {
      id: 1,
      nama: "RT 001",
      ketua: "Bapak Agus Santoso",
      foto: "/placeholder.svg?height=200&width=200",
      phone: "081234567890",
      email: "rt001@desasejahtera.id",
      alamat: "Dusun Makmur",
      jumlahKK: 45,
      jumlahJiwa: 180,
    },
    {
      id: 2,
      nama: "RT 002",
      ketua: "Bapak Budi Hartono",
      foto: "/placeholder.svg?height=200&width=200",
      phone: "081234567891",
      email: "rt002@desasejahtera.id",
      alamat: "Dusun Makmur",
      jumlahKK: 38,
      jumlahJiwa: 152,
    },
    {
      id: 3,
      nama: "RT 003",
      ketua: "Ibu Siti Nurhaliza",
      foto: "/placeholder.svg?height=200&width=200",
      phone: "081234567892",
      email: "rt003@desasejahtera.id",
      alamat: "Dusun Sejahtera",
      jumlahKK: 42,
      jumlahJiwa: 168,
    },
    {
      id: 4,
      nama: "RT 004",
      ketua: "Bapak Dedi Kurniawan",
      foto: "/placeholder.svg?height=200&width=200",
      phone: "081234567893",
      email: "rt004@desasejahtera.id",
      alamat: "Dusun Sejahtera",
      jumlahKK: 50,
      jumlahJiwa: 200,
    },
  ]

  const totalKK = rtList.reduce((sum, rt) => sum + rt.jumlahKK, 0)
  const totalJiwa = rtList.reduce((sum, rt) => sum + rt.jumlahJiwa, 0)

  return (
    <div className="min-h-screen bg-background py-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-4">Rukun Tetangga (RT)</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Daftar Rukun Tetangga di Desa Sejahtera beserta informasi ketua dan jumlah warga
          </p>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <Card className="p-6 text-center">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="w-6 h-6 text-primary" />
            </div>
            <div className="text-3xl font-bold text-foreground mb-2">{rtList.length}</div>
            <div className="text-sm text-muted-foreground">Total RT</div>
          </Card>
          <Card className="p-6 text-center">
            <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="w-6 h-6 text-secondary" />
            </div>
            <div className="text-3xl font-bold text-foreground mb-2">{totalKK}</div>
            <div className="text-sm text-muted-foreground">Total Kepala Keluarga</div>
          </Card>
          <Card className="p-6 text-center">
            <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="w-6 h-6 text-accent" />
            </div>
            <div className="text-3xl font-bold text-foreground mb-2">{totalJiwa}</div>
            <div className="text-sm text-muted-foreground">Total Jiwa</div>
          </Card>
        </div>

        {/* RT List */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {rtList.map((rt) => (
            <Card key={rt.id} className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="p-6">
                <div className="flex items-start gap-4 mb-4">
                  <img
                    src={rt.foto || "/placeholder.svg"}
                    alt={rt.ketua}
                    className="w-20 h-20 rounded-full object-cover"
                  />
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-foreground mb-1">{rt.nama}</h3>
                    <p className="text-sm text-muted-foreground mb-2">Ketua: {rt.ketua}</p>
                  </div>
                </div>

                <div className="space-y-3 mb-4">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPin className="w-4 h-4 text-primary" />
                    <span>{rt.alamat}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Phone className="w-4 h-4 text-primary" />
                    <a href={`tel:${rt.phone}`} className="hover:text-primary transition-colors">
                      {rt.phone}
                    </a>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Mail className="w-4 h-4 text-primary" />
                    <a href={`mailto:${rt.email}`} className="hover:text-primary transition-colors">
                      {rt.email}
                    </a>
                  </div>
                </div>

                <div className="border-t border-border pt-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <div className="text-2xl font-bold text-foreground">{rt.jumlahKK}</div>
                      <div className="text-xs text-muted-foreground">Kepala Keluarga</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-foreground">{rt.jumlahJiwa}</div>
                      <div className="text-xs text-muted-foreground">Jiwa</div>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}

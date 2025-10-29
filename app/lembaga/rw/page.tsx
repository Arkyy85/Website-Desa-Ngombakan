import { MapPin, Phone, Mail, Users } from "lucide-react"
import { Card } from "@/components/ui/card"

export default function RWPage() {
  const rwList = [
    {
      id: 1,
      nama: "RW 001",
      ketua: "Bapak Hendra Wijaya",
      foto: "/placeholder.svg?height=200&width=200",
      phone: "081234567894",
      email: "rw001@desasejahtera.id",
      alamat: "Dusun Makmur",
      jumlahRT: 2,
      jumlahKK: 83,
      jumlahJiwa: 332,
    },
    {
      id: 2,
      nama: "RW 002",
      ketua: "Bapak Irfan Hakim",
      foto: "/placeholder.svg?height=200&width=200",
      phone: "081234567895",
      email: "rw002@desasejahtera.id",
      alamat: "Dusun Sejahtera",
      jumlahRT: 2,
      jumlahKK: 92,
      jumlahJiwa: 368,
    },
  ]

  const totalRT = rwList.reduce((sum, rw) => sum + rw.jumlahRT, 0)
  const totalKK = rwList.reduce((sum, rw) => sum + rw.jumlahKK, 0)
  const totalJiwa = rwList.reduce((sum, rw) => sum + rw.jumlahJiwa, 0)

  return (
    <div className="min-h-screen bg-background py-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-4">Rukun Warga (RW)</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Daftar Rukun Warga di Desa Sejahtera beserta informasi ketua dan jumlah warga
          </p>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <Card className="p-6 text-center">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="w-6 h-6 text-primary" />
            </div>
            <div className="text-3xl font-bold text-foreground mb-2">{rwList.length}</div>
            <div className="text-sm text-muted-foreground">Total RW</div>
          </Card>
          <Card className="p-6 text-center">
            <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="w-6 h-6 text-secondary" />
            </div>
            <div className="text-3xl font-bold text-foreground mb-2">{totalRT}</div>
            <div className="text-sm text-muted-foreground">Total RT</div>
          </Card>
          <Card className="p-6 text-center">
            <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="w-6 h-6 text-accent" />
            </div>
            <div className="text-3xl font-bold text-foreground mb-2">{totalKK}</div>
            <div className="text-sm text-muted-foreground">Total KK</div>
          </Card>
          <Card className="p-6 text-center">
            <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="w-6 h-6 text-primary" />
            </div>
            <div className="text-3xl font-bold text-foreground mb-2">{totalJiwa}</div>
            <div className="text-sm text-muted-foreground">Total Jiwa</div>
          </Card>
        </div>

        {/* RW List */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {rwList.map((rw) => (
            <Card key={rw.id} className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="p-6">
                <div className="flex items-start gap-4 mb-4">
                  <img
                    src={rw.foto || "/placeholder.svg"}
                    alt={rw.ketua}
                    className="w-24 h-24 rounded-full object-cover"
                  />
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-foreground mb-1">{rw.nama}</h3>
                    <p className="text-sm text-muted-foreground mb-2">Ketua: {rw.ketua}</p>
                  </div>
                </div>

                <div className="space-y-3 mb-4">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPin className="w-4 h-4 text-primary" />
                    <span>{rw.alamat}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Phone className="w-4 h-4 text-primary" />
                    <a href={`tel:${rw.phone}`} className="hover:text-primary transition-colors">
                      {rw.phone}
                    </a>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Mail className="w-4 h-4 text-primary" />
                    <a href={`mailto:${rw.email}`} className="hover:text-primary transition-colors">
                      {rw.email}
                    </a>
                  </div>
                </div>

                <div className="border-t border-border pt-4">
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <div className="text-2xl font-bold text-foreground">{rw.jumlahRT}</div>
                      <div className="text-xs text-muted-foreground">RT</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-foreground">{rw.jumlahKK}</div>
                      <div className="text-xs text-muted-foreground">KK</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-foreground">{rw.jumlahJiwa}</div>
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

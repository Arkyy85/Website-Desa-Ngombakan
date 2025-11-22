import { Card, CardContent } from "@/components/ui/card"
import { Clock, CheckCircle, XCircle } from "lucide-react"
import { getJadwalPelayanan } from "@/lib/api/endpoints"

export async function ServiceSchedule() {
  // Define all days of the week
  const allDays = ["senin", "selasa", "rabu", "kamis", "jumat", "sabtu", "minggu"]
  const dayNameMap: Record<string, string> = {
    senin: "Senin",
    selasa: "Selasa",
    rabu: "Rabu",
    kamis: "Kamis",
    jumat: "Jumat",
    sabtu: "Sabtu",
    minggu: "Minggu",
  }

  let schedules: Array<{
    day: string
    openTime: string
    closeTime: string
    isOpen: boolean
    keterangan?: string
  }> = []

  try {
    const response = await getJadwalPelayanan()

    if (response.success && response.data) {
      // Create a map of API data by day
      const apiDataMap = new Map(response.data.map((item) => [item.hari.toLowerCase(), item]))

      // Build schedule for all days
      schedules = allDays.map((day) => {
        const apiData = apiDataMap.get(day)

        if (apiData && apiData.is_buka === 1) {
          // Day exists in API and is open
          return {
            day: dayNameMap[day],
            openTime: apiData.jam_buka.substring(0, 5), // Format HH:MM from HH:MM:SS
            closeTime: apiData.jam_tutup.substring(0, 5),
            isOpen: true,
            keterangan: apiData.keterangan,
          }
        } else {
          // Day not in API or is closed - show "-"
          return {
            day: dayNameMap[day],
            openTime: "-",
            closeTime: "-",
            isOpen: false,
          }
        }
      })
    } else {
      schedules = allDays.map((day) => ({
        day: dayNameMap[day],
        openTime: day === "minggu" ? "-" : "08:00",
        closeTime: day === "minggu" ? "-" : day === "sabtu" ? "12:00" : "16:00",
        isOpen: day !== "minggu",
      }))
    }
  } catch (error) {
    console.error("Failed to fetch jadwal pelayanan:", error)
    // Fallback to default schedule
    schedules = allDays.map((day) => ({
      day: dayNameMap[day],
      openTime: day === "minggu" ? "-" : "08:00",
      closeTime: day === "minggu" ? "-" : day === "sabtu" ? "12:00" : "16:00",
      isOpen: day !== "minggu",
    }))
  }

  const today = new Date().toLocaleDateString("id-ID", { weekday: "long" })
  const isCurrentDayOpen = schedules.find((s) => s.day.toLowerCase() === today.toLowerCase())?.isOpen

  return (
    <Card className="w-full">
      <CardContent className="p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
            <Clock className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-foreground">Jadwal Pelayanan</h3>
            <p className="text-sm text-muted-foreground">Kantor Desa Ngombakan</p>
          </div>
        </div>

        {/* Status Hari Ini */}
        <div className="mb-6 p-4 rounded-lg bg-muted">
          <div className="flex items-center gap-2">
            {isCurrentDayOpen ? (
              <>
                <CheckCircle className="w-5 h-5 text-green-600" />
                <span className="text-sm font-medium text-foreground">Kantor sedang buka hari ini</span>
              </>
            ) : (
              <>
                <XCircle className="w-5 h-5 text-red-600" />
                <span className="text-sm font-medium text-foreground">Kantor sedang tutup hari ini</span>
              </>
            )}
          </div>
        </div>

        {/* Jadwal Harian */}
        <div className="space-y-3">
          {schedules.map((schedule, index) => (
            <div
              key={index}
              className={`flex items-center justify-between p-3 rounded-lg border transition-colors ${
                schedule.isOpen ? "border-border bg-background hover:bg-muted" : "border-border/50 bg-muted/30"
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="text-sm font-medium text-foreground w-20">{schedule.day}</span>
                {schedule.isOpen && <div className="w-2 h-2 rounded-full bg-green-600" />}
              </div>
              <div className="text-sm text-muted-foreground">
                {schedule.isOpen ? (
                  <span>
                    {schedule.openTime} - {schedule.closeTime}
                  </span>
                ) : (
                  <span className="text-red-600 font-medium">Tutup</span>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Catatan */}
        <div className="mt-6 p-4 rounded-lg bg-accent/10 border border-accent/20">
          <p className="text-xs text-muted-foreground">
            <span className="font-medium text-foreground">Catatan:</span> Pelayanan dapat ditutup pada hari libur
            nasional atau acara khusus. Hubungi kantor untuk informasi lebih lanjut.
          </p>
        </div>
      </CardContent>
    </Card>
  )
}

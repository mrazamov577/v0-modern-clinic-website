import Image from "next/image"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function DoctorsPage() {
  const doctors = [
    {
      id: 1,
      name: "Dr. Azizov Bobur",
      position: "Kardiolog, Yuqori toifali shifokor",
      education: "Toshkent Tibbiyot Akademiyasi",
      experience: "15 yillik tajriba",
      specialization: "Yurak kasalliklari diagnostikasi va davolash",
      image: "/placeholder.svg?height=300&width=300",
    },
    {
      id: 2,
      name: "Dr. Karimova Nilufar",
      position: "Nevrolog, Tibbiyot fanlari nomzodi",
      education: "Toshkent Pediatriya Tibbiyot Instituti",
      experience: "12 yillik tajriba",
      specialization: "Asab tizimi kasalliklari diagnostikasi va davolash",
      image: "/placeholder.svg?height=300&width=300",
    },
    {
      id: 3,
      name: "Dr. Rahimov Jasur",
      position: "Diagnostika bo'limi boshlig'i",
      education: "Toshkent Tibbiyot Akademiyasi",
      experience: "18 yillik tajriba",
      specialization: "Zamonaviy diagnostika usullari",
      image: "/placeholder.svg?height=300&width=300",
    },
    {
      id: 4,
      name: "Dr. Aliyeva Zarina",
      position: "Fizioterapevt",
      education: "Samarqand Davlat Tibbiyot Instituti",
      experience: "10 yillik tajriba",
      specialization: "Fizioterapiya va reabilitatsiya",
      image: "/placeholder.svg?height=300&width=300",
    },
    {
      id: 5,
      name: "Dr. Umarov Sardor",
      position: "Kardiolog",
      education: "Toshkent Tibbiyot Akademiyasi",
      experience: "8 yillik tajriba",
      specialization: "Yurak kasalliklari diagnostikasi va davolash",
      image: "/placeholder.svg?height=300&width=300",
    },
    {
      id: 6,
      name: "Dr. Saidova Malika",
      position: "Nevrolog",
      education: "Toshkent Pediatriya Tibbiyot Instituti",
      experience: "9 yillik tajriba",
      specialization: "Asab tizimi kasalliklari diagnostikasi va davolash",
      image: "/placeholder.svg?height=300&width=300",
    },
  ]

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-gradient-to-b from-blue-50 to-white">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none text-blue-700">
                Bizning shifokorlarimiz
              </h1>
              <p className="max-w-[900px] text-gray-500 md:text-xl">
                Neuro Cardio Med Clinic yuqori malakali shifokorlar jamoasi bilan faxrlanadi. Bizning mutaxassislarimiz
                o'z sohasining eng yaxshi vakillari hisoblanadi.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Doctors Grid */}
      <section className="w-full py-12 md:py-24 lg:py-32">
        <div className="container px-4 md:px-6">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {doctors.map((doctor) => (
              <Card key={doctor.id} className="border-blue-100 shadow-sm hover:shadow-md transition-shadow">
                <CardHeader className="text-center">
                  <div className="mx-auto overflow-hidden rounded-full w-40 h-40">
                    <Image
                      src={doctor.image || "/placeholder.svg"}
                      width={300}
                      height={300}
                      alt={doctor.name}
                      className="aspect-square object-cover"
                    />
                  </div>
                  <CardTitle className="mt-4 text-blue-700">{doctor.name}</CardTitle>
                  <CardDescription className="font-medium">{doctor.position}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 text-sm">
                    <div className="grid grid-cols-[100px_1fr] gap-2">
                      <div className="font-medium">Ta'lim:</div>
                      <div>{doctor.education}</div>
                    </div>
                    <div className="grid grid-cols-[100px_1fr] gap-2">
                      <div className="font-medium">Tajriba:</div>
                      <div>{doctor.experience}</div>
                    </div>
                    <div className="grid grid-cols-[100px_1fr] gap-2">
                      <div className="font-medium">Ixtisoslashuv:</div>
                      <div>{doctor.specialization}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

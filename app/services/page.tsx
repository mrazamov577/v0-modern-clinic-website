import Image from "next/image"
import { HeartPulse, Activity, Stethoscope, FlaskRoundIcon as Flask, Microscope, Waves } from "lucide-react"

export default function ServicesPage() {
  const services = [
    {
      id: "cardiology",
      title: "Kardiologiya",
      description: "Yurak va qon tomir kasalliklari diagnostikasi va davolash",
      icon: HeartPulse,
      details:
        "Bizning kardiologiya bo'limimiz yurak va qon tomir kasalliklarini diagnostika qilish va davolash bo'yicha keng ko'lamli xizmatlarni taklif etadi. Zamonaviy uskunalar va yuqori malakali mutaxassislar yordamida biz yurak kasalliklarini erta aniqlash va samarali davolash imkoniyatini taqdim etamiz.",
      procedures: ["EKG", "ExoKG", "Holter monitoringi", "Stress test", "Yurak ultratovush tekshiruvi"],
      image: "/placeholder.svg?height=400&width=600",
    },
    {
      id: "neurology",
      title: "Nevrologiya",
      description: "Asab tizimi kasalliklari diagnostikasi va davolash",
      icon: Activity,
      details:
        "Nevrologiya bo'limimiz asab tizimi kasalliklarini diagnostika qilish va davolash bo'yicha keng ko'lamli xizmatlarni taklif etadi. Bizning mutaxassislarimiz bosh miya, orqa miya va periferik asab tizimi kasalliklarini davolashda katta tajribaga ega.",
      procedures: ["EEG", "EMG", "Bosh miya MRT", "Nevrologik tekshiruv", "Asab tizimi ultratovush tekshiruvi"],
      image: "/placeholder.svg?height=400&width=600",
    },
    {
      id: "diagnostics",
      title: "Diagnostika",
      description: "Zamonaviy uskunalar yordamida to'liq diagnostika",
      icon: Stethoscope,
      details:
        "Diagnostika bo'limimiz zamonaviy uskunalar yordamida to'liq diagnostika xizmatlarini taklif etadi. Bizning mutaxassislarimiz eng so'nggi texnologiyalardan foydalangan holda aniq va tezkor diagnostika natijalarini taqdim etadi.",
      procedures: ["MRT", "KT", "Ultratovush tekshiruvi", "Rentgen", "Endoskopiya"],
      image: "/placeholder.svg?height=400&width=600",
    },
    {
      id: "physiotherapy",
      title: "Fizioterapiya",
      description: "Zamonaviy fizioterapiya usullari bilan davolash",
      icon: Waves,
      details:
        "Fizioterapiya bo'limimiz zamonaviy fizioterapiya usullari bilan davolash xizmatlarini taklif etadi. Bizning mutaxassislarimiz har bir bemor uchun individual davolash dasturini ishlab chiqadi.",
      procedures: ["Elektroforez", "Magnitoterapiya", "Lazeroterapiya", "UVCh-terapiya", "Ultratovush terapiyasi"],
      image: "/placeholder.svg?height=400&width=600",
    },
    {
      id: "laboratory",
      title: "Laboratoriya",
      description: "Aniq va tezkor laboratoriya tahlillari",
      icon: Microscope,
      details:
        "Laboratoriya bo'limimiz aniq va tezkor laboratoriya tahlillarini taklif etadi. Bizning mutaxassislarimiz eng so'nggi texnologiyalardan foydalangan holda yuqori sifatli tahlil natijalarini taqdim etadi.",
      procedures: [
        "Qon tahlili",
        "Siydik tahlili",
        "Bioximik tahlillar",
        "Gormonal tahlillar",
        "Immunologik tahlillar",
      ],
      image: "/placeholder.svg?height=400&width=600",
    },
    {
      id: "massage",
      title: "Massaj",
      description: "Professional massaj xizmatlari",
      icon: Flask,
      details:
        "Massaj bo'limimiz professional massaj xizmatlarini taklif etadi. Bizning mutaxassislarimiz har bir bemor uchun individual yondashuvni ta'minlaydi.",
      procedures: ["Umumiy massaj", "Davolovchi massaj", "Sport massaji", "Relaksatsion massaj", "Yuz massaji"],
      image: "/placeholder.svg?height=400&width=600",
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
                Bizning xizmatlarimiz
              </h1>
              <p className="max-w-[900px] text-gray-500 md:text-xl">
                Neuro Cardio Med Clinic keng ko'lamli tibbiy xizmatlarni taklif etadi. Bizning maqsadimiz - har bir
                bemorga individual yondashish va eng yuqori darajadagi tibbiy yordam ko'rsatish.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="w-full py-12 md:py-24 lg:py-32">
        <div className="container px-4 md:px-6">
          {services.map((service, index) => (
            <div
              key={service.id}
              id={service.id}
              className={`grid gap-6 lg:grid-cols-2 lg:gap-12 items-center ${index !== 0 ? "mt-24" : ""}`}
            >
              <div className={`flex flex-col justify-center space-y-4 ${index % 2 === 1 ? "lg:order-2" : ""}`}>
                <div className="space-y-2">
                  <div className="inline-flex items-center space-x-2 rounded-lg bg-blue-100 px-3 py-1 text-sm text-blue-700">
                    <service.icon className="h-4 w-4" />
                    <span>{service.title}</span>
                  </div>
                  <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl text-blue-700">{service.title}</h2>
                  <p className="text-gray-500 md:text-lg">{service.details}</p>
                </div>
                <div className="space-y-2">
                  <h3 className="text-xl font-bold text-blue-700">Protseduralar</h3>
                  <ul className="space-y-1">
                    {service.procedures.map((procedure, i) => (
                      <li key={i} className="flex items-center space-x-2">
                        <div className="h-1.5 w-1.5 rounded-full bg-blue-600" />
                        <span>{procedure}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className={`mx-auto w-full max-w-[500px] lg:max-w-none ${index % 2 === 1 ? "lg:order-1" : ""}`}>
                <Image
                  src={service.image || "/placeholder.svg"}
                  width={600}
                  height={400}
                  alt={service.title}
                  className="w-full h-auto rounded-xl shadow-xl"
                />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

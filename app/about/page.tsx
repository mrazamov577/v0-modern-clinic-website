import Image from "next/image"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Award, Clock, HeartPulse, Users } from "lucide-react"

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-gradient-to-b from-blue-50 to-white">
        <div className="container px-4 md:px-6">
          <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 items-center">
            <div className="flex flex-col justify-center space-y-4">
              <div className="space-y-2">
                <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none text-blue-700">
                  Biz haqimizda
                </h1>
                <p className="max-w-[600px] text-gray-500 md:text-xl">
                  Neuro Cardio Med Clinic - bu yuqori sifatli tibbiy xizmatlar ko'rsatuvchi zamonaviy klinika. Bizning
                  maqsadimiz - har bir bemorga individual yondashish va eng yuqori darajadagi tibbiy yordam ko'rsatish.
                </p>
              </div>
            </div>
            <div className="mx-auto w-full max-w-[500px] lg:max-w-none">
              <Image
                src="/placeholder.svg?height=550&width=550"
                width={550}
                height={550}
                alt="Neuro Cardio Med Clinic"
                className="w-full h-auto rounded-xl shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Our Mission Section */}
      <section className="w-full py-12 md:py-24 lg:py-32">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <div className="inline-block rounded-lg bg-blue-100 px-3 py-1 text-sm text-blue-700">
                Bizning vazifamiz
              </div>
              <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl text-blue-700">
                Bizning maqsadimiz va qadriyatlarimiz
              </h2>
              <p className="max-w-[900px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Neuro Cardio Med Clinic - bu yuqori sifatli tibbiy xizmatlar ko'rsatuvchi zamonaviy klinika
              </p>
            </div>
          </div>
          <div className="mx-auto grid max-w-5xl items-center gap-6 py-12 md:grid-cols-2 lg:grid-cols-3">
            <Card className="border-blue-100 shadow-sm hover:shadow-md transition-shadow">
              <CardHeader className="text-center">
                <HeartPulse className="mx-auto h-10 w-10 text-blue-600 mb-2" />
                <CardTitle className="text-blue-700">Maqsadimiz</CardTitle>
                <CardDescription>
                  Har bir bemorga individual yondashish va eng yuqori darajadagi tibbiy yordam ko'rsatish
                </CardDescription>
              </CardHeader>
            </Card>
            <Card className="border-blue-100 shadow-sm hover:shadow-md transition-shadow">
              <CardHeader className="text-center">
                <Award className="mx-auto h-10 w-10 text-blue-600 mb-2" />
                <CardTitle className="text-blue-700">Qadriyatlarimiz</CardTitle>
                <CardDescription>
                  Professional yondashuv, yuqori sifat, bemorlar manfaati va zamonaviy texnologiyalar
                </CardDescription>
              </CardHeader>
            </Card>
            <Card className="border-blue-100 shadow-sm hover:shadow-md transition-shadow">
              <CardHeader className="text-center">
                <Users className="mx-auto h-10 w-10 text-blue-600 mb-2" />
                <CardTitle className="text-blue-700">Jamoamiz</CardTitle>
                <CardDescription>Yuqori malakali shifokorlar va mutaxassislar jamoasi</CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* History Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-blue-50">
        <div className="container px-4 md:px-6">
          <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 items-center">
            <div className="mx-auto w-full max-w-[500px] lg:max-w-none order-2 lg:order-1">
              <Image
                src="/placeholder.svg?height=550&width=550"
                width={550}
                height={550}
                alt="Klinika tarixi"
                className="w-full h-auto rounded-xl shadow-xl"
              />
            </div>
            <div className="flex flex-col justify-center space-y-4 order-1 lg:order-2">
              <div className="space-y-2">
                <div className="inline-block rounded-lg bg-blue-100 px-3 py-1 text-sm text-blue-700">
                  Bizning tarixmiz
                </div>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl text-blue-700">Klinikamiz tarixi</h2>
                <p className="text-gray-500 md:text-lg">
                  Neuro Cardio Med Clinic 2010 yilda tashkil etilgan. Dastlab kichik klinika sifatida faoliyat boshlagan
                  bo'lsa, bugungi kunda zamonaviy uskunalar va yuqori malakali mutaxassislar bilan to'liq jihozlangan
                  katta tibbiyot markaziga aylandi.
                </p>
                <p className="text-gray-500 md:text-lg">
                  Yillar davomida biz minglab bemorlarga yordam berdik va ko'plab muvaffaqiyatli davolash natijalariga
                  erishdik. Bizning maqsadimiz - har bir bemorga individual yondashish va eng yuqori darajadagi tibbiy
                  yordam ko'rsatish.
                </p>
                <p className="text-gray-500 md:text-lg">
                  Bugungi kunda Neuro Cardio Med Clinic O'zbekistondagi eng zamonaviy va ishonchli klinikalardan biri
                  hisoblanadi.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="w-full py-12 md:py-24 lg:py-32">
        <div className="container px-4 md:px-6">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <div className="flex flex-col items-center justify-center space-y-2 border border-blue-100 rounded-lg p-6 shadow-sm">
              <div className="text-4xl font-bold text-blue-700">12+</div>
              <p className="text-center text-gray-500">Yillik tajriba</p>
            </div>
            <div className="flex flex-col items-center justify-center space-y-2 border border-blue-100 rounded-lg p-6 shadow-sm">
              <div className="text-4xl font-bold text-blue-700">30+</div>
              <p className="text-center text-gray-500">Yuqori malakali shifokorlar</p>
            </div>
            <div className="flex flex-col items-center justify-center space-y-2 border border-blue-100 rounded-lg p-6 shadow-sm">
              <div className="text-4xl font-bold text-blue-700">15,000+</div>
              <p className="text-center text-gray-500">Mamnun bemorlar</p>
            </div>
            <div className="flex flex-col items-center justify-center space-y-2 border border-blue-100 rounded-lg p-6 shadow-sm">
              <div className="text-4xl font-bold text-blue-700">6</div>
              <p className="text-center text-gray-500">Ixtisoslashgan bo'limlar</p>
            </div>
          </div>
        </div>
      </section>

      {/* Working Hours Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-blue-50">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <div className="inline-block rounded-lg bg-blue-100 px-3 py-1 text-sm text-blue-700">Ish vaqti</div>
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl text-blue-700">Bizning ish vaqtimiz</h2>
              <p className="max-w-[900px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Biz sizga qulay vaqtda xizmat ko'rsatishga tayyormiz
              </p>
            </div>
          </div>
          <div className="mx-auto max-w-3xl mt-8">
            <Card className="border-blue-100 shadow-sm">
              <CardContent className="p-6">
                <div className="grid gap-4">
                  <div className="flex items-center justify-between border-b border-blue-100 pb-2">
                    <div className="flex items-center space-x-2">
                      <Clock className="h-5 w-5 text-blue-600" />
                      <span className="font-medium">Dushanba - Juma</span>
                    </div>
                    <span>8:00 - 20:00</span>
                  </div>
                  <div className="flex items-center justify-between border-b border-blue-100 pb-2">
                    <div className="flex items-center space-x-2">
                      <Clock className="h-5 w-5 text-blue-600" />
                      <span className="font-medium">Shanba</span>
                    </div>
                    <span>9:00 - 18:00</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Clock className="h-5 w-5 text-blue-600" />
                      <span className="font-medium">Yakshanba</span>
                    </div>
                    <span>Dam olish kuni</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  )
}

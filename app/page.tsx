import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Calendar,
  Clock,
  HeartPulse,
  Activity,
  Stethoscope,
  FlaskRoundIcon as Flask,
  Microscope,
  Waves,
  Phone,
  MapPin,
} from "lucide-react"

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-gradient-to-b from-blue-50 to-white">
        <div className="container px-4 md:px-6">
          <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 items-center">
            <div className="flex flex-col justify-center space-y-4">
              <div className="space-y-2">
                <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none text-blue-700">
                  Neuro Cardio Med Clinic
                </h1>
                <p className="max-w-[600px] text-gray-500 md:text-xl">
                  Sog'lom hayot uchun professional tibbiy xizmatlar. Yuqori malakali shifokorlar va zamonaviy uskunalar
                  bilan sizning sog'ligingiz bizning ustuvorligimiz.
                </p>
              </div>
              <div className="flex flex-col gap-2 min-[400px]:flex-row">
                <Link href="/registration">
                  <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
                    Onlayn ro'yxatdan o'tish
                  </Button>
                </Link>
                <Link href="/contact">
                  <Button size="lg" variant="outline" className="border-blue-200 text-blue-700 hover:bg-blue-50">
                    Biz bilan bog'lanish
                  </Button>
                </Link>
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

      {/* Services Section */}
      <section className="w-full py-12 md:py-24 lg:py-32">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <div className="inline-block rounded-lg bg-blue-100 px-3 py-1 text-sm text-blue-700">Xizmatlar</div>
              <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl text-blue-700">Bizning xizmatlarimiz</h2>
              <p className="max-w-[900px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Biz taklif etadigan yuqori sifatli tibbiy xizmatlar
              </p>
            </div>
          </div>
          <div className="mx-auto grid max-w-5xl items-center gap-6 py-12 lg:grid-cols-3">
            <Card className="border-blue-100 shadow-sm hover:shadow-md transition-shadow">
              <CardHeader>
                <HeartPulse className="h-10 w-10 text-blue-600 mb-2" />
                <CardTitle className="text-blue-700">Kardiologiya</CardTitle>
                <CardDescription>Yurak va qon tomir kasalliklari diagnostikasi va davolash</CardDescription>
              </CardHeader>
              <CardFooter>
                <Link href="/services#cardiology">
                  <Button variant="outline" className="w-full border-blue-200 text-blue-700 hover:bg-blue-50">
                    Batafsil
                  </Button>
                </Link>
              </CardFooter>
            </Card>
            <Card className="border-blue-100 shadow-sm hover:shadow-md transition-shadow">
              <CardHeader>
                <Activity className="h-10 w-10 text-blue-600 mb-2" />
                <CardTitle className="text-blue-700">Nevrologiya</CardTitle>
                <CardDescription>Asab tizimi kasalliklari diagnostikasi va davolash</CardDescription>
              </CardHeader>
              <CardFooter>
                <Link href="/services#neurology">
                  <Button variant="outline" className="w-full border-blue-200 text-blue-700 hover:bg-blue-50">
                    Batafsil
                  </Button>
                </Link>
              </CardFooter>
            </Card>
            <Card className="border-blue-100 shadow-sm hover:shadow-md transition-shadow">
              <CardHeader>
                <Stethoscope className="h-10 w-10 text-blue-600 mb-2" />
                <CardTitle className="text-blue-700">Diagnostika</CardTitle>
                <CardDescription>Zamonaviy uskunalar yordamida to'liq diagnostika</CardDescription>
              </CardHeader>
              <CardFooter>
                <Link href="/services#diagnostics">
                  <Button variant="outline" className="w-full border-blue-200 text-blue-700 hover:bg-blue-50">
                    Batafsil
                  </Button>
                </Link>
              </CardFooter>
            </Card>
            <Card className="border-blue-100 shadow-sm hover:shadow-md transition-shadow">
              <CardHeader>
                <Waves className="h-10 w-10 text-blue-600 mb-2" />
                <CardTitle className="text-blue-700">Fizioterapiya</CardTitle>
                <CardDescription>Zamonaviy fizioterapiya usullari bilan davolash</CardDescription>
              </CardHeader>
              <CardFooter>
                <Link href="/services#physiotherapy">
                  <Button variant="outline" className="w-full border-blue-200 text-blue-700 hover:bg-blue-50">
                    Batafsil
                  </Button>
                </Link>
              </CardFooter>
            </Card>
            <Card className="border-blue-100 shadow-sm hover:shadow-md transition-shadow">
              <CardHeader>
                <Microscope className="h-10 w-10 text-blue-600 mb-2" />
                <CardTitle className="text-blue-700">Laboratoriya</CardTitle>
                <CardDescription>Aniq va tezkor laboratoriya tahlillari</CardDescription>
              </CardHeader>
              <CardFooter>
                <Link href="/services#laboratory">
                  <Button variant="outline" className="w-full border-blue-200 text-blue-700 hover:bg-blue-50">
                    Batafsil
                  </Button>
                </Link>
              </CardFooter>
            </Card>
            <Card className="border-blue-100 shadow-sm hover:shadow-md transition-shadow">
              <CardHeader>
                <Flask className="h-10 w-10 text-blue-600 mb-2" />
                <CardTitle className="text-blue-700">Massaj</CardTitle>
                <CardDescription>Professional massaj xizmatlari</CardDescription>
              </CardHeader>
              <CardFooter>
                <Link href="/services#massage">
                  <Button variant="outline" className="w-full border-blue-200 text-blue-700 hover:bg-blue-50">
                    Batafsil
                  </Button>
                </Link>
              </CardFooter>
            </Card>
          </div>
          <div className="flex justify-center">
            <Link href="/services">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
                Barcha xizmatlar
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Advantages Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-blue-50">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <div className="inline-block rounded-lg bg-blue-100 px-3 py-1 text-sm text-blue-700">Afzalliklar</div>
              <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl text-blue-700">
                Nima uchun bizni tanlashingiz kerak
              </h2>
              <p className="max-w-[900px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Bizning klinikamizning asosiy afzalliklari
              </p>
            </div>
          </div>
          <div className="mx-auto grid max-w-5xl items-center gap-6 py-12 md:grid-cols-2 lg:grid-cols-3">
            <div className="flex flex-col items-center space-y-2 rounded-lg border border-blue-100 bg-white p-4 shadow-sm">
              <div className="rounded-full bg-blue-100 p-2 text-blue-600">
                <Stethoscope className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-blue-700">Yuqori malakali shifokorlar</h3>
              <p className="text-center text-gray-500">Tajribali va yuqori malakali shifokorlar jamoasi</p>
            </div>
            <div className="flex flex-col items-center space-y-2 rounded-lg border border-blue-100 bg-white p-4 shadow-sm">
              <div className="rounded-full bg-blue-100 p-2 text-blue-600">
                <Microscope className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-blue-700">Zamonaviy uskunalar</h3>
              <p className="text-center text-gray-500">Eng so'nggi tibbiy texnologiyalar va uskunalar</p>
            </div>
            <div className="flex flex-col items-center space-y-2 rounded-lg border border-blue-100 bg-white p-4 shadow-sm">
              <div className="rounded-full bg-blue-100 p-2 text-blue-600">
                <Clock className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-blue-700">Qulay ish vaqti</h3>
              <p className="text-center text-gray-500">Har kuni 8:00 dan 20:00 gacha xizmat ko'rsatamiz</p>
            </div>
            <div className="flex flex-col items-center space-y-2 rounded-lg border border-blue-100 bg-white p-4 shadow-sm">
              <div className="rounded-full bg-blue-100 p-2 text-blue-600">
                <Calendar className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-blue-700">Onlayn ro'yxatdan o'tish</h3>
              <p className="text-center text-gray-500">Qulay onlayn ro'yxatdan o'tish tizimi</p>
            </div>
            <div className="flex flex-col items-center space-y-2 rounded-lg border border-blue-100 bg-white p-4 shadow-sm">
              <div className="rounded-full bg-blue-100 p-2 text-blue-600">
                <MapPin className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-blue-700">Qulay joylashuv</h3>
              <p className="text-center text-gray-500">Shahar markazida qulay joylashuv</p>
            </div>
            <div className="flex flex-col items-center space-y-2 rounded-lg border border-blue-100 bg-white p-4 shadow-sm">
              <div className="rounded-full bg-blue-100 p-2 text-blue-600">
                <Phone className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-bold text-blue-700">24/7 qo'llab-quvvatlash</h3>
              <p className="text-center text-gray-500">Har qanday savollar uchun 24/7 qo'llab-quvvatlash</p>
            </div>
          </div>
        </div>
      </section>

      {/* Doctors Preview Section */}
      <section className="w-full py-12 md:py-24 lg:py-32">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <div className="inline-block rounded-lg bg-blue-100 px-3 py-1 text-sm text-blue-700">Shifokorlarimiz</div>
              <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl text-blue-700">
                Bizning mutaxassislarimiz
              </h2>
              <p className="max-w-[900px] text-gray-500 md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Yuqori malakali shifokorlarimiz bilan tanishing
              </p>
            </div>
          </div>
          <div className="mx-auto grid max-w-5xl items-center gap-6 py-12 md:grid-cols-2 lg:grid-cols-3">
            <Card className="border-blue-100 shadow-sm hover:shadow-md transition-shadow">
              <CardHeader className="text-center">
                <div className="mx-auto overflow-hidden rounded-full">
                  <Image
                    src="/placeholder.svg?height=150&width=150"
                    width={150}
                    height={150}
                    alt="Dr. Azizov"
                    className="aspect-square object-cover"
                  />
                </div>
                <CardTitle className="mt-4 text-blue-700">Dr. Azizov Bobur</CardTitle>
                <CardDescription>Kardiolog, Yuqori toifali shifokor</CardDescription>
              </CardHeader>
            </Card>
            <Card className="border-blue-100 shadow-sm hover:shadow-md transition-shadow">
              <CardHeader className="text-center">
                <div className="mx-auto overflow-hidden rounded-full">
                  <Image
                    src="/placeholder.svg?height=150&width=150"
                    width={150}
                    height={150}
                    alt="Dr. Karimova"
                    className="aspect-square object-cover"
                  />
                </div>
                <CardTitle className="mt-4 text-blue-700">Dr. Karimova Nilufar</CardTitle>
                <CardDescription>Nevrolog, Tibbiyot fanlari nomzodi</CardDescription>
              </CardHeader>
            </Card>
            <Card className="border-blue-100 shadow-sm hover:shadow-md transition-shadow">
              <CardHeader className="text-center">
                <div className="mx-auto overflow-hidden rounded-full">
                  <Image
                    src="/placeholder.svg?height=150&width=150"
                    width={150}
                    height={150}
                    alt="Dr. Rahimov"
                    className="aspect-square object-cover"
                  />
                </div>
                <CardTitle className="mt-4 text-blue-700">Dr. Rahimov Jasur</CardTitle>
                <CardDescription>Diagnostika bo'limi boshlig'i</CardDescription>
              </CardHeader>
            </Card>
          </div>
          <div className="flex justify-center">
            <Link href="/doctors">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
                Barcha shifokorlar
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-blue-600 text-white">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Bugun ro'yxatdan o'ting</h2>
              <p className="mx-auto max-w-[700px] md:text-xl">
                Sog'lom hayot uchun birinchi qadamni tashlang. Bizning mutaxassislarimiz sizga yordam berishga tayyor.
              </p>
            </div>
            <div className="flex flex-col gap-2 min-[400px]:flex-row">
              <Link href="/registration">
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-blue-700">
                  Onlayn ro'yxatdan o'tish
                </Button>
              </Link>
              <Link href="/contact">
                <Button size="lg" className="bg-white text-blue-600 hover:bg-blue-50">
                  Biz bilan bog'lanish
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

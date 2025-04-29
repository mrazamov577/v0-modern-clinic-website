"use client"

import { useState } from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { Button } from "@/components/ui/button"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { toast } from "@/components/ui/use-toast"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle, Mail, MapPin, Phone } from "lucide-react"

const formSchema = z.object({
  name: z.string().min(3, {
    message: "Ism kamida 3 ta belgidan iborat bo'lishi kerak",
  }),
  email: z.string().email({
    message: "Noto'g'ri email format",
  }),
  phone: z.string().min(9, {
    message: "Telefon raqami kamida 9 ta raqamdan iborat bo'lishi kerak",
  }),
  message: z.string().min(10, {
    message: "Xabar kamida 10 ta belgidan iborat bo'lishi kerak",
  }),
})

export default function ContactPage() {
  const [isSubmitted, setIsSubmitted] = useState(false)

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      message: "",
    },
  })

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values)
    setIsSubmitted(true)
    toast({
      title: "Xabar yuborildi",
      description: "Sizning xabaringiz muvaffaqiyatli yuborildi",
    })
  }

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-gradient-to-b from-blue-50 to-white">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none text-blue-700">
                Biz bilan bog'lanish
              </h1>
              <p className="max-w-[900px] text-gray-500 md:text-xl">
                Savollaringiz bormi? Biz bilan bog'laning va biz sizga yordam beramiz
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Info and Form */}
      <section className="w-full py-12 md:py-24 lg:py-32">
        <div className="container px-4 md:px-6">
          <div className="grid gap-6 lg:grid-cols-2 lg:gap-12">
            <div className="space-y-6">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter text-blue-700">Bog'lanish ma'lumotlari</h2>
                <p className="text-gray-500">Quyidagi ma'lumotlar orqali biz bilan bog'lanishingiz mumkin</p>
              </div>
              <div className="grid gap-4">
                <div className="flex items-start space-x-4">
                  <MapPin className="mt-0.5 h-6 w-6 flex-shrink-0 text-blue-600" />
                  <div>
                    <h3 className="font-bold">Manzil</h3>
                    <p className="text-gray-500">123 Toshkent shahri, Amir Temur ko'chasi, 45-uy</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <Phone className="mt-0.5 h-6 w-6 flex-shrink-0 text-blue-600" />
                  <div>
                    <h3 className="font-bold">Telefon</h3>
                    <p className="text-gray-500">+998 71 234 56 78</p>
                    <p className="text-gray-500">+998 90 123 45 67</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <Mail className="mt-0.5 h-6 w-6 flex-shrink-0 text-blue-600" />
                  <div>
                    <h3 className="font-bold">Email</h3>
                    <p className="text-gray-500">info@neurocardio.uz</p>
                    <p className="text-gray-500">support@neurocardio.uz</p>
                  </div>
                </div>
              </div>
              <div className="space-y-2">
                <h3 className="font-bold">Ish vaqti</h3>
                <div className="grid gap-2">
                  <div className="flex justify-between">
                    <span>Dushanba - Juma</span>
                    <span>8:00 - 20:00</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Shanba</span>
                    <span>9:00 - 18:00</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Yakshanba</span>
                    <span>Dam olish kuni</span>
                  </div>
                </div>
              </div>
              <div className="aspect-video overflow-hidden rounded-xl">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2996.0451069433876!2d69.2792!3d41.3123!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDHCsDE4JzQ0LjMiTiA2OcKwMTYnNDUuMSJF!5e0!3m2!1sen!2s!4v1620000000000!5m2!1sen!2s"
                  width="600"
                  height="450"
                  style={{ border: 0, width: "100%", height: "100%" }}
                  allowFullScreen={true}
                  loading="lazy"
                ></iframe>
              </div>
            </div>
            <div>
              {isSubmitted ? (
                <Card className="border-blue-100 shadow-md">
                  <CardContent className="pt-6 flex flex-col items-center justify-center space-y-4 text-center">
                    <CheckCircle className="h-16 w-16 text-green-500" />
                    <div className="space-y-2">
                      <h3 className="text-2xl font-bold text-blue-700">Xabar yuborildi</h3>
                      <p className="text-gray-500">
                        Sizning xabaringiz muvaffaqiyatli yuborildi. Biz tez orada siz bilan bog'lanamiz.
                      </p>
                    </div>
                    <Button onClick={() => setIsSubmitted(false)} className="mt-4 bg-blue-600 hover:bg-blue-700">
                      Yangi xabar yuborish
                    </Button>
                  </CardContent>
                </Card>
              ) : (
                <Card className="border-blue-100 shadow-md">
                  <CardHeader>
                    <CardTitle className="text-blue-700">Xabar yuborish</CardTitle>
                    <CardDescription>Savollaringiz yoki takliflaringiz bo'lsa, bizga xabar yuboring</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Form {...form}>
                      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                        <FormField
                          control={form.control}
                          name="name"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Ism</FormLabel>
                              <FormControl>
                                <Input placeholder="Ismingizni kiriting" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="email"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Email</FormLabel>
                              <FormControl>
                                <Input placeholder="Email manzilingizni kiriting" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="phone"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Telefon</FormLabel>
                              <FormControl>
                                <Input placeholder="+998 XX XXX XX XX" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <FormField
                          control={form.control}
                          name="message"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Xabar</FormLabel>
                              <FormControl>
                                <Textarea placeholder="Xabaringizni kiriting" className="resize-none" {...field} />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                        <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700">
                          Yuborish
                        </Button>
                      </form>
                    </Form>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

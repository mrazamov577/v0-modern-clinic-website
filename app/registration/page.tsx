"use client"

import { useState } from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Textarea } from "@/components/ui/textarea"
import { toast } from "@/components/ui/use-toast"
import { CalendarIcon, CheckCircle } from "lucide-react"
import { format } from "date-fns"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

const formSchema = z.object({
  fullName: z.string().min(3, {
    message: "Ism va familiya kamida 3 ta belgidan iborat bo'lishi kerak",
  }),
  phone: z.string().min(9, {
    message: "Telefon raqami kamida 9 ta raqamdan iborat bo'lishi kerak",
  }),
  email: z.string().email({
    message: "Noto'g'ri email format",
  }),
  birthDate: z.date({
    required_error: "Tug'ilgan sanani tanlang",
  }),
  department: z.string({
    required_error: "Bo'limni tanlang",
  }),
  doctor: z.string({
    required_error: "Shifokorni tanlang",
  }),
  appointmentDate: z.date({
    required_error: "Qabul sanasini tanlang",
  }),
  symptoms: z.string().min(10, {
    message: "Shikoyatlar kamida 10 ta belgidan iborat bo'lishi kerak",
  }),
})

export default function RegistrationPage() {
  const [isSubmitted, setIsSubmitted] = useState(false)

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: "",
      phone: "",
      email: "",
      symptoms: "",
    },
  })

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values)
    setIsSubmitted(true)
    toast({
      title: "Ro'yxatdan o'tish muvaffaqiyatli yakunlandi",
      description: "Siz bilan tez orada bog'lanamiz",
    })
  }

  if (isSubmitted) {
    return (
      <div className="flex flex-col min-h-screen">
        <section className="w-full py-12 md:py-24 lg:py-32 bg-gradient-to-b from-blue-50 to-white">
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <CheckCircle className="h-16 w-16 text-green-500" />
              <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl text-blue-700">
                Ro'yxatdan o'tish muvaffaqiyatli yakunlandi
              </h1>
              <p className="max-w-[600px] text-gray-500 md:text-xl">
                Sizning so'rovingiz qabul qilindi. Bizning operatorlarimiz tez orada siz bilan bog'lanishadi va qabul
                vaqtini tasdiqlashadi.
              </p>
              <Button onClick={() => setIsSubmitted(false)} className="mt-4 bg-blue-600 hover:bg-blue-700">
                Yangi ro'yxatdan o'tish
              </Button>
            </div>
          </div>
        </section>
      </div>
    )
  }

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-gradient-to-b from-blue-50 to-white">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none text-blue-700">
                Onlayn ro'yxatdan o'tish
              </h1>
              <p className="max-w-[900px] text-gray-500 md:text-xl">
                Quyidagi formani to'ldiring va biz siz bilan bog'lanamiz
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Registration Form */}
      <section className="w-full py-12 md:py-24 lg:py-32">
        <div className="container px-4 md:px-6">
          <div className="mx-auto max-w-3xl">
            <Card className="border-blue-100 shadow-md">
              <CardHeader>
                <CardTitle className="text-blue-700">Ro'yxatdan o'tish formasi</CardTitle>
                <CardDescription>Quyidagi formani to'ldiring va biz siz bilan bog'lanamiz</CardDescription>
              </CardHeader>
              <CardContent>
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <div className="grid gap-4 md:grid-cols-2">
                      <FormField
                        control={form.control}
                        name="fullName"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Ism va familiya</FormLabel>
                            <FormControl>
                              <Input placeholder="Ism va familiyangizni kiriting" {...field} />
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
                            <FormLabel>Telefon raqami</FormLabel>
                            <FormControl>
                              <Input placeholder="+998 XX XXX XX XX" {...field} />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    <div className="grid gap-4 md:grid-cols-2">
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
                        name="birthDate"
                        render={({ field }) => (
                          <FormItem className="flex flex-col">
                            <FormLabel>Tug'ilgan sana</FormLabel>
                            <Popover>
                              <PopoverTrigger asChild>
                                <FormControl>
                                  <Button
                                    variant={"outline"}
                                    className={`w-full pl-3 text-left font-normal ${!field.value && "text-muted-foreground"}`}
                                  >
                                    {field.value ? format(field.value, "PPP") : <span>Sanani tanlang</span>}
                                    <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                                  </Button>
                                </FormControl>
                              </PopoverTrigger>
                              <PopoverContent className="w-auto p-0" align="start">
                                <Calendar
                                  mode="single"
                                  selected={field.value}
                                  onSelect={field.onChange}
                                  disabled={(date) => date > new Date() || date < new Date("1900-01-01")}
                                  initialFocus
                                />
                              </PopoverContent>
                            </Popover>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    <div className="grid gap-4 md:grid-cols-2">
                      <FormField
                        control={form.control}
                        name="department"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Bo'lim</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue placeholder="Bo'limni tanlang" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="cardiology">Kardiologiya</SelectItem>
                                <SelectItem value="neurology">Nevrologiya</SelectItem>
                                <SelectItem value="diagnostics">Diagnostika</SelectItem>
                                <SelectItem value="physiotherapy">Fizioterapiya</SelectItem>
                                <SelectItem value="laboratory">Laboratoriya</SelectItem>
                                <SelectItem value="massage">Massaj</SelectItem>
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <FormField
                        control={form.control}
                        name="doctor"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Shifokor</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger>
                                  <SelectValue placeholder="Shifokorni tanlang" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="dr-azizov">Dr. Azizov Bobur</SelectItem>
                                <SelectItem value="dr-karimova">Dr. Karimova Nilufar</SelectItem>
                                <SelectItem value="dr-rahimov">Dr. Rahimov Jasur</SelectItem>
                                <SelectItem value="dr-aliyeva">Dr. Aliyeva Zarina</SelectItem>
                                <SelectItem value="dr-umarov">Dr. Umarov Sardor</SelectItem>
                                <SelectItem value="dr-saidova">Dr. Saidova Malika</SelectItem>
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                    </div>
                    <FormField
                      control={form.control}
                      name="appointmentDate"
                      render={({ field }) => (
                        <FormItem className="flex flex-col">
                          <FormLabel>Qabul sanasi</FormLabel>
                          <Popover>
                            <PopoverTrigger asChild>
                              <FormControl>
                                <Button
                                  variant={"outline"}
                                  className={`w-full pl-3 text-left font-normal ${!field.value && "text-muted-foreground"}`}
                                >
                                  {field.value ? format(field.value, "PPP") : <span>Sanani tanlang</span>}
                                  <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                                </Button>
                              </FormControl>
                            </PopoverTrigger>
                            <PopoverContent className="w-auto p-0" align="start">
                              <Calendar
                                mode="single"
                                selected={field.value}
                                onSelect={field.onChange}
                                disabled={(date) =>
                                  date < new Date() || date > new Date(new Date().setMonth(new Date().getMonth() + 2))
                                }
                                initialFocus
                              />
                            </PopoverContent>
                          </Popover>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="symptoms"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Shikoyatlar</FormLabel>
                          <FormControl>
                            <Textarea
                              placeholder="Shikoyatlaringizni batafsil yozing"
                              className="resize-none"
                              {...field}
                            />
                          </FormControl>
                          <FormDescription>
                            Shikoyatlaringizni batafsil yozing, bu shifokorga to'g'ri tashxis qo'yishga yordam beradi.
                          </FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700">
                      Ro'yxatdan o'tish
                    </Button>
                  </form>
                </Form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  )
}

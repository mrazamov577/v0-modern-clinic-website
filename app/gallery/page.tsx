import Image from "next/image"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function GalleryPage() {
  const galleryImages = {
    clinic: [
      { src: "/placeholder.svg?height=400&width=600", alt: "Klinika binosi", width: 600, height: 400 },
      { src: "/placeholder.svg?height=400&width=600", alt: "Qabulxona", width: 600, height: 400 },
      { src: "/placeholder.svg?height=400&width=600", alt: "Davolash xonasi", width: 600, height: 400 },
      { src: "/placeholder.svg?height=400&width=600", alt: "Diagnostika xonasi", width: 600, height: 400 },
      { src: "/placeholder.svg?height=400&width=600", alt: "Laboratoriya", width: 600, height: 400 },
      { src: "/placeholder.svg?height=400&width=600", alt: "Fizioterapiya xonasi", width: 600, height: 400 },
    ],
    equipment: [
      { src: "/placeholder.svg?height=400&width=600", alt: "MRT apparati", width: 600, height: 400 },
      { src: "/placeholder.svg?height=400&width=600", alt: "KT apparati", width: 600, height: 400 },
      { src: "/placeholder.svg?height=400&width=600", alt: "Ultratovush apparati", width: 600, height: 400 },
      { src: "/placeholder.svg?height=400&width=600", alt: "EKG apparati", width: 600, height: 400 },
      { src: "/placeholder.svg?height=400&width=600", alt: "Laboratoriya uskunalari", width: 600, height: 400 },
      { src: "/placeholder.svg?height=400&width=600", alt: "Fizioterapiya uskunalari", width: 600, height: 400 },
    ],
    team: [
      { src: "/placeholder.svg?height=400&width=600", alt: "Shifokorlar jamoasi", width: 600, height: 400 },
      { src: "/placeholder.svg?height=400&width=600", alt: "Hamshiralar jamoasi", width: 600, height: 400 },
      { src: "/placeholder.svg?height=400&width=600", alt: "Laborantlar jamoasi", width: 600, height: 400 },
      { src: "/placeholder.svg?height=400&width=600", alt: "Administratsiya", width: 600, height: 400 },
      { src: "/placeholder.svg?height=400&width=600", alt: "Qabulxona xodimlari", width: 600, height: 400 },
      { src: "/placeholder.svg?height=400&width=600", alt: "Jamoaviy surat", width: 600, height: 400 },
    ],
  }

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-gradient-to-b from-blue-50 to-white">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center justify-center space-y-4 text-center">
            <div className="space-y-2">
              <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none text-blue-700">
                Galereya
              </h1>
              <p className="max-w-[900px] text-gray-500 md:text-xl">
                Neuro Cardio Med Clinic klinikasi, uskunalari va jamoasi bilan tanishing
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="w-full py-12 md:py-24 lg:py-32">
        <div className="container px-4 md:px-6">
          <Tabs defaultValue="clinic" className="w-full">
            <div className="flex justify-center mb-8">
              <TabsList>
                <TabsTrigger value="clinic" className="text-sm sm:text-base">
                  Klinika
                </TabsTrigger>
                <TabsTrigger value="equipment" className="text-sm sm:text-base">
                  Uskunalar
                </TabsTrigger>
                <TabsTrigger value="team" className="text-sm sm:text-base">
                  Jamoa
                </TabsTrigger>
              </TabsList>
            </div>
            <TabsContent value="clinic">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {galleryImages.clinic.map((image, index) => (
                  <div key={index} className="overflow-hidden rounded-lg shadow-md hover:shadow-lg transition-shadow">
                    <Image
                      src={image.src || "/placeholder.svg"}
                      width={image.width}
                      height={image.height}
                      alt={image.alt}
                      className="w-full h-auto object-cover aspect-video"
                    />
                  </div>
                ))}
              </div>
            </TabsContent>
            <TabsContent value="equipment">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {galleryImages.equipment.map((image, index) => (
                  <div key={index} className="overflow-hidden rounded-lg shadow-md hover:shadow-lg transition-shadow">
                    <Image
                      src={image.src || "/placeholder.svg"}
                      width={image.width}
                      height={image.height}
                      alt={image.alt}
                      className="w-full h-auto object-cover aspect-video"
                    />
                  </div>
                ))}
              </div>
            </TabsContent>
            <TabsContent value="team">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {galleryImages.team.map((image, index) => (
                  <div key={index} className="overflow-hidden rounded-lg shadow-md hover:shadow-lg transition-shadow">
                    <Image
                      src={image.src || "/placeholder.svg"}
                      width={image.width}
                      height={image.height}
                      alt={image.alt}
                      className="w-full h-auto object-cover aspect-video"
                    />
                  </div>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>
    </div>
  )
}

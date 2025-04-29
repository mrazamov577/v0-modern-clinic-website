import Link from "next/link"
import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone, Twitter } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-blue-700 text-white">
      <div className="container px-4 py-12 md:px-6 md:py-16 lg:py-20">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <h3 className="text-xl font-bold">Neuro Cardio Med</h3>
            <p className="text-blue-100">
              Sog'lom hayot uchun professional tibbiy xizmatlar. Yuqori malakali shifokorlar va zamonaviy uskunalar
              bilan sizning sog'ligingiz bizning ustuvorligimiz.
            </p>
            <div className="flex space-x-4">
              <Link href="#" className="text-blue-100 hover:text-white">
                <Facebook className="h-5 w-5" />
                <span className="sr-only">Facebook</span>
              </Link>
              <Link href="#" className="text-blue-100 hover:text-white">
                <Instagram className="h-5 w-5" />
                <span className="sr-only">Instagram</span>
              </Link>
              <Link href="#" className="text-blue-100 hover:text-white">
                <Twitter className="h-5 w-5" />
                <span className="sr-only">Twitter</span>
              </Link>
              <Link href="#" className="text-blue-100 hover:text-white">
                <Linkedin className="h-5 w-5" />
                <span className="sr-only">LinkedIn</span>
              </Link>
            </div>
          </div>
          <div className="space-y-4">
            <h3 className="text-xl font-bold">Xizmatlar</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/services#cardiology" className="text-blue-100 hover:text-white">
                  Kardiologiya
                </Link>
              </li>
              <li>
                <Link href="/services#neurology" className="text-blue-100 hover:text-white">
                  Nevrologiya
                </Link>
              </li>
              <li>
                <Link href="/services#diagnostics" className="text-blue-100 hover:text-white">
                  Diagnostika
                </Link>
              </li>
              <li>
                <Link href="/services#physiotherapy" className="text-blue-100 hover:text-white">
                  Fizioterapiya
                </Link>
              </li>
              <li>
                <Link href="/services#massage" className="text-blue-100 hover:text-white">
                  Massaj
                </Link>
              </li>
              <li>
                <Link href="/services#laboratory" className="text-blue-100 hover:text-white">
                  Laboratoriya tahlillari
                </Link>
              </li>
            </ul>
          </div>
          <div className="space-y-4">
            <h3 className="text-xl font-bold">Foydali havolalar</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-blue-100 hover:text-white">
                  Bosh sahifa
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-blue-100 hover:text-white">
                  Biz haqimizda
                </Link>
              </li>
              <li>
                <Link href="/doctors" className="text-blue-100 hover:text-white">
                  Shifokorlarimiz
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="text-blue-100 hover:text-white">
                  Galereya
                </Link>
              </li>
              <li>
                <Link href="/registration" className="text-blue-100 hover:text-white">
                  Ro'yxatdan o'tish
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-blue-100 hover:text-white">
                  Bog'lanish
                </Link>
              </li>
            </ul>
          </div>
          <div className="space-y-4">
            <h3 className="text-xl font-bold">Bog'lanish</h3>
            <ul className="space-y-2">
              <li className="flex items-start space-x-2">
                <MapPin className="mt-0.5 h-5 w-5 flex-shrink-0 text-blue-100" />
                <span className="text-blue-100">123 Toshkent shahri, Amir Temur ko'chasi, 45-uy</span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone className="h-5 w-5 flex-shrink-0 text-blue-100" />
                <Link href="tel:+998712345678" className="text-blue-100 hover:text-white">
                  +998 71 234 56 78
                </Link>
              </li>
              <li className="flex items-center space-x-2">
                <Mail className="h-5 w-5 flex-shrink-0 text-blue-100" />
                <Link href="mailto:info@neurocardio.uz" className="text-blue-100 hover:text-white">
                  info@neurocardio.uz
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-12 border-t border-blue-600 pt-8 text-center text-blue-100">
          <p>&copy; {new Date().getFullYear()} Neuro Cardio Med Clinic. Barcha huquqlar himoyalangan.</p>
        </div>
      </div>
    </footer>
  )
}

"use client"
import Link from "next/link"
import { Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center gap-2">
          <Link href="/" className="font-bold text-xl text-blue-700">
            Neuro Cardio Med
          </Link>
        </div>

        <NavigationMenu className="hidden md:flex">
          <NavigationMenuList>
            <NavigationMenuItem>
              <Link href="/" legacyBehavior passHref>
                <NavigationMenuLink className={navigationMenuTriggerStyle()}>Bosh sahifa</NavigationMenuLink>
              </Link>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <Link href="/about" legacyBehavior passHref>
                <NavigationMenuLink className={navigationMenuTriggerStyle()}>Biz haqimizda</NavigationMenuLink>
              </Link>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <Link href="/doctors" legacyBehavior passHref>
                <NavigationMenuLink className={navigationMenuTriggerStyle()}>Shifokorlarimiz</NavigationMenuLink>
              </Link>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <NavigationMenuTrigger>Xizmatlar</NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px]">
                  <li>
                    <NavigationMenuLink asChild>
                      <Link
                        href="/services#cardiology"
                        className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-blue-50 hover:text-blue-700 focus:bg-blue-50 focus:text-blue-700"
                      >
                        <div className="text-sm font-medium leading-none">Kardiologiya</div>
                        <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                          Yurak va qon tomir kasalliklari diagnostikasi va davolash
                        </p>
                      </Link>
                    </NavigationMenuLink>
                  </li>
                  <li>
                    <NavigationMenuLink asChild>
                      <Link
                        href="/services#neurology"
                        className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-blue-50 hover:text-blue-700 focus:bg-blue-50 focus:text-blue-700"
                      >
                        <div className="text-sm font-medium leading-none">Nevrologiya</div>
                        <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                          Asab tizimi kasalliklari diagnostikasi va davolash
                        </p>
                      </Link>
                    </NavigationMenuLink>
                  </li>
                  <li>
                    <NavigationMenuLink asChild>
                      <Link
                        href="/services#diagnostics"
                        className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-blue-50 hover:text-blue-700 focus:bg-blue-50 focus:text-blue-700"
                      >
                        <div className="text-sm font-medium leading-none">Diagnostika</div>
                        <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                          Zamonaviy uskunalar yordamida to'liq diagnostika
                        </p>
                      </Link>
                    </NavigationMenuLink>
                  </li>
                  <li>
                    <NavigationMenuLink asChild>
                      <Link
                        href="/services#physiotherapy"
                        className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-blue-50 hover:text-blue-700 focus:bg-blue-50 focus:text-blue-700"
                      >
                        <div className="text-sm font-medium leading-none">Fizioterapiya</div>
                        <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                          Zamonaviy fizioterapiya usullari bilan davolash
                        </p>
                      </Link>
                    </NavigationMenuLink>
                  </li>
                  <li>
                    <NavigationMenuLink asChild>
                      <Link
                        href="/services#massage"
                        className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-blue-50 hover:text-blue-700 focus:bg-blue-50 focus:text-blue-700"
                      >
                        <div className="text-sm font-medium leading-none">Massaj</div>
                        <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                          Professional massaj xizmatlari
                        </p>
                      </Link>
                    </NavigationMenuLink>
                  </li>
                  <li>
                    <NavigationMenuLink asChild>
                      <Link
                        href="/services#laboratory"
                        className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-blue-50 hover:text-blue-700 focus:bg-blue-50 focus:text-blue-700"
                      >
                        <div className="text-sm font-medium leading-none">Laboratoriya</div>
                        <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                          Aniq va tezkor laboratoriya tahlillari
                        </p>
                      </Link>
                    </NavigationMenuLink>
                  </li>
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <Link href="/gallery" legacyBehavior passHref>
                <NavigationMenuLink className={navigationMenuTriggerStyle()}>Galereya</NavigationMenuLink>
              </Link>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <Link href="/contact" legacyBehavior passHref>
                <NavigationMenuLink className={navigationMenuTriggerStyle()}>Bog'lanish</NavigationMenuLink>
              </Link>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>

        <div className="hidden md:flex">
          <Link href="/registration">
            <Button className="bg-blue-600 hover:bg-blue-700">Ro'yxatdan o'tish</Button>
          </Link>
        </div>

        <Sheet>
          <SheetTrigger asChild className="md:hidden">
            <Button variant="outline" size="icon">
              <Menu className="h-5 w-5" />
              <span className="sr-only">Menu ochish</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="right">
            <nav className="grid gap-6 text-lg font-medium">
              <Link href="/" className="hover:text-blue-700 transition-colors">
                Bosh sahifa
              </Link>
              <Link href="/about" className="hover:text-blue-700 transition-colors">
                Biz haqimizda
              </Link>
              <Link href="/doctors" className="hover:text-blue-700 transition-colors">
                Shifokorlarimiz
              </Link>
              <Link href="/services" className="hover:text-blue-700 transition-colors">
                Xizmatlar
              </Link>
              <Link href="/gallery" className="hover:text-blue-700 transition-colors">
                Galereya
              </Link>
              <Link href="/contact" className="hover:text-blue-700 transition-colors">
                Bog'lanish
              </Link>
              <Link href="/registration">
                <Button className="w-full bg-blue-600 hover:bg-blue-700">Ro'yxatdan o'tish</Button>
              </Link>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  )
}

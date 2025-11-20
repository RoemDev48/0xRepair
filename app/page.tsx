import Link from "next/link"
import Image from "next/image"
import {
  ArrowRight,
  Smartphone,
  Laptop,
  Cpu,
  Wrench,
  ShieldCheck,
  Zap,
  MessageCircle,
  Lightbulb,
  ClipboardList,
} from "lucide-react"

export default function Home() {
  const whatsappMessage = encodeURIComponent("Hola 0xRepair, necesito consultar por una reparación.")
  const whatsappLink = `https://wa.me/3518611479?text=${whatsappMessage}` // Replace with actual number

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-purple-500/30">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 border-b border-white/10 bg-background/80 backdrop-blur-md">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-2 font-mono text-xl font-bold tracking-tighter hover:opacity-80 transition-opacity"
          >
            <Image src="/logo.png" alt="0xRepair Logo" width={40} height={40} className="h-10 w-auto" />
            <span className="hidden sm:inline-block">0xRepair</span>
          </Link>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
            <Link href="#servicios" className="hover:text-white transition-colors">
              Servicios
            </Link>
            <Link href="#proceso" className="hover:text-white transition-colors">
              Proceso
            </Link>
            <Link href="#garantia" className="hover:text-white transition-colors">
              Garantía
            </Link>
          </div>
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white text-black px-4 py-2 rounded-full text-sm font-medium hover:bg-gray-200 transition-colors flex items-center gap-2"
          >
            <MessageCircle className="w-4 h-4" />
            Contactar
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
        <div className="absolute inset-0 bg-grid-white [mask-image:linear-gradient(0deg,transparent,black)] pointer-events-none opacity-20"></div>
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-purple-600/20 blur-[100px] rounded-full pointer-events-none"></div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <div className="inline-flex items-center rounded-full border border-purple-500/30 bg-purple-500/10 px-3 py-1 text-sm text-purple-200 backdrop-blur-sm">
              <span className="flex h-2 w-2 rounded-full bg-purple-500 mr-2 animate-pulse"></span>
              Servicio técnico especializado activo
            </div>

            <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-balance bg-clip-text text-transparent bg-gradient-to-b from-white to-white/50">
              Reparación de hardware <br />
              <span className="text-white">al nivel del código.</span>
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto text-balance leading-relaxed">
              Diagnóstico preciso y reparaciones avanzadas para tus dispositivos Apple, Android y PC. Recuperamos lo que
              otros dan por perdido.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="h-12 px-8 rounded-full bg-white text-black font-medium flex items-center gap-2 hover:bg-gray-200 transition-all hover:scale-105 active:scale-95"
              >
                Solicitar Presupuesto
                <ArrowRight className="w-4 h-4" />
              </a>
              <Link
                href="#servicios"
                className="h-12 px-8 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 font-medium flex items-center gap-2 transition-all"
              >
                Ver Servicios
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Grid */}
      <section className="border-y border-white/10 bg-black/50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 divide-x divide-white/10 border-x border-white/10">
            <div className="p-8 text-center">
              <div className="text-3xl md:text-4xl font-bold text-white mb-1">24hs</div>
              <div className="text-sm text-muted-foreground">Tiempo promedio</div>
            </div>
            <div className="p-8 text-center">
              <div className="text-3xl md:text-4xl font-bold text-white mb-1">+5k</div>
              <div className="text-sm text-muted-foreground">Dispositivos reparados</div>
            </div>
            <div className="p-8 text-center">
              <div className="text-3xl md:text-4xl font-bold text-white mb-1">30</div>
              <div className="text-sm text-muted-foreground">Días de garantía</div>
            </div>
            <div className="p-8 text-center">
              <div className="text-3xl md:text-4xl font-bold text-white mb-1">100%</div>
              <div className="text-sm text-muted-foreground">Datos seguros</div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="servicios" className="py-24 md:py-32 relative">
        <div className="container mx-auto px-4">
          <div className="mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Soluciones Integrales</h2>
            <p className="text-muted-foreground text-lg max-w-xl">
              Diagnóstico preciso y reparaciones avanzadas. Utilizamos repuestos de calidad y herramientas de precisión.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
            {/* Card 1: Smartphones */}
            <div className="group relative overflow-hidden rounded-xl border border-white/10 bg-white/5 p-8 hover:border-purple-500/50 transition-colors md:col-span-2">
              <div className="absolute top-0 right-0 p-8 opacity-20 group-hover:opacity-40 transition-opacity text-purple-500">
                <Smartphone className="w-32 h-32" />
              </div>
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-lg bg-purple-500/20 flex items-center justify-center mb-6 text-purple-400">
                  <Smartphone className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold mb-2">Smartphones & Tablets</h3>
                <p className="text-muted-foreground max-w-md mb-6">
                  Reparación de pantallas, baterías, puertos de carga y cámaras. Trabajamos todas las gamas de iPhone y
                  Android.
                </p>
                <ul className="grid grid-cols-2 gap-2 text-sm text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <div className="w-1 h-1 bg-purple-500 rounded-full"></div>Cambio de Módulo
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1 h-1 bg-purple-500 rounded-full"></div>Batería Original
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1 h-1 bg-purple-500 rounded-full"></div>Pin de Carga
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-1 h-1 bg-purple-500 rounded-full"></div>Recuperación de Agua
                  </li>
                </ul>
              </div>
            </div>

            {/* Card 2: Laptops */}
            <div className="group relative overflow-hidden rounded-xl border border-white/10 bg-white/5 p-8 hover:border-blue-500/50 transition-colors">
              <div className="absolute top-0 right-0 p-8 opacity-20 group-hover:opacity-40 transition-opacity text-blue-500">
                <Laptop className="w-32 h-32" />
              </div>
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-lg bg-blue-500/20 flex items-center justify-center mb-6 text-blue-400">
                  <Laptop className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold mb-2">Computadoras</h3>
                <p className="text-muted-foreground mb-6">
                  Optimización, limpieza y reparación de hardware para MacBooks, Notebooks y PCs de escritorio.
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="px-2 py-1 rounded-md bg-white/5 border border-white/10 text-xs">SSD Upgrade</span>
                  <span className="px-2 py-1 rounded-md bg-white/5 border border-white/10 text-xs">Pasta Térmica</span>
                  <span className="px-2 py-1 rounded-md bg-white/5 border border-white/10 text-xs">Armado de PC</span>
                </div>
              </div>
            </div>

            {/* Card 3: Advisory */}
            <div className="group relative overflow-hidden rounded-xl border border-white/10 bg-white/5 p-8 hover:border-red-500/50 transition-colors">
              <div className="absolute top-0 right-0 p-8 opacity-20 group-hover:opacity-40 transition-opacity text-red-500">
                <Lightbulb className="w-32 h-32" />
              </div>
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-lg bg-red-500/20 flex items-center justify-center mb-6 text-red-400">
                  <Lightbulb className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold mb-2">Asesoría Técnica</h3>
                <p className="text-muted-foreground mb-6">
                  Consultoría experta en software y hardware. Te ayudamos a elegir y optimizar tus equipos.
                </p>
              </div>
            </div>

            {/* Card 4: Software & Data */}
            <div className="group relative overflow-hidden rounded-xl border border-white/10 bg-white/5 p-8 hover:border-white/20 transition-colors md:col-span-2">
              <div className="absolute top-0 right-0 p-8 opacity-20 group-hover:opacity-40 transition-opacity">
                <Wrench className="w-32 h-32" />
              </div>
              <div className="relative z-10">
                <div className="w-12 h-12 rounded-lg bg-white/10 flex items-center justify-center mb-6 text-white">
                  <Wrench className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold mb-2">Mantenimiento & Software</h3>
                <p className="text-muted-foreground max-w-md mb-6">
                  Limpieza profunda, instalación de sistemas operativos, eliminación de virus y recuperación de datos
                  perdidos.
                </p>
                <div className="h-1 w-full bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full bg-white w-3/4"></div>
                </div>
                <div className="mt-2 text-xs text-muted-foreground flex justify-between">
                  <span>Optimización de sistema</span>
                  <span>+300% Velocidad</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section id="proceso" className="py-24 border-t border-white/10 bg-neutral-950/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">¿Cómo trabajamos?</h2>
            <p className="text-muted-foreground">Un proceso simple y transparente.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {/* Connecting Line (Desktop) */}
            <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-0.5 bg-gradient-to-r from-purple-500/0 via-purple-500/50 to-purple-500/0"></div>

            <div className="relative flex flex-col items-center text-center space-y-4">
              <div className="w-24 h-24 rounded-full bg-neutral-900 border border-white/10 flex items-center justify-center z-10 relative group hover:border-purple-500 transition-colors">
                <MessageCircle className="w-10 h-10 text-muted-foreground group-hover:text-purple-500 transition-colors" />
                <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-purple-600 flex items-center justify-center text-white font-bold text-sm">
                  1
                </div>
              </div>
              <h3 className="text-xl font-bold">Contacto</h3>
              <p className="text-muted-foreground text-sm max-w-xs">
                Nos escribís por WhatsApp contándonos el problema de tu equipo.
              </p>
            </div>

            <div className="relative flex flex-col items-center text-center space-y-4">
              <div className="w-24 h-24 rounded-full bg-neutral-900 border border-white/10 flex items-center justify-center z-10 relative group hover:border-blue-500 transition-colors">
                <ClipboardList className="w-10 h-10 text-muted-foreground group-hover:text-blue-500 transition-colors" />
                <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold text-sm">
                  2
                </div>
              </div>
              <h3 className="text-xl font-bold">Diagnóstico</h3>
              <p className="text-muted-foreground text-sm max-w-xs">
                Revisamos el equipo y te pasamos un presupuesto detallado.
              </p>
            </div>

            <div className="relative flex flex-col items-center text-center space-y-4">
              <div className="w-24 h-24 rounded-full bg-neutral-900 border border-white/10 flex items-center justify-center z-10 relative group hover:border-red-500 transition-colors">
                <Zap className="w-10 h-10 text-muted-foreground group-hover:text-red-500 transition-colors" />
                <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-red-600 flex items-center justify-center text-white font-bold text-sm">
                  3
                </div>
              </div>
              <h3 className="text-xl font-bold">Reparación</h3>
              <p className="text-muted-foreground text-sm max-w-xs">
                Reparamos tu equipo y te lo entregamos con garantía escrita.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features / Why Us */}
      <section id="garantia" className="py-24 border-t border-white/10 bg-neutral-950">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="space-y-4">
              <div className="w-10 h-10 rounded-full bg-purple-500/10 flex items-center justify-center text-purple-500">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold">Garantía Escrita</h3>
              <p className="text-muted-foreground leading-relaxed">
                Todas nuestras reparaciones cuentan con 30 días de garantía sobre el trabajo realizado y los repuestos
                utilizados.
              </p>
            </div>
            <div className="space-y-4">
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white">
                <Zap className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold">Reparaciones Express</h3>
              <p className="text-muted-foreground leading-relaxed">
                Sabemos que tu tiempo vale. El 80% de las reparaciones de pantalla y batería se realizan en menos de 2
                horas.
              </p>
            </div>
            <div className="space-y-4">
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white">
                <Cpu className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold">Laboratorio Propio</h3>
              <p className="text-muted-foreground leading-relaxed">
                No tercerizamos. Contamos con equipamiento de última generación para diagnósticos precisos y seguros.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-black to-neutral-900"></div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <h2 className="text-4xl md:text-6xl font-bold mb-8 tracking-tight">
            ¿Tu dispositivo falló? <br />
            <span className="text-muted-foreground">Nosotros lo revivimos.</span>
          </h2>
          <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
            Recibí un presupuesto sin cargo en minutos. Envíanos un mensaje con el modelo y la falla.
          </p>
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-14 px-8 rounded-full bg-white text-black font-bold text-lg items-center gap-3 hover:bg-gray-200 transition-all hover:scale-105 shadow-[0_0_40px_-10px_rgba(255,255,255,0.3)]"
          >
            <MessageCircle className="w-6 h-6" />
            Consultar por WhatsApp
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-12 bg-black text-sm">
        <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2 font-mono font-bold text-muted-foreground">
            <div className="w-6 h-6 bg-white/10 text-white flex items-center justify-center rounded-sm text-xs">0x</div>
            0xRepair
          </div>
          <div className="text-muted-foreground">
            &copy; {new Date().getFullYear()} 0xRepair. Todos los derechos reservados.
          </div>
          <div className="flex gap-6 text-muted-foreground">
            <Link href="https://www.instagram.com/0xrepair/" className="hover:text-white transition-colors">
              Instagram
            </Link>
            {/* <Link href="/" className="hover:text-white transition-colors">
              Facebook
            </Link> */}
            {/* <Link href="/" className="hover:text-white transition-colors">
              Ubicación
            </Link> */}
          </div>
        </div>
      </footer>
    </div>
  )
}

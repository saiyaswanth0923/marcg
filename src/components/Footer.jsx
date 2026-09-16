import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer
      className="relative overflow-hidden border-t border-slate-800 py-12 text-white shadow-inner shadow-slate-900/40"
      style={{ backgroundImage: 'url(/images/istockphoto-1570132128-612x612.jpg)', backgroundSize: 'cover', backgroundPosition: 'center' }}
    >
      <div className="max-w-7xl mx-auto px-6 grid gap-8 lg:grid-cols-[auto_1fr] items-start">
        <div className="flex items-start gap-4">
          <div className="h-20 w-20 overflow-hidden rounded-xl border border-white/20 bg-white/10">
            <Image
              src="/images/marcg.jpeg"
              alt="MARCG logo"
              className="h-full w-full object-cover"
              width={80}
              height={80}
            />
          </div>
          <div>
            <h3 className="text-2xl font-bold text-cyan-200">MARCG Drones</h3>
            <p className="mt-2 text-slate-200 max-w-md">
              MARCG Drones & Innovations Pvt Ltd is a technology-driven company specializing in UAV manufacturing, aerial inspections, thermography, mapping, surveying and industrial drone solutions.
            </p>
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-[auto_1fr] text-slate-300">
          <div className="space-y-2">
            <h4 className="text-sm uppercase tracking-[0.2em] text-slate-400">Quick Links</h4>
            <div className="flex flex-col gap-2">
              <Link href="/" className="footer-link">
                Home
              </Link>
              <Link href="/#services" className="footer-link">
                Services
              </Link>
              <Link href="/#products" className="footer-link">
                Products
              </Link>
              <Link href="/#projects" className="footer-link">
                Projects
              </Link>
              <Link href="/#contact" className="footer-link">
                Contact
              </Link>
            </div>
          </div>

          <div className="space-y-2">
            <h4 className="text-sm uppercase tracking-[0.2em] text-slate-400">Contact</h4>
            <p>📧 info@marcgdrones.com</p>
            <p>📞 +91 XXXXX XXXXX</p>
            <p>📍 Andhra Pradesh, India</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

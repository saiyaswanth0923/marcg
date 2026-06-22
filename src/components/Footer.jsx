export default function Footer() {
  return (
    <footer
      className="relative overflow-hidden border-t border-slate-800 py-12 text-white shadow-inner shadow-slate-900/40"
      style={{ backgroundImage: 'url(/images/istockphoto-1570132128-612x612.jpg)', backgroundSize: 'cover', backgroundPosition: 'center' }}
    >
      <div className="max-w-7xl mx-auto px-6 grid gap-8 lg:grid-cols-[auto_1fr] items-center">
        <div className="flex items-center gap-4">
          <div className="h-20 w-20 overflow-hidden rounded-xl border border-white/20 bg-white/10">
            <img
              src="/images/marcg.jpeg"
              alt="MARCG logo"
              className="h-full w-full object-cover"
            />
          </div>
          <div>
            <h3 className="text-2xl font-bold text-cyan-200">MARCG Drones</h3>
            <p className="mt-2 text-slate-200 max-w-md">
              MARCG Drones & Innovations Pvt Ltd is a technology-driven company specializing in UAV manufacturing, aerial inspections, thermography, mapping, surveying and industrial drone solutions.
            </p>
          </div>
        </div>

        <div className="mt-6 lg:mt-0 space-y-2 text-slate-300">
          <p>📧 info@marcgdrones.com</p>
          <p>📞 +91 XXXXX XXXXX</p>
          <p>📍 Andhra Pradesh, India</p>
        </div>
      </div>
    </footer>
  );
}

import "./globals.css";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = {
  title: "MARCG Drones & Innovations Pvt. Ltd.",
  description: "Industrial Drone Solutions and UAV Technologies",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-black text-white min-h-screen flex flex-col">
        {/* Fixed Navbar */}
        <Navbar />

        {/* Main Page Content */}
        <main className="flex-1 pt-20">
          {children}
        </main>

        {/* Footer on all pages */}
        <Footer />
      </body>
    </html>
  );
}
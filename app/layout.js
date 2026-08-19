import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";

// Metadata for SEO tag optimization
export const metadata = {
  title: "Charles Benny | MCA Developer Portfolio",
  description: "Personal Portfolio of Charles Benny - MCA Student at CHRIST University, DevOps, Cloud & AI Specialist.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="h-full antialiased scroll-smooth">
      <body className="min-h-screen flex flex-col bg-[#030712] text-slate-100 selection:bg-blue-600 selection:text-white relative">
        {/* Ambient Dark Navy/Blue Background Glow Effects */}
        <div className="fixed top-0 left-1/4 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[140px] pointer-events-none -z-10"></div>
        <div className="fixed bottom-0 right-1/4 w-[600px] h-[600px] bg-cyan-600/5 rounded-full blur-[160px] pointer-events-none -z-10"></div>

        {/* Reusable Floating Navbar */}
        <Navbar />

        {/* Main page content area */}
        <main className="flex-grow">
          {children}
        </main>

        {/* Reusable Footer */}
        <Footer />
      </body>
    </html>
  );
}




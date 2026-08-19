import Link from "next/link";
import Image from "next/image";

// Home Page - Server Component by default in Next.js App Router.
// Demonstrates clean component structure and static visual presentation for CHRIST University Lab.
export default function Home() {
  return (
    <section className="relative min-h-[calc(100vh-6rem)] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 overflow-hidden">
      
      {/* Radial Blue/Cyan Background Glows */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-blue-600/10 rounded-full blur-[140px] pointer-events-none -z-10"></div>
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-cyan-500/10 rounded-full blur-[130px] pointer-events-none -z-10"></div>

      <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        
        {/* LEFT COLUMN: Hero Content & CTAs */}
        <div className="lg:col-span-7 text-center lg:text-left space-y-6">
          
          {/* Small Label Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wider text-blue-400 bg-blue-950/60 border border-blue-800/40 shadow-sm uppercase font-mono">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
            MCA STUDENT • DEVELOPER
          </div>

          {/* Visually Dominant Name Headline */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white tracking-tight uppercase leading-[1.05]">
            CHARLES <span className="bg-gradient-to-r from-blue-400 via-sky-300 to-cyan-400 bg-clip-text text-transparent">BENNY</span>
          </h1>

          {/* Subtitle */}
          <h2 className="text-lg sm:text-xl font-semibold text-slate-300 tracking-wide">
            MCA Student <span className="text-blue-400">|</span> Aspiring Software Engineer
          </h2>

          {/* Short Introduction Paragraph */}
          <p className="text-slate-300 text-sm sm:text-base max-w-xl mx-auto lg:mx-0 leading-relaxed font-normal">
            I am an MCA student at <strong className="text-white">CHRIST (Deemed to be University), Bengaluru</strong>, 
            interested in software engineering, cloud computing, DevOps and artificial intelligence.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
            <Link
              href="/projects"
              className="w-full sm:w-auto px-8 py-3.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-xl shadow-lg shadow-blue-900/50 hover:shadow-blue-600/40 transition-all duration-300 text-center flex items-center justify-center gap-2 group"
            >
              <span>View Projects</span>
              <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </Link>

            <Link
              href="/contact"
              className="w-full sm:w-auto px-8 py-3.5 text-sm font-semibold text-slate-200 bg-slate-900/80 hover:bg-slate-800 border border-slate-700/80 hover:border-blue-500/50 rounded-xl transition-all duration-300 text-center"
            >
              Contact Me
            </Link>
          </div>

          {/* Quick Academic Highlights Bar */}
          <div className="pt-6 border-t border-slate-800/80 flex flex-wrap justify-center lg:justify-start gap-6 text-slate-400 text-xs sm:text-sm font-medium">
            <div className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-400"></span>
              <span>CHRIST (Deemed to be University)</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
              <span>Bengaluru, India</span>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Square Profile Photograph */}
        <div className="lg:col-span-5 flex justify-center items-center relative pt-4 lg:pt-0">
          <div className="relative group">
            
            {/* Outer Glowing Gradient Border Accent */}
            <div className="absolute -inset-1 bg-gradient-to-tr from-blue-600 via-sky-500 to-cyan-400 rounded-3xl blur-md opacity-50 group-hover:opacity-80 transition duration-500"></div>

            {/* Square Profile Photo Container with Rounded Corners */}
            <div className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-3xl overflow-hidden border-2 border-blue-400/50 shadow-2xl shadow-blue-950/80 bg-slate-900">
              <Image
                src="/images/profile.jpg"
                alt="Charles Benny Profile Photograph"
                fill
                priority
                sizes="(max-width: 768px) 256px, 320px"
                className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
              />
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
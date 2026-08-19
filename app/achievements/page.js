// Achievements Page - Highlights certifications, leadership positions, and academic honors.
// Server Component in Next.js App Router for Lab Exercise 9 & 10.

export const metadata = {
  title: "Achievements & Certifications | Charles Benny",
  description: "Certifications, leadership roles, academic honors, and award achievements of Charles Benny.",
};

export default function AchievementsPage() {
  const certifications = [
    {
      title: "Artificial Intelligence Fundamentals",
      issuer: "IBM",
      category: "AI & Machine Learning",
      description: "Covers core artificial intelligence principles, machine learning workflows, and neural network fundamentals.",
    },
    {
      title: "DevOps Internship Certificate",
      issuer: "Techcake Cloud Innovations",
      category: "Cloud & DevOps",
      description: "Practical certification validating hands-on Linux, version control, CI/CD pipeline principles, and cloud automation.",
    },
    {
      title: "Introduction to Computer Networking",
      issuer: "Simplilearn",
      category: "Networking",
      description: "Fundamentals of TCP/IP, OSI model, IP addressing, routing protocols, and network security basics.",
    },
    {
      title: "Introduction to HTML",
      issuer: "Simplilearn",
      category: "Web Development",
      description: "Semantic HTML5 markup, web accessibility standard practices, and structured document design.",
    },
  ];

  const leadershipAndAwards = [
    {
      title: "President",
      organization: "BITBLAZE, Don Bosco College",
      type: "Leadership",
      details: "Led student IT club activities, technical workshops, hackathons, and intra-college coding competitions.",
    },
    {
      title: "Team Lead — Media & Promotions",
      organization: "Don Bosco College",
      type: "Leadership",
      details: "Headed media coverage, digital banners, public relations, and promotional campaigns for major college events.",
    },
    {
      title: "Organizer",
      organization: "Synchron, Intra-department Fest",
      type: "Event Management",
      details: "Coordinated logistics, schedule planning, and event execution for the annual computer applications fest.",
    },
    {
      title: "Academic Excellence Award",
      organization: "Don Bosco College (Semesters 1–5)",
      type: "Academic Honor",
      details: "Awarded top academic honors consistently across 5 consecutive semesters during BCA degree (CGPA 9.68).",
    },
    {
      title: "1st Place — Reverse Coding",
      organization: "HackaWeek'25",
      type: "Hackathon Award",
      details: "Secured top position in reverse coding challenge by analyzing output patterns to reconstruct source algorithms under strict time constraints.",
    },
    {
      title: "1st Place — Photography",
      organization: "Bosconian Fest 2025",
      type: "Creative Award",
      details: "Won first prize in the annual inter-college creative photography competition.",
    },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-14">
      
      {/* Page Header */}
      <div className="text-center space-y-3">
        <div className="inline-block px-3 py-1 rounded-full text-xs font-mono font-semibold tracking-wider text-blue-400 bg-blue-950/60 border border-blue-800/40 uppercase">
          RECOGNITIONS & BADGES
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          Achievements & <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">Certifications</span>
        </h1>
        <p className="text-slate-400 text-sm sm:text-base max-w-xl mx-auto">
          Verified certifications, student leadership roles, academic honors, and competition awards.
        </p>
      </div>

      {/* Certifications Section */}
      <div className="space-y-6">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <h2 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-3">
            <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 shadow-[0_0_8px_#06b6d4]"></span>
            Verified Certifications
          </h2>
          <span className="text-xs font-mono text-slate-400">
            {certifications.length} Courses Completed
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {certifications.map((cert, idx) => (
            <div
              key={idx}
              className="bg-[#0b132b]/70 backdrop-blur-md border border-blue-900/30 rounded-2xl p-6 hover:border-blue-500/50 hover:shadow-xl hover:shadow-blue-950/40 transition duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="flex justify-between items-start gap-2 mb-3">
                  <span className="text-[11px] font-mono font-semibold px-2.5 py-1 bg-blue-950 text-blue-400 rounded-lg border border-blue-800/40">
                    {cert.category}
                  </span>
                  <span className="text-xs font-bold font-mono text-cyan-300 bg-slate-950 px-2.5 py-1 rounded-lg border border-slate-800">
                    {cert.issuer}
                  </span>
                </div>
                <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-blue-400 transition-colors mb-2">
                  {cert.title}
                </h3>
                <p className="text-slate-300 text-xs leading-relaxed">
                  {cert.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Leadership & Awards Section */}
      <div className="space-y-6">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <h2 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-3">
            <span className="w-2.5 h-2.5 rounded-full bg-blue-500 shadow-[0_0_8px_#3b82f6]"></span>
            Leadership & Hackathons
          </h2>
          <span className="text-xs font-mono text-slate-400">
            {leadershipAndAwards.length} Recognitions
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {leadershipAndAwards.map((item, idx) => (
            <div
              key={idx}
              className="bg-[#0b132b]/60 backdrop-blur-md border border-slate-800 rounded-2xl p-5 hover:border-blue-500/40 hover:shadow-lg hover:shadow-blue-950/30 transition duration-300 flex flex-col justify-between group"
            >
              <div>
                <span className="inline-block text-[11px] font-mono font-semibold text-emerald-400 bg-emerald-950/80 border border-emerald-800 px-2.5 py-0.5 rounded-md mb-3">
                  {item.type}
                </span>
                <h3 className="text-base font-bold text-white group-hover:text-blue-400 transition-colors mb-1">
                  {item.title}
                </h3>
                <p className="text-xs font-medium text-cyan-400 mb-3 font-mono">
                  {item.organization}
                </p>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {item.details}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}




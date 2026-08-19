// About Page - Presents personal background, education timeline, and internship experience.
// Server Component in Next.js App Router for Lab Exercise 9 & 10.

export const metadata = {
  title: "About Me | Charles Benny",
  description: "Learn more about Charles Benny's education, MCA studies, and work experience.",
};

export default function AboutPage() {
  const education = [
    {
      degree: "Master of Computer Applications (MCA)",
      institution: "CHRIST (Deemed to be University), Bengaluru",
      duration: "2026 – 2028",
      grade: "Pursuing",
      description: "Focusing on Advanced Web Development, Cloud Infrastructure, Artificial Intelligence, and Systems Engineering.",
    },
    {
      degree: "Bachelor of Computer Applications (BCA)",
      institution: "Don Bosco College, KR Puram, Bengaluru",
      duration: "2023 – 2026",
      grade: "CGPA: 9.68 / 10",
      description: "Graduated with top academic distinction. Built a strong foundation in programming, algorithms, database systems, and full-stack software development.",
    },
    {
      degree: "Senior Secondary / PUC (Computer Science)",
      institution: "St. Mary's Convent School, Alakode, Kannur",
      duration: "2021 – 2023",
      grade: "80.4%",
      description: "Completed higher secondary education specializing in Computer Science and Mathematics.",
    },
  ];

  const experience = [
    {
      role: "DevOps Intern",
      company: "Techcake Cloud Innovations",
      period: "February 2026",
      highlights: [
        "Hands-on DevOps internship focused on Linux administration and cloud environment configuration.",
        "Practiced professional version control workflows with Git, GitHub, and collaborative branching.",
        "Executed practical automation tasks and Linux shell scripting exercises.",
      ],
    },
    {
      role: "Teaching Intern",
      company: "TinkerQubits Foundation",
      period: "Nov 2024 – Mar 2025",
      highlights: [
        "Taught Scratch block programming and foundational computational logic to 6th-grade students.",
        "Designed structured lesson plans tailored to various educational board requirements.",
        "Maintained Management Information System (MIS) records and coordinated with school administrators.",
      ],
    },
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-14">
      
      {/* Page Header */}
      <div className="text-center space-y-3">
        <div className="inline-block px-3 py-1 rounded-full text-xs font-mono font-semibold tracking-wider text-blue-400 bg-blue-950/60 border border-blue-800/40 uppercase">
          BIOGRAPHY & EXPERIENCE
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          About <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">Me</span>
        </h1>
        <p className="text-slate-400 text-sm sm:text-base max-w-xl mx-auto">
          Passionate developer, cloud enthusiast, and lifelong learner building modern tech solutions.
        </p>
      </div>

      {/* Bio Glass Card */}
      <div className="bg-[#0b132b]/70 backdrop-blur-md border border-blue-900/30 rounded-2xl p-6 sm:p-8 space-y-4 shadow-xl shadow-slate-950/40">
        <h2 className="text-xl font-bold text-white flex items-center gap-2.5">
          <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 shadow-[0_0_10px_#06b6d4]"></span>
          Personal Overview
        </h2>
        <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
          I am an MCA student at <strong className="text-white">CHRIST (Deemed to be University), Bengaluru</strong>, 
          with a strong passion for <strong className="text-blue-400">Software Engineering, Cloud Computing, DevOps,</strong> and <strong className="text-cyan-400">Artificial Intelligence</strong>.
        </p>
        <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
          Through internships, academic projects, and self-directed exploration, I have cultivated technical skills across web development frameworks, AI proctoring logic, and Linux system tools. I thrive in collaborative environments and continuously aim to turn technical ideas into impactful projects.
        </p>
      </div>

      {/* Education Timeline Section */}
      <div className="space-y-6">
        <div className="flex items-center justify-between border-b border-slate-800/80 pb-3">
          <h2 className="text-2xl font-bold text-white tracking-tight flex items-center gap-3">
            Education
          </h2>
          <span className="text-xs font-mono font-semibold text-blue-400 bg-blue-950/80 border border-blue-800/50 px-3 py-1 rounded-full">
            2021 – 2028
          </span>
        </div>

        <div className="space-y-6 relative border-l-2 border-blue-900/40 ml-4 pl-6 sm:pl-8">
          {education.map((item, idx) => (
            <div key={idx} className="relative group">
              {/* Glowing Timeline Node */}
              <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-4 h-4 rounded-full bg-[#030712] border-2 border-blue-400 group-hover:bg-cyan-400 group-hover:border-cyan-300 group-hover:shadow-[0_0_12px_#06b6d4] transition-all duration-300"></div>
              
              <div className="bg-[#0b132b]/60 backdrop-blur-md border border-slate-800 rounded-2xl p-5 sm:p-6 hover:border-blue-500/40 hover:shadow-lg hover:shadow-blue-950/30 transition-all duration-300">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                  <h3 className="text-base sm:text-lg font-bold text-white group-hover:text-blue-400 transition-colors">
                    {item.degree}
                  </h3>
                  <span className="text-xs font-mono px-3 py-1 rounded-full bg-slate-900 text-blue-400 border border-slate-800 w-fit font-medium">
                    {item.duration}
                  </span>
                </div>
                <p className="text-cyan-400 text-xs sm:text-sm font-medium mb-1">{item.institution}</p>
                <div className="text-xs text-emerald-400 font-semibold mb-3 font-mono">{item.grade}</div>
                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Experience Section */}
      <div className="space-y-6">
        <div className="flex items-center justify-between border-b border-slate-800/80 pb-3">
          <h2 className="text-2xl font-bold text-white tracking-tight">
            Work & Internships
          </h2>
          <span className="text-xs font-mono font-semibold text-cyan-400 bg-cyan-950/80 border border-cyan-800/50 px-3 py-1 rounded-full">
            Experience
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {experience.map((exp, index) => (
            <div
              key={index}
              className="bg-[#0b132b]/60 backdrop-blur-md border border-slate-800 rounded-2xl p-6 hover:border-blue-500/40 hover:shadow-lg hover:shadow-blue-950/30 transition duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex justify-between items-start mb-3 gap-2">
                  <div>
                    <h3 className="text-base sm:text-lg font-bold text-white">{exp.role}</h3>
                    <p className="text-xs sm:text-sm text-blue-400 font-medium">{exp.company}</p>
                  </div>
                  <span className="text-[11px] font-mono px-2.5 py-1 bg-slate-900 text-slate-300 rounded-md border border-slate-800 whitespace-nowrap">
                    {exp.period}
                  </span>
                </div>
                <ul className="mt-4 space-y-2 text-xs sm:text-sm text-slate-300">
                  {exp.highlights.map((point, pIdx) => (
                    <li key={pIdx} className="flex items-start gap-2">
                      <span className="text-cyan-400 font-bold mt-0.5">▸</span>
                      <span className="leading-relaxed">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
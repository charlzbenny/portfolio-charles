// Skills Page - Organizes technical competencies into clear visual categories.
// Server Component in Next.js App Router for Lab Exercise 9 & 10.

export const metadata = {
  title: "My Skills | Charles Benny",
  description: "Technical skills, tools, programming languages, and AI frameworks mastered by Charles Benny.",
};

export default function SkillsPage() {
  const skillCategories = [
    {
      title: "Programming",
      icon: "⚡",
      description: "Core algorithms, data structures, and backend programming.",
      skills: [
        { name: "C", level: "Proficient" },
        { name: "Java", level: "Intermediate" },
        { name: "Python", level: "Advanced" },
      ],
    },
    {
      title: "Web & UI",
      icon: "🌐",
      description: "Frontend responsive web design and modern interface frameworks.",
      skills: [
        { name: "HTML5", level: "Advanced" },
        { name: "CSS3", level: "Advanced" },
        { name: "Tailwind CSS", level: "Proficient" },
        { name: "Figma", level: "Design & Wireframing" },
      ],
    },
    {
      title: "DevOps & Tools",
      icon: "🛠️",
      description: "Systems administration, version control, database management, and IDEs.",
      skills: [
        { name: "Linux", level: "System Admin" },
        { name: "GitHub", level: "Version Control" },
        { name: "VS Code", level: "Primary IDE" },
        { name: "MySQL", level: "Relational DB" },
      ],
    },
    {
      title: "AI Tools",
      icon: "🤖",
      description: "Modern artificial intelligence tooling and prompt engineering.",
      skills: [
        { name: "Prompt Engineering", level: "Advanced" },
        { name: "AI Development Tools", level: "Workflow Optimization" },
        { name: "Lovable AI", level: "Full-Stack Prototyping" },
      ],
    },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      
      {/* Page Header */}
      <div className="text-center space-y-3">
        <div className="inline-block px-3 py-1 rounded-full text-xs font-mono font-semibold tracking-wider text-blue-400 bg-blue-950/60 border border-blue-800/40 uppercase">
          TECH TOOLBOX
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          My <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">Skills</span>
        </h1>
        <p className="text-slate-400 text-sm sm:text-base max-w-xl mx-auto">
          A structured overview of my technical abilities in software development, web frameworks, DevOps, and AI.
        </p>
      </div>

      {/* Grid of Skill Categories */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {skillCategories.map((category, idx) => (
          <div
            key={idx}
            className="bg-[#0b132b]/70 backdrop-blur-md border border-blue-900/30 rounded-2xl p-6 hover:border-blue-500/50 hover:shadow-xl hover:shadow-blue-950/40 transition-all duration-300 group"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-3">
                <span className="text-xl p-2 rounded-xl bg-slate-900 border border-slate-800">
                  {category.icon}
                </span>
                <h2 className="text-lg sm:text-xl font-bold text-white group-hover:text-blue-400 transition-colors">
                  {category.title}
                </h2>
              </div>
              <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 shadow-[0_0_8px_#06b6d4]"></span>
            </div>
            
            <p className="text-xs text-slate-400 mb-6 font-normal leading-relaxed">
              {category.description}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {category.skills.map((skill, sIdx) => (
                <div
                  key={sIdx}
                  className="bg-slate-950/80 border border-slate-800/90 rounded-xl p-3 flex flex-col justify-between hover:border-blue-500/40 transition-all duration-200"
                >
                  <span className="text-sm font-semibold text-white">
                    {skill.name}
                  </span>
                  <span className="text-[11px] text-cyan-400 font-mono mt-1">
                    {skill.level}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}
// [id] is a dynamic route in Next.js App Router.
// The project ID from the URL parameters determines which project details are loaded.

import Link from "next/link";

// Real projects dataset for dynamic route rendering
const realProjects = [
  {
    id: "1",
    title: "AI-Proctored Online Examination System",
    category: "AI",
    description: "An AI-driven online examination system designed to improve exam integrity and reduce malpractice using computer vision.",
    technologies: ["Flask", "SQLite", "OpenCV", "MediaPipe", "HTML", "CSS", "JavaScript", "Bootstrap"],
    fullOverview: "This project provides an automated AI invigilation solution for remote academic assessments. Built using computer vision libraries like OpenCV and MediaPipe, the system monitors candidate behavior live during exams, generating alerts for potential malpractice while providing separate dashboard interfaces for administrators and students.",
    features: [
      "Real-time face detection & tracking",
      "Gaze tracking & head-pose estimation",
      "Tab-switch & screen-share enforcement",
      "Window-minimize detection & cheating alerts",
      "Screenshot, audio & video evidence logging",
      "Separate Admin and Student dashboard roles"
    ]
  },
  {
    id: "2",
    title: "Bus Booking Website",
    category: "Web",
    description: "A responsive web platform for bus ticket booking focused on providing a simple and user-friendly booking experience.",
    technologies: ["HTML", "JavaScript", "Tailwind CSS"],
    fullOverview: "A sleek bus ticket reservation web platform developed with HTML, JavaScript, and Tailwind CSS. Provides an intuitive seat selection interface, destination search, instant fare summaries, and mobile-responsive layout.",
    features: [
      "Interactive bus seat selection map",
      "Route search and destination filtering",
      "Instant booking fare calculation",
      "Mobile-first responsive interface design"
    ]
  },
  {
    id: "3",
    title: "Carbon Emission Assessment of Odisha",
    category: "Research",
    type: "Research Presentation",
    presentedAt: "International Conference on Sustainable & Resilient Futures (ICSRF 2025)",
    paperTitle: '"A Comprehensive Carbon Emission Assessment of Odisha: Industrial, Coastal, and Urban Perspectives"',
    description: "A data-driven assessment of carbon emission trends across Odisha's industrial, coastal and urban zones.",
    technologies: ["Data Analysis", "Environmental Modeling", "Research Documentation"],
    fullOverview: "Presented at the International Conference on Sustainable & Resilient Futures (ICSRF 2025), this research paper presents a data-driven evaluation of carbon footprint intensities across Odisha's heavy industrial belts, fragile coastal ecosystems, and growing urban centers.",
    features: [
      "Paper Title: A Comprehensive Carbon Emission Assessment of Odisha: Industrial, Coastal, and Urban Perspectives",
      "Presented at ICSRF 2025 International Conference",
      "Multi-sector comparative carbon analysis (Industrial, Coastal, Urban)",
      "Policy recommendations for resilient coastal eco-zones"
    ]
  }
];

export default async function ProjectDetailPage({ params }) {
  // Await params object in Next.js App Router for dynamic route parameter extraction
  const resolvedParams = await params;
  const projectId = resolvedParams.id;

  // Find matching real project by ID
  const project = realProjects.find((p) => p.id === String(projectId));

  // Render 404 block if project ID does not exist
  if (!project) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-6">
        <h1 className="text-4xl font-bold text-white">Project Not Found</h1>
        <p className="text-slate-400">No project matches ID: {projectId}</p>
        <Link
          href="/projects"
          className="inline-block px-6 py-2.5 bg-blue-600 hover:bg-blue-500 text-white font-medium rounded-xl transition"
        >
          ← Back to Projects
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      
      {/* Back Button */}
      <Link
        href="/projects"
        className="inline-flex items-center text-xs sm:text-sm font-semibold text-blue-400 hover:text-cyan-300 transition-colors group"
      >
        <svg className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
        Back to Projects
      </Link>

      {/* Project Main Header Card */}
      <div className="bg-[#0b132b]/80 backdrop-blur-md border border-blue-900/30 rounded-2xl p-6 sm:p-8 space-y-5 shadow-2xl shadow-slate-950/60">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4">
          <span className="px-3 py-1 text-xs font-semibold text-blue-400 bg-blue-950/80 border border-blue-800/40 rounded-full font-mono">
            {project.category}
          </span>
          <span className="text-xs text-slate-500 font-mono">
            Route: /projects/{project.id}
          </span>
        </div>

        <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
          {project.title}
        </h1>

        {project.presentedAt && (
          <p className="text-xs sm:text-sm font-medium text-cyan-400 font-mono">
            Presented at: {project.presentedAt}
          </p>
        )}

        <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
          {project.description}
        </p>

        {/* Tech Stack Pills */}
        <div className="pt-2">
          <h3 className="text-xs font-semibold uppercase text-slate-400 tracking-wider mb-3 font-mono">
            Technologies Used
          </h3>
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech, idx) => (
              <span
                key={idx}
                className="px-3 py-1 text-xs font-semibold text-cyan-300 bg-slate-950 border border-slate-800 rounded-xl font-mono"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Project Overview & Key Features */}
      <div className="bg-[#0b132b]/60 backdrop-blur-md border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6">
        <div>
          <h2 className="text-lg sm:text-xl font-bold text-white mb-2 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-blue-400"></span>
            Project Overview
          </h2>
          <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
            {project.fullOverview}
          </p>
        </div>

        {project.features && (
          <div>
            <h2 className="text-lg sm:text-xl font-bold text-white mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-cyan-400"></span>
              Key Features & Highlights
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {project.features.map((feature, fIdx) => (
                <li
                  key={fIdx}
                  className="flex items-start gap-2.5 bg-slate-950/80 p-3.5 rounded-xl border border-slate-800/80 text-xs sm:text-sm text-slate-300"
                >
                  <span className="text-cyan-400 font-bold">✓</span>
                  <span className="leading-relaxed">{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

    </div>
  );
}




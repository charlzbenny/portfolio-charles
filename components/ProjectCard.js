import Link from "next/link";

// Reusable project card component for CHRIST University Lab Exercise 9 & 10.
// Receives project props (id, title, description, technologies, category) to render uniform cards.
export default function ProjectCard({ id, title, description, technologies, category }) {
  // Ensure technologies is handled cleanly whether array or string
  const techList = Array.isArray(technologies) 
    ? technologies 
    : (technologies ? technologies.split(",").map(t => t.trim()) : []);

  return (
    <div className="bg-[#0b132b]/70 backdrop-blur-md border border-blue-900/20 rounded-2xl p-6 flex flex-col justify-between hover:border-blue-500/50 hover:shadow-xl hover:shadow-blue-950/40 transition-all duration-300 group">
      <div>
        {/* Category Badge & Project ID */}
        <div className="flex items-center justify-between mb-4">
          {category && (
            <span className="inline-block px-3 py-1 text-xs font-semibold text-blue-400 bg-blue-950/80 border border-blue-800/40 rounded-full font-mono">
              {category}
            </span>
          )}
          <span className="text-[11px] font-mono text-slate-500">
            ID: #{id}
          </span>
        </div>

        {/* Project Title */}
        <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-blue-400 transition-colors mb-2.5 leading-snug">
          {title}
        </h3>

        {/* Project Description */}
        <p className="text-slate-300 text-xs sm:text-sm leading-relaxed mb-6 line-clamp-3">
          {description}
        </p>
      </div>

      <div className="space-y-4">
        {/* Technologies Stack Pills */}
        {techList.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {techList.slice(0, 5).map((tech, index) => (
              <span
                key={index}
                className="px-2.5 py-1 text-[11px] font-medium text-slate-300 bg-slate-950/80 rounded-lg border border-slate-800 font-mono"
              >
                {tech}
              </span>
            ))}
            {techList.length > 5 && (
              <span className="px-2 py-1 text-[11px] font-mono text-slate-400 bg-slate-950/60 rounded-lg">
                +{techList.length - 5}
              </span>
            )}
          </div>
        )}

        {/* View Details Button linking to dynamic route /projects/[id] */}
        <Link
          href={`/projects/${id}`}
          className="inline-flex items-center justify-center w-full px-4 py-2.5 text-xs sm:text-sm font-semibold text-white bg-blue-600/90 hover:bg-blue-600 rounded-xl transition-all duration-200 shadow-md shadow-blue-950/60 group-hover:shadow-blue-600/30"
        >
          <span>View Details</span>
          <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
        </Link>
      </div>
    </div>
  );
}




"use client";

// "use client" directive marks this file as a Client Component,
// enabling client-side state management (useState) and user event handlers (onClick).

export default function ProjectFilter({ categories, activeCategory, onSelectCategory }) {
  // useState stores the currently selected category.
  // Changing the category updates the visible projects dynamically without reloading the page.

  return (
    <div className="flex flex-wrap items-center justify-center gap-2.5 mb-10">
      {categories.map((category) => {
        const isSelected = activeCategory === category;
        return (
          <button
            key={category}
            onClick={() => onSelectCategory(category)}
            className={`px-5 py-2 text-xs sm:text-sm font-semibold rounded-xl transition-all duration-300 flex items-center gap-2 ${
              isSelected
                ? "bg-blue-600 text-white shadow-lg shadow-blue-900/50 border border-blue-400"
                : "bg-[#0b132b]/60 text-slate-300 hover:bg-slate-900 hover:text-white border border-slate-800 hover:border-blue-500/40"
            }`}
          >
            {isSelected && (
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-300 animate-pulse"></span>
            )}
            {category}
          </button>
        );
      })}
    </div>
  );
}




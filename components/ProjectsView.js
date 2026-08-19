"use client";

// "use client" marks this component as a Client Component.
// useState stores the selected category to filter real projects on the client side.

import { useState } from "react";
import ProjectFilter from "@/components/ProjectFilter";
import ProjectCard from "@/components/ProjectCard";

export default function ProjectsView({ projects }) {
  // useState stores the selected filter category
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = ["All", "AI", "Web", "Research"];

  // Filter projects based on user category selection
  const filteredProjects = selectedCategory === "All"
    ? projects
    : projects.filter(project => project.category === selectedCategory);

  return (
    <div>
      {/* Client Component Category Filter */}
      <ProjectFilter
        categories={categories}
        activeCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
      />

      {/* Real Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProjects.map((project) => (
          <ProjectCard
            key={project.id}
            id={project.id}
            title={project.title}
            description={project.description}
            technologies={project.technologies}
            category={project.category}
          />
        ))}
      </div>

      {filteredProjects.length === 0 && (
        <div className="text-center py-16 bg-[#0b132b]/40 rounded-2xl border border-slate-800 text-slate-400">
          <p className="text-sm font-medium">No projects found matching category &quot;{selectedCategory}&quot;.</p>
        </div>
      )}
    </div>
  );
}




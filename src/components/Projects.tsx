import { useState } from "react";
import { projects } from "../data/projects";

const Projects = () => {
  // Track which project is expanded
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  return (
    <section id="projects" className="py-20 bg-gray-100 dark:bg-gray-950">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold mb-10 text-center dark:text-white">
          Projects
        </h2>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => {
            const isExpanded = expandedIndex === index;

            return (
              <div
                key={project.title}
                className="relative rounded-xl shadow-lg p-6 bg-white dark:bg-gray-900 cursor-pointer overflow-hidden transition-all"
              >
                {/* Always visible content */}
                <div className="space-y-3">
                  <h3 className="text-xl font-bold dark:text-white">{project.title}</h3>

                  {/* Tech stack badges */}
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 px-2 py-1 rounded-full text-sm"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <p className="text-gray-700 dark:text-gray-300">{project.description}</p>

                  {/* Read More button */}
                  <button
                    onClick={() =>
                      setExpandedIndex(isExpanded ? null : index)
                    }
                    className="text-blue-600 dark:text-blue-400 hover:underline font-semibold mt-2"
                  >
                    {isExpanded ? "Hide Features ▲" : "View Features ▼"}
                  </button>
                </div>

                {/* Features shown when clicked */}
                {isExpanded && (
                  <div className="mt-4 border-t border-gray-300 dark:border-gray-700 pt-4">
                    <h4 className="font-semibold mb-2 dark:text-white">Features / Highlights:</h4>
                    <ul className="list-disc pl-5 space-y-1 text-gray-700 dark:text-gray-300">
                      {project.features.map((feature) => (
                        <li key={feature}>{feature}</li>
                      ))}
                    </ul>
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        className="text-blue-600 dark:text-blue-400 hover:underline mt-2 inline-block"
                      >
                        GitHub →
                      </a>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Projects;

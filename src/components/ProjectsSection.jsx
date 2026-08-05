import { projects } from "../data/profile";
import { CodeIcon } from "./Icons";

export const ProjectsSection = () => (
  <section id="projects" className="mb-14 scroll-mt-24">
    <h2 className="text-2xl font-bold text-gray-900 mb-4 border-b border-gray-200 pb-2 dark:text-white dark:border-gray-800">Selected Projects</h2>
    <ul className="grid sm:grid-cols-2 gap-4">
      {projects.map((project, index) => (
        <li key={index} className="p-4 border border-gray-200 rounded-lg hover:shadow-md hover:border-gray-300 dark:border-gray-800 dark:hover:border-gray-700 dark:bg-gray-900/40 transition-all">
          <div className="flex justify-between items-start gap-2">
            <h3 className="font-bold text-gray-800 dark:text-gray-100">{project.title}</h3>
            {project.code && (
              <a href={project.code} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-xs text-gray-500 hover:text-blue-600 flex-shrink-0 dark:text-gray-500 dark:hover:text-blue-400">
                <CodeIcon /> Code
              </a>
            )}
          </div>
          <p className="text-sm text-blue-600 font-medium mt-1 dark:text-blue-400">{project.stack}</p>
          <p className="text-xs text-gray-500 font-mono mt-1 dark:text-gray-500">{project.date}</p>
          <ul className="mt-2 list-disc list-inside text-sm text-gray-600 space-y-1 dark:text-gray-400">
            {project.points.map((point, i) => (
              <li key={i}>{point}</li>
            ))}
          </ul>
        </li>
      ))}
    </ul>
  </section>
);

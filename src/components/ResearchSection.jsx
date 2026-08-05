import { about, researchPillars } from "../data/profile";

export const ResearchSection = () => (
  <section id="research" className="mb-14 scroll-mt-24">
    <h2 className="text-2xl font-bold text-gray-900 mb-4 border-b border-gray-200 pb-2 dark:text-white dark:border-gray-800">Research</h2>
    <p className="text-gray-700 leading-relaxed mb-6 whitespace-pre-line dark:text-gray-300">{about}</p>

    <div className="grid sm:grid-cols-3 gap-4">
      {researchPillars.map((pillar) => (
        <div key={pillar.tag} className="rounded-lg border border-gray-200 p-4 bg-gray-50 hover:border-gray-300 transition-colors dark:border-gray-800 dark:bg-gray-900/40 dark:hover:border-gray-700">
          <h3 className="font-bold text-gray-900 mb-2 dark:text-white">{pillar.title}</h3>
          <p className="text-sm text-gray-600 leading-relaxed dark:text-gray-400">{pillar.description}</p>
        </div>
      ))}
    </div>
  </section>
);

import { skills } from "../data/profile";

export const SkillsSection = () => (
  <section id="skills" className="mb-14 scroll-mt-24">
    <h2 className="text-2xl font-bold text-gray-900 mb-4 border-b border-gray-200 pb-2 dark:text-white dark:border-gray-800">Technical Skills</h2>
    <div className="space-y-4">
      {Object.entries(skills).map(([category, skillList]) => (
        <div key={category}>
          <h3 className="font-bold text-md text-gray-800 mb-2 dark:text-gray-200">{category}</h3>
          <div className="flex flex-wrap gap-2">
            {skillList.map((skill) => (
              <span key={skill} className="bg-gray-200 text-gray-700 py-1 px-3 rounded-md text-sm dark:bg-gray-800 dark:text-gray-300">
                {skill}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  </section>
);

import { researchExperience, industryExperience } from "../data/profile";

const ExperienceList = ({ items }) => (
  <ul className="space-y-6">
    {items.map((item, index) => (
      <li key={index} className="text-gray-700 dark:text-gray-300">
        <div className="flex justify-between items-baseline flex-wrap gap-x-2">
          <h3 className="font-bold text-gray-800 dark:text-gray-100">{item.role}</h3>
          <p className="text-sm text-gray-500 font-mono dark:text-gray-500">{item.date}</p>
        </div>
        <p className="text-md text-blue-600 font-medium dark:text-blue-400">
          {item.place}
          {item.location ? `, ${item.location}` : ""}
        </p>
        <ul className="mt-2 list-disc list-inside text-gray-600 space-y-1 dark:text-gray-400">
          {item.points.map((point, i) => (
            <li key={i}>{point}</li>
          ))}
        </ul>
      </li>
    ))}
  </ul>
);

export const ExperienceSection = () => (
  <section id="experience" className="mb-14 scroll-mt-24">
    <h2 className="text-2xl font-bold text-gray-900 mb-4 border-b border-gray-200 pb-2 dark:text-white dark:border-gray-800">Experience</h2>

    <h3 className="text-lg font-semibold text-gray-800 mb-3 dark:text-gray-200">Research Experience</h3>
    <ExperienceList items={researchExperience} />

    <h3 className="text-lg font-semibold text-gray-800 mt-8 mb-3 dark:text-gray-200">Industry Experience</h3>
    <ExperienceList items={industryExperience} />
  </section>
);

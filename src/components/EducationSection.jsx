import { education } from "../data/profile";

export const EducationSection = () => (
  <section id="education" className="mb-14 scroll-mt-24">
    <h2 className="text-2xl font-bold text-gray-900 mb-4 border-b border-gray-200 pb-2 dark:text-white dark:border-gray-800">Education</h2>
    <ul className="space-y-6">
      {education.map((item, index) => (
        <li key={index} className="text-gray-700 dark:text-gray-300">
          <div className="flex justify-between items-baseline flex-wrap gap-x-2">
            <h3 className="font-bold text-gray-800 dark:text-gray-100">{item.degree}</h3>
            <p className="text-sm text-gray-500 font-mono dark:text-gray-500">{item.date}</p>
          </div>
          <p className="text-md text-blue-600 font-medium dark:text-blue-400">
            {item.institution}, {item.location}
          </p>
          <p className="mt-1 text-gray-600 dark:text-gray-400">{item.details}</p>
        </li>
      ))}
    </ul>
  </section>
);

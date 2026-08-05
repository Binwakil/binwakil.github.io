import { awards, memberships } from "../data/profile";

export const AwardsSection = () => (
  <section id="awards" className="mb-14 scroll-mt-24">
    <h2 className="text-2xl font-bold text-gray-900 mb-4 border-b border-gray-200 pb-2 dark:text-white dark:border-gray-800">Awards & Memberships</h2>

    <h3 className="text-lg font-semibold text-gray-800 mb-3 dark:text-gray-200">Awards & Scholarships</h3>
    <ul className="space-y-3 mb-8">
      {awards.map((item, index) => (
        <li key={index} className="text-gray-700 dark:text-gray-300">
          <p className="font-medium text-gray-800 dark:text-gray-100">{item.name}</p>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            {item.institution}, {item.date}
          </p>
        </li>
      ))}
    </ul>

    <h3 className="text-lg font-semibold text-gray-800 mb-3 dark:text-gray-200">Professional Memberships</h3>
    <ul className="space-y-2 text-gray-700 dark:text-gray-300">
      {memberships.map((item, index) => (
        <li key={index}>
          <span className="font-medium text-gray-800 dark:text-gray-100">{item.org}</span> — {item.role}{" "}
          <span className="text-gray-500 font-mono text-sm dark:text-gray-500">(since {item.since})</span>
        </li>
      ))}
    </ul>
  </section>
);

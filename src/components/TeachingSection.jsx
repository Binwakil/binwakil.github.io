import { teaching, mentorship, academicService, peerReview } from "../data/profile";

export const TeachingSection = () => (
  <section id="teaching" className="mb-14 scroll-mt-24">
    <h2 className="text-2xl font-bold text-gray-900 mb-4 border-b border-gray-200 pb-2 dark:text-white dark:border-gray-800">Teaching, Mentorship & Service</h2>

    <h3 className="text-lg font-semibold text-gray-800 mb-3 dark:text-gray-200">Teaching</h3>
    <ul className="space-y-5 mb-8">
      {teaching.map((item, index) => (
        <li key={index} className="text-gray-700 dark:text-gray-300">
          <div className="flex justify-between items-baseline flex-wrap gap-x-2">
            <h4 className="font-bold text-gray-800 dark:text-gray-100">{item.role}</h4>
            <p className="text-sm text-gray-500 font-mono dark:text-gray-500">{item.date}</p>
          </div>
          <p className="text-md text-blue-600 font-medium dark:text-blue-400">{item.place}</p>
          <p className="mt-1 text-gray-600 dark:text-gray-400">{item.details}</p>
        </li>
      ))}
    </ul>

    <h3 className="text-lg font-semibold text-gray-800 mb-3 dark:text-gray-200">Mentorship & Leadership</h3>
    <ul className="space-y-5 mb-8">
      {mentorship.map((item, index) => (
        <li key={index} className="text-gray-700 dark:text-gray-300">
          <div className="flex justify-between items-baseline flex-wrap gap-x-2">
            <h4 className="font-bold text-gray-800 dark:text-gray-100">{item.role}</h4>
            <p className="text-sm text-gray-500 font-mono dark:text-gray-500">{item.date}</p>
          </div>
          <p className="text-md text-blue-600 font-medium dark:text-blue-400">{item.place}</p>
          <p className="mt-1 text-gray-600 dark:text-gray-400">{item.details}</p>
        </li>
      ))}
    </ul>

    <h3 className="text-lg font-semibold text-gray-800 mb-3 dark:text-gray-200">Academic Service</h3>
    <ul className="space-y-2 mb-8 text-gray-700 dark:text-gray-300">
      {academicService.map((item, index) => (
        <li key={index}>
          <span className="font-medium text-gray-800 dark:text-gray-100">{item.role}</span>, {item.place}{" "}
          <span className="text-gray-500 font-mono text-sm dark:text-gray-500">({item.date})</span>
        </li>
      ))}
    </ul>

    <h3 className="text-lg font-semibold text-gray-800 mb-3 dark:text-gray-200">Peer Review</h3>
    <ul className="space-y-2 text-gray-700 dark:text-gray-300">
      {peerReview.map((item, index) => (
        <li key={index}>
          <span className="font-medium text-gray-800 dark:text-gray-100">{item.outlet}</span>{" "}
          <span className="text-gray-500 font-mono text-sm dark:text-gray-500">({item.date})</span>
          {item.details ? ` — ${item.details}` : ""}
        </li>
      ))}
    </ul>
  </section>
);

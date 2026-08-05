import { useState } from "react";
import { news } from "../data/news";

const COLLAPSED_COUNT = 6;

export const NewsSection = () => {
  const [showAll, setShowAll] = useState(false);
  const items = showAll ? news : news.slice(0, COLLAPSED_COUNT);

  return (
    <section id="news" className="mb-14 scroll-mt-24">
      <h2 className="text-2xl font-bold text-gray-900 mb-4 border-b border-gray-200 pb-2 dark:text-white dark:border-gray-800">News</h2>
      <ul className="space-y-4">
        {items.map((item, index) => (
          <li key={index} className="flex gap-4 text-sm">
            <span className="shrink-0 w-20 text-gray-500 font-mono dark:text-gray-500">{item.date}</span>
            <span className="text-gray-700 dark:text-gray-300">{item.text}</span>
          </li>
        ))}
      </ul>
      {news.length > COLLAPSED_COUNT && (
        <button
          onClick={() => setShowAll(!showAll)}
          className="mt-4 text-sm font-medium text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300"
        >
          Show {showAll ? "less" : `all ${news.length}`}
        </button>
      )}
    </section>
  );
};

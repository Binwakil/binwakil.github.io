import { useMemo, useState } from "react";
import { publications, pillarLabels } from "../data/publications";
import { LinkIcon, CodeIcon, ClipboardIcon, CheckIcon, SearchIcon } from "./Icons";

const typeOrder = ["Journal", "Conference", "Presented", "Preprint"];

// Primary sort within each type: WiFi sensing, then medical imaging / vision-language, then
// IoMT security, then everything else. A publication's tier is its earliest match in this list.
const topicTierOrder = ["wifi-sensing", "medical-imaging", "security"];
const topicTier = (tags) => {
  for (let i = 0; i < topicTierOrder.length; i++) {
    if (tags.includes(topicTierOrder[i])) return i;
  }
  return topicTierOrder.length;
};
const typeLabels = {
  Journal: "Journal Articles",
  Conference: "Published Conference Papers",
  Presented: "Presented & Accepted (Proceedings Pending)",
  Preprint: "Under Review",
};
const typeBadgeStyles = {
  Journal: "bg-emerald-50 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400",
  Conference: "bg-blue-50 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
  Presented: "bg-purple-50 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400",
  Preprint: "bg-amber-50 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400",
};

const citationText = (pub) =>
  `${pub.authors} (${pub.year}). ${pub.title}. ${pub.venue}.${pub.doi ? ` https://doi.org/${pub.doi}` : ""}`;

const scholarSearchUrl = (title) => `https://scholar.google.com/scholar?q=${encodeURIComponent(title)}`;

const AuthorsLine = ({ authors }) => {
  const parts = authors.split(/(Wakili, A\.(?: A\.)?)/g);
  return parts.map((part, i) =>
    part.startsWith("Wakili") ? (
      <strong key={i} className="font-semibold text-gray-700 dark:text-gray-300">
        {part}
      </strong>
    ) : (
      part
    )
  );
};

const CopyCitationButton = ({ pub }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(citationText(pub));
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // clipboard unavailable; no-op
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="flex items-center gap-1 text-gray-500 hover:text-blue-600 dark:text-gray-500 dark:hover:text-blue-400"
    >
      {copied ? <CheckIcon className="text-emerald-600 dark:text-emerald-400" /> : <ClipboardIcon />}
      {copied ? "Copied" : "Cite"}
    </button>
  );
};

const PublicationItem = ({ pub }) => {
  const hasDirectLink = pub.doi || pub.link || pub.code;

  return (
    <li className="p-4 border border-gray-200 rounded-lg hover:shadow-md hover:border-gray-300 dark:border-gray-800 dark:hover:border-gray-700 dark:bg-gray-900/40 transition-all">
      <div className="flex items-start justify-between gap-3">
        <p className="font-medium text-gray-800 dark:text-gray-100">{pub.title}</p>
        <span className={`shrink-0 text-[11px] font-semibold uppercase tracking-wide px-2 py-0.5 rounded-full ${typeBadgeStyles[pub.type]}`}>
          {pub.type}
        </span>
      </div>
      <p className="text-sm text-gray-600 mt-1 dark:text-gray-400">
        <AuthorsLine authors={pub.authors} />
      </p>
      <p className="text-sm text-gray-600 mt-1 italic dark:text-gray-400">
        {pub.venue}, {pub.year}
        {pub.status && `. ${pub.status}`}
      </p>
      <div className="mt-2 flex flex-wrap items-center gap-3 text-xs">
        {pub.tags.map((tag) => (
          <span key={tag} className="bg-blue-50 text-blue-700 px-2 py-0.5 rounded-full dark:bg-blue-900/30 dark:text-blue-400">
            {pillarLabels[tag]}
          </span>
        ))}
        {pub.doi && (
          <a href={`https://doi.org/${pub.doi}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-gray-500 hover:text-blue-600 dark:text-gray-500 dark:hover:text-blue-400">
            <LinkIcon /> DOI
          </a>
        )}
        {pub.link && (
          <a href={pub.link} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-gray-500 hover:text-blue-600 dark:text-gray-500 dark:hover:text-blue-400">
            <LinkIcon /> Record
          </a>
        )}
        {pub.code && (
          <a href={pub.code} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-gray-500 hover:text-blue-600 dark:text-gray-500 dark:hover:text-blue-400">
            <CodeIcon /> Code
          </a>
        )}
        {!hasDirectLink && (
          <a href={scholarSearchUrl(pub.title)} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-gray-500 hover:text-blue-600 dark:text-gray-500 dark:hover:text-blue-400">
            <SearchIcon /> Find it
          </a>
        )}
        <CopyCitationButton pub={pub} />
      </div>
    </li>
  );
};

export const PublicationsSection = () => {
  const [showAll, setShowAll] = useState(false);
  const [activeTag, setActiveTag] = useState("all");
  const [query, setQuery] = useState("");

  const grouped = useMemo(() => {
    let list = showAll ? publications : publications.filter((p) => p.selected);
    if (activeTag !== "all") list = list.filter((p) => p.tags.includes(activeTag));

    const q = query.trim().toLowerCase();
    if (q) {
      list = list.filter(
        (p) => p.title.toLowerCase().includes(q) || p.authors.toLowerCase().includes(q) || p.venue.toLowerCase().includes(q)
      );
    }

    return typeOrder
      .map((type) => ({
        type,
        items: list
          .filter((p) => p.type === type)
          .sort(
            (a, b) =>
              topicTier(a.tags) - topicTier(b.tags) || a.authorPosition - b.authorPosition || b.year - a.year
          ),
      }))
      .filter((g) => g.items.length > 0);
  }, [showAll, activeTag, query]);

  const totalShown = grouped.reduce((sum, g) => sum + g.items.length, 0);
  const tags = ["all", ...Object.keys(pillarLabels)];

  return (
    <section id="publications" className="mb-14 scroll-mt-24">
      <div className="flex flex-wrap justify-between items-center gap-2 mb-4">
        <h2 className="text-2xl font-bold text-gray-900 border-b border-gray-200 pb-2 flex-1 dark:text-white dark:border-gray-800">
          Publications <span className="text-base font-normal text-gray-400 dark:text-gray-600">({totalShown})</span>
        </h2>
        <button
          onClick={() => setShowAll(!showAll)}
          className="text-sm font-medium text-blue-600 hover:text-blue-800 bg-blue-100 hover:bg-blue-200 px-3 py-1 rounded-md transition-colors dark:text-blue-400 dark:bg-blue-900/30 dark:hover:bg-blue-900/50"
        >
          Show {showAll ? "Selected" : "All"}
        </button>
      </div>

      <div className="relative mb-4">
        <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-600" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search publications by title, author, or venue…"
          className="w-full pl-9 pr-3 py-2 text-sm rounded-md border border-gray-300 bg-white text-gray-800 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-900 dark:border-gray-700 dark:text-gray-200 dark:placeholder:text-gray-600"
        />
      </div>

      <div className="flex flex-wrap gap-2 mb-6">
        {tags.map((tag) => (
          <button
            key={tag}
            onClick={() => setActiveTag(tag)}
            className={`text-xs px-3 py-1 rounded-full border transition-colors ${
              activeTag === tag
                ? "bg-gray-900 text-white border-gray-900 dark:bg-white dark:text-gray-900 dark:border-white"
                : "bg-white text-gray-600 border-gray-300 hover:border-gray-400 dark:bg-transparent dark:text-gray-400 dark:border-gray-700 dark:hover:border-gray-500"
            }`}
          >
            {tag === "all" ? "All Areas" : pillarLabels[tag]}
          </button>
        ))}
      </div>

      {grouped.length === 0 && (
        <p className="text-sm text-gray-500 dark:text-gray-500">No publications match your search.</p>
      )}

      {grouped.map((group) => (
        <div key={group.type} className="mb-8">
          <h3 className="text-lg font-semibold text-gray-800 mb-3 dark:text-gray-200">{typeLabels[group.type]}</h3>
          <ul className="space-y-4">
            {group.items.map((pub) => (
              <PublicationItem key={pub.id} pub={pub} />
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
};

import { useEffect, useState } from "react";
import { contact } from "../data/profile";
import { GithubIcon, LinkedinIcon, GoogleScholarIcon, OrcidIcon, EmailIcon, CVIcon, MenuIcon, CloseIcon } from "./Icons";
import { ThemeToggle } from "./ThemeToggle";
import { useCVPreview } from "./CVPreview";

const navItems = [
  { id: "about", label: "About" },
  { id: "research", label: "Research" },
  { id: "publications", label: "Publications" },
  { id: "experience", label: "Experience" },
  { id: "teaching", label: "Teaching" },
  { id: "news", label: "News" },
];

const useActiveSection = () => {
  const [active, setActive] = useState("about");

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return active;
};

export const Header = () => {
  const active = useActiveSection();
  const [menuOpen, setMenuOpen] = useState(false);
  const openCVPreview = useCVPreview();

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e) => e.key === "Escape" && setMenuOpen(false);
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <header className="border-b border-gray-200 bg-white/80 backdrop-blur sticky top-0 z-30 dark:border-gray-800 dark:bg-gray-950/80">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-gray-900 focus:px-3 focus:py-2 focus:text-sm focus:text-white dark:focus:bg-white dark:focus:text-gray-900"
      >
        Skip to main content
      </a>
      <div className="container mx-auto max-w-4xl px-6 md:px-8 py-4 flex items-center justify-between">
        <a href="#about" className="font-bold text-gray-900 tracking-tight dark:text-white">
          {contact.name}
        </a>

        <div className="flex items-center gap-1">
          <nav className="hidden md:block">
            <ul className="flex flex-wrap gap-x-5 gap-y-1 text-sm">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className={`font-medium transition-colors ${
                      active === item.id
                        ? "text-blue-600 dark:text-blue-400"
                        : "text-gray-600 hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-400"
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <button
                  type="button"
                  onClick={openCVPreview}
                  className="font-medium text-gray-600 hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-400"
                >
                  CV
                </button>
              </li>
            </ul>
          </nav>

          <ThemeToggle />

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle menu"
            className="md:hidden rounded-md p-2 text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="md:hidden border-t border-gray-200 dark:border-gray-800">
          <ul className="container mx-auto max-w-4xl px-6 py-3 flex flex-col gap-3 text-sm">
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={() => setMenuOpen(false)}
                  className={`font-medium ${
                    active === item.id ? "text-blue-600 dark:text-blue-400" : "text-gray-600 dark:text-gray-400"
                  }`}
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  openCVPreview();
                }}
                className="font-medium text-gray-600 dark:text-gray-400"
              >
                CV (PDF)
              </button>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
};

export const Hero = () => {
  const openCVPreview = useCVPreview();

  return (
    <section id="about" className="mb-14 scroll-mt-24 pt-4">
      <div className="flex flex-col-reverse sm:flex-row items-start justify-between gap-6">
        <div>
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white">{contact.name}</h1>
          <p className="text-lg text-gray-600 mt-1 dark:text-gray-400">
            {contact.role} at {contact.institution}
          </p>
          <p className="mt-4 text-gray-700 leading-relaxed max-w-2xl dark:text-gray-300">{contact.tagline}</p>

          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-gray-500 dark:text-gray-400">
            <a href={contact.scholar} target="_blank" rel="noopener noreferrer" className="flex items-center hover:text-blue-600 dark:hover:text-blue-400">
              <GoogleScholarIcon className="mr-1.5" /> Google Scholar
            </a>
            <a href={contact.orcid} target="_blank" rel="noopener noreferrer" className="flex items-center hover:text-blue-600 dark:hover:text-blue-400">
              <OrcidIcon className="mr-1.5" /> ORCID
            </a>
            <a href={contact.github} target="_blank" rel="noopener noreferrer" className="flex items-center hover:text-blue-600 dark:hover:text-blue-400">
              <GithubIcon className="mr-1.5" /> GitHub
            </a>
            <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center hover:text-blue-600 dark:hover:text-blue-400">
              <LinkedinIcon className="mr-1.5" /> LinkedIn
            </a>
            <a href={`mailto:${contact.email}`} className="flex items-center hover:text-blue-600 dark:hover:text-blue-400">
              <EmailIcon className="mr-1.5" /> Email
            </a>
            <button type="button" onClick={openCVPreview} className="flex items-center hover:text-blue-600 dark:hover:text-blue-400">
              <CVIcon className="mr-1.5" /> CV (PDF)
            </button>
          </div>
        </div>
        <img
          src="/profile-photo.jpg"
          alt={contact.name}
          width="176"
          height="176"
          className="rounded-full w-32 h-32 sm:w-44 sm:h-44 object-cover ring-4 ring-white shadow-lg border border-gray-200 dark:border-gray-800 dark:ring-gray-900 flex-shrink-0"
        />
      </div>
    </section>
  );
};

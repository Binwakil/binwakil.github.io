import { contact } from "../data/profile";
import { GithubIcon, LinkedinIcon, GoogleScholarIcon, OrcidIcon, EmailIcon } from "./Icons";

export const Footer = () => (
  <footer className="border-t border-gray-200 mt-4 py-8 text-center text-sm text-gray-500 dark:border-gray-800 dark:text-gray-500">
    <div className="flex justify-center gap-4 mb-3">
      <a href={contact.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="hover:text-blue-600 dark:hover:text-blue-400">
        <GithubIcon />
      </a>
      <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="hover:text-blue-600 dark:hover:text-blue-400">
        <LinkedinIcon />
      </a>
      <a href={contact.scholar} target="_blank" rel="noopener noreferrer" aria-label="Google Scholar" className="hover:text-blue-600 dark:hover:text-blue-400">
        <GoogleScholarIcon />
      </a>
      <a href={contact.orcid} target="_blank" rel="noopener noreferrer" aria-label="ORCID" className="hover:text-blue-600 dark:hover:text-blue-400">
        <OrcidIcon />
      </a>
      <a href={`mailto:${contact.email}`} aria-label="Email" className="hover:text-blue-600 dark:hover:text-blue-400">
        <EmailIcon />
      </a>
    </div>
    © {new Date().getFullYear()} {contact.name}. Built with React, Vite &amp; Tailwind CSS.
  </footer>
);

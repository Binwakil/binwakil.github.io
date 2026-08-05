import { createContext, useContext, useEffect, useRef, useState } from "react";
import { contact } from "../data/profile";
import { CloseIcon, DownloadIcon, PrinterIcon, LinkIcon } from "./Icons";

const CVPreviewContext = createContext(() => {});

export const useCVPreview = () => useContext(CVPreviewContext);

export const CVPreviewProvider = ({ children }) => {
  const [open, setOpen] = useState(false);
  const closeButtonRef = useRef(null);
  const iframeRef = useRef(null);
  const dialogRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setOpen(false);
        return;
      }
      if (e.key !== "Tab" || !dialogRef.current) return;
      const focusable = dialogRef.current.querySelectorAll(
        'a[href], button:not([disabled])'
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [open]);

  const handlePrint = () => {
    try {
      iframeRef.current?.contentWindow?.focus();
      iframeRef.current?.contentWindow?.print();
    } catch {
      window.open(contact.cvFile, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <CVPreviewContext.Provider value={() => setOpen(true)}>
      {children}
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-3 sm:p-6"
          onClick={() => setOpen(false)}
        >
          <div
            ref={dialogRef}
            className="flex h-full w-full max-w-4xl flex-col overflow-hidden rounded-lg bg-white shadow-2xl dark:bg-gray-900"
            role="dialog"
            aria-modal="true"
            aria-label={`${contact.name} CV preview`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-2 border-b border-gray-200 px-4 py-3 dark:border-gray-800">
              <h2 className="truncate text-sm font-semibold text-gray-900 sm:text-base dark:text-white">
                {contact.name}: CV Preview
              </h2>
              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrint}
                  className="hidden sm:flex items-center gap-1.5 rounded-md border border-gray-300 px-3 py-1.5 text-xs font-medium text-gray-700 hover:bg-gray-100 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800"
                >
                  <PrinterIcon /> Print
                </button>
                <a
                  href={contact.cvFile}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden sm:flex items-center gap-1.5 rounded-md border border-gray-300 px-3 py-1.5 text-xs font-medium text-gray-700 hover:bg-gray-100 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800"
                >
                  <LinkIcon /> Open in Tab
                </a>
                <a
                  href={contact.cvFile}
                  download
                  className="flex items-center gap-1.5 rounded-md bg-gray-900 px-3 py-1.5 text-xs font-medium text-white hover:bg-gray-700 dark:bg-white dark:text-gray-900 dark:hover:bg-gray-200"
                >
                  <DownloadIcon /> Download
                </a>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close preview"
                  className="rounded-md p-1.5 text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800"
                >
                  <CloseIcon />
                </button>
              </div>
            </div>

            <iframe
              ref={iframeRef}
              src={contact.cvFile}
              title={`${contact.name} CV preview`}
              className="min-h-0 flex-1 bg-gray-100 dark:bg-gray-800"
            />

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-gray-200 px-4 py-2 text-xs text-gray-500 dark:border-gray-800 dark:text-gray-500 sm:hidden">
              <span>Trouble viewing on mobile?</span>
              <div className="flex gap-3">
                <a href={contact.cvFile} target="_blank" rel="noopener noreferrer" className="underline">
                  Open in tab
                </a>
                <a href={contact.cvFile} download className="underline">
                  Download
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </CVPreviewContext.Provider>
  );
};

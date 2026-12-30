import { useState } from 'react';

const IMAGE_EXTS = ['.png', '.jpg', '.jpeg', '.webp'];

export default function CertificateModal({
  open,
  setOpen,
  title,
  issuer,
  previewSrc,
  downloadSrc,
}) {
  const isImage = IMAGE_EXTS.some((ext) => previewSrc.toLowerCase().endsWith(ext));

  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-[50] bg-black/70 backdrop-blur-sm flex items-center justify-center p-6 sm:p-10"
          onClick={() => setOpen(false)}
        >
          <div
            className="glass rounded-2xl border border-[var(--accent-border)] w-full max-w-2xl flex flex-col overflow-hidden relative shadow-2xl shadow-black/40"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-6 border-b border-[var(--border-color)] flex flex-col shrink-0 gap-2">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-[var(--text-primary)]">{title}</h3>
                <button
                  onClick={() => setOpen(false)}
                  className="rounded-full p-1.5 hover:bg-white/10 transition-colors shrink-0"
                  aria-label="Close"
                >
                  <svg className="w-5 h-5 text-[var(--text-secondary)]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                </button>
              </div>
              <p className="text-[var(--text-secondary)] text-sm">{issuer}</p>
            </div>
            <div className="p-4 sm:p-6 overflow-y-auto max-h-[70vh]">
              {isImage ? (
                <img
                  src={previewSrc}
                  alt={`${title} certificate`}
                  className="w-full h-auto rounded-lg border border-[var(--border-color)]"
                />
              ) : (
                <div className="flex flex-col items-center justify-center gap-3 p-8 min-h-[200px]">
                  <div className="doc">PDF</div>
                  <div className="flex flex-col items-center gap-1">
                    <div className="text-[var(--text-primary)] font-semibold text-sm">Certificate</div>
                    <div className="text-[var(--text-secondary)] text-xs">{issuer}</div>
                  </div>
                </div>
              )}
            </div>
            <div className="p-6 flex gap-3 shrink-0">
              <a
                href={downloadSrc}
                download
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--accent)] text-[#07090f] font-semibold px-4 py-3 border border-[var(--accent)]/60 hover:bg-[var(--accent)]/90 transition-all duration-300"
              >
                Download Certificate
              </a>
              <button
                onClick={() => setOpen(false)}
                className="flex-shrink-0 rounded-xl bg-white/10 border border-[var(--border-color)] px-4 py-3 text-[var(--text-secondary)] hover:bg-white/5 transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

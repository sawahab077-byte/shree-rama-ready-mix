// Gmail-style envelope: a solid envelope body with the flap drawn as an "M",
// so the mail button reads as mail at a glance instead of a thin outline icon.
export function MailMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <rect x="1.9" y="5.2" width="20.2" height="13.6" rx="3.1" fill="currentColor" />
      <path
        d="M5.1 16.6V9.1L12 14.3l6.9-5.2v7.5"
        className="mail-mark-flap"
        strokeWidth={2.4}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

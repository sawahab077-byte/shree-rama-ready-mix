// Gmail's own mark: the envelope "M" in Google's four colours, drawn inline so the
// floating mail button is recognisable as the Gmail logo without an icon pack.
// The viewBox is cropped to the mark's own bounds (plus a hair of padding) so the M
// fills the icon box instead of floating small inside it.
const legs = {
  red: "M4.5 8.2v12.4",
  blue: "M23.5 8.2v12.4",
  yellow: "M4.5 8.2 14 16.4",
  green: "M14 16.4 23.5 8.2",
} as const;

const colors = {
  red: "var(--gmail-red)",
  blue: "var(--gmail-blue)",
  yellow: "var(--gmail-yellow)",
  green: "var(--gmail-green)",
} as const;

export function MailMark({ className }: { className?: string }) {
  return (
    <svg viewBox="2.05 5.75 23.9 17.3" fill="none" aria-hidden="true" className={className}>
      <g strokeWidth={3.7} strokeLinecap="round" strokeLinejoin="round">
        <path d={legs.red} style={{ stroke: colors.red }} />
        <path d={legs.blue} style={{ stroke: colors.blue }} />
        <path d={legs.yellow} style={{ stroke: colors.yellow }} />
        <path d={legs.green} style={{ stroke: colors.green }} />
      </g>
    </svg>
  );
}

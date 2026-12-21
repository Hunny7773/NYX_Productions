export function Reveal({ children, className = "" }: { children: React.ReactNode; className?: string; delay?: number }) {
  return <div className={`${className} reveal reveal-visible`} style={{ opacity: 1, transform: "none", visibility: "visible" }}>{children}</div>;
}

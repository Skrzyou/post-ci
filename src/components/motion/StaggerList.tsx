export function StaggerList({ children, className }: { children: React.ReactNode[]; className?: string }) {
  return (
    <ul className={className}>
      {children.map((c, i) => (
        <li key={i}>{c}</li>
      ))}
    </ul>
  );
}

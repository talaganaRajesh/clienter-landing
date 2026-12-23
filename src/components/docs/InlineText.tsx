/** Docs and help copy marks UI labels with **bold**. Render that as <strong>. */
export function InlineText({ children }: { children: string }) {
  return (
    <>
      {children
        .split(/\*\*(.+?)\*\*/g)
        .map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part))}
    </>
  )
}

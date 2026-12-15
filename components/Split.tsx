import { Children, Fragment, isValidElement, type ElementType, type ReactNode } from "react";

export type SplitMode = "chars" | "words" | "fade" | "flip";

/**
 * Pre-renders text as word / character spans so GSAP can animate them
 * (see Animations.tsx). Inline elements such as <img> and <br> pass through.
 * For chars/flip the visual pieces are aria-hidden and a visually hidden copy
 * of the sentence is read by screen readers instead.
 */
export function Split({
  as: Tag = "span",
  mode,
  className,
  children,
}: {
  as?: ElementType;
  mode: SplitMode;
  className?: string;
  children: ReactNode;
}) {
  const perChar = mode === "chars" || mode === "flip";
  let key = 0;

  const splitText = (text: string): ReactNode[] =>
    text.split(/(\s+)/).flatMap((t): ReactNode[] => {
      if (!t) return [];
      if (!t.trim()) return [" "];
      const outer = mode === "fade" || mode === "flip" ? "w" : "m";
      if (!perChar)
        return [
          <span key={key++} className={outer}>
            <span className="w">{t}</span>
          </span>,
        ];
      return [
        <span key={key++} className={outer} aria-hidden="true">
          {[...t].map((c, i) => (
            <span key={i} className="c">
              {c}
            </span>
          ))}
        </span>,
      ];
    });

  const walk = (nodes: ReactNode): ReactNode[] =>
    Children.toArray(nodes).flatMap((n) => {
      if (typeof n === "string" || typeof n === "number") return splitText(String(n));
      return [n];
    });

  const plain = (nodes: ReactNode): string =>
    Children.toArray(nodes)
      .map((n) => {
        if (typeof n === "string" || typeof n === "number") return String(n);
        if (isValidElement(n) && n.type === "br") return " ";
        if (isValidElement<{ children?: ReactNode }>(n)) return plain(n.props.children);
        return "";
      })
      .join("")
      .replace(/\s+/g, " ")
      .trim();

  return (
    <Tag className={className} data-split={mode}>
      {perChar && <span className="sr-only">{plain(children)}</span>}
      {walk(children).map((n, i) => (
        <Fragment key={i}>{n}</Fragment>
      ))}
    </Tag>
  );
}

import type { ReactNode } from "react";

export default function Prose({ children }: { children: ReactNode }) {
  return (
    <div className="max-w-3xl space-y-4 text-sm leading-relaxed text-muted md:text-base [&_h2]:mt-8 [&_h2]:font-display [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-cream md:[&_h2]:text-2xl [&_li]:ml-5 [&_li]:list-disc [&_strong]:text-cream [&_a]:text-gold [&_a]:underline [&_a]:underline-offset-4">
      {children}
    </div>
  );
}

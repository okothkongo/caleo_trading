import Form from "next/form";
import { Search } from "lucide-react";

export default function SearchForm({ className = "", defaultValue }: { className?: string; defaultValue?: string }) {
  return (
    <Form action="/search" className={`relative ${className}`} role="search">
      <label htmlFor="site-search" className="sr-only">
        Search drinks
      </label>
      <input
        id="site-search"
        name="q"
        type="search"
        defaultValue={defaultValue}
        placeholder="Search whisky, wine, gin…"
        className="h-11 w-full rounded-full border border-line bg-surface pr-12 pl-4 text-sm text-cream placeholder:text-muted focus:border-gold focus:outline-none"
      />
      <button
        type="submit"
        aria-label="Search"
        className="absolute top-1 right-1 grid size-9 place-items-center rounded-full bg-gold text-ink hover:bg-gold-light"
      >
        <Search className="size-4" />
      </button>
    </Form>
  );
}

"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";

interface SearchBarProps {
  variant: "header" | "hero" | "page";
  initialQuery?: string;
}

export default function SearchBar({
  variant,
  initialQuery = "",
}: SearchBarProps) {
  const [query, setQuery] = useState(initialQuery);
  const router = useRouter();

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const q = query.trim();
    if (q) router.push(`/search?q=${encodeURIComponent(q)}`);
  }

  if (variant === "hero") {
    return (
      <form onSubmit={handleSubmit} className="flex gap-2 w-full max-w-lg">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search articles — e.g. resume tips, AI tools…"
          className="flex-1 px-4 py-3 text-base border border-surface-200 rounded-lg focus:outline-none focus:border-brand-blue bg-white text-surface-800 placeholder:text-surface-400"
        />
        <button
          type="submit"
          className="px-5 py-3 bg-brand-blue text-white text-base font-semibold rounded-lg hover:bg-brand-dark transition-colors flex-shrink-0"
        >
          Search
        </button>
      </form>
    );
  }

  if (variant === "page") {
    return (
      <form onSubmit={handleSubmit} className="flex gap-2 w-full">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search articles…"
          className="flex-1 px-4 py-3 text-base border border-surface-200 rounded-lg focus:outline-none focus:border-brand-blue bg-white text-surface-800 placeholder:text-surface-400"
        />
        <button
          type="submit"
          className="px-5 py-3 bg-brand-blue text-white text-base font-semibold rounded-lg hover:bg-brand-dark transition-colors flex-shrink-0"
        >
          Search
        </button>
      </form>
    );
  }

  // header variant
  return (
    <form onSubmit={handleSubmit} className="flex gap-1.5 w-full">
      <input
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search…"
        className="flex-1 px-3 py-1.5 text-sm border border-surface-200 rounded-md focus:outline-none focus:border-brand-blue bg-white text-surface-800 placeholder:text-surface-400 min-w-0"
      />
      <button
        type="submit"
        className="px-3 py-1.5 bg-brand-blue text-white text-sm font-medium rounded-md hover:bg-brand-dark transition-colors flex-shrink-0"
        aria-label="Search"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      </button>
    </form>
  );
}

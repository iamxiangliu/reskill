"use client";

import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function HeroSection() {
  const [query, setQuery] = useState("");
  const router = useRouter();

  function handleSearch(e: FormEvent) {
    e.preventDefault();
    if (query.trim()) router.push(`/search?q=${encodeURIComponent(query.trim())}`);
  }

  return (
    <section className="bg-white border-b border-surface-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
        <div className="max-w-3xl">
          {/* Eyebrow */}
          <p className="inline-flex items-center gap-2 text-xs font-semibold text-brand-blue uppercase tracking-widest mb-5">
            <span className="inline-block w-1.5 h-1.5 bg-brand-blue rounded-full" />
            ReSkill — Established 2031
          </p>

          {/* Headline */}
          <h1 className="text-5xl sm:text-6xl font-bold text-surface-800 leading-[1.08] tracking-tight mb-5">
            Your Future Career
            <br />
            <span className="text-brand-blue">Starts Here.</span>
          </h1>

          {/* Subtitle */}
          <p className="text-xl text-surface-600 leading-relaxed mb-8 max-w-xl">
            Personalized guidance for workers navigating automation and AI
            disruption. Find your path forward in the 2038 economy.
          </p>

          {/* Search bar */}
          <form onSubmit={handleSearch} className="flex gap-2 max-w-lg mb-8">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Job title, skill, or career path…"
              className="flex-1 px-4 py-3 text-base border border-surface-200 rounded-lg focus:outline-none focus:border-brand-blue text-surface-800 placeholder:text-surface-400"
            />
            <button
              type="submit"
              className="px-5 py-3 bg-brand-blue text-white font-semibold rounded-lg hover:bg-brand-dark transition-colors flex-shrink-0"
            >
              Explore
            </button>
          </form>

          {/* CTA buttons */}
          <div className="flex flex-wrap gap-3 mb-10">
            <Link
              href="/category/emerging-roles"
              className="px-5 py-2.5 border-2 border-brand-blue text-brand-blue text-sm font-semibold rounded-lg hover:bg-brand-light transition-colors"
            >
              Explore Careers
            </Link>
            <Link
              href="/#assessment"
              className="px-5 py-2.5 border-2 border-surface-200 text-surface-600 text-sm font-semibold rounded-lg hover:border-brand-blue hover:text-brand-blue transition-colors"
            >
              Take AI Risk Assessment
            </Link>
            <Link
              href="/category/career-transition"
              className="px-5 py-2.5 border-2 border-surface-200 text-surface-600 text-sm font-semibold rounded-lg hover:border-brand-blue hover:text-brand-blue transition-colors"
            >
              Start Reskilling
            </Link>
          </div>

          {/* Trust line */}
          <p className="text-sm text-surface-400">
            Trusted by{" "}
            <span className="font-semibold text-surface-600">2.3M+ workers</span>{" "}
            in 47 countries · Updated with live labor market data
          </p>
        </div>
      </div>
    </section>
  );
}

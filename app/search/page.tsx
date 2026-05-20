"use client";

import { Suspense, useState, useMemo, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { articles } from "@/data/articles";
import { categories } from "@/data/categories";
import { roles } from "@/data/roles";
import { filterArticles, paginateArticles, getTotalPages } from "@/lib/search";
import SearchBar from "@/components/search/SearchBar";
import FilterBar from "@/components/filters/FilterBar";
import ArticleGrid from "@/components/articles/ArticleGrid";
import Pagination from "@/components/articles/Pagination";

const PER_PAGE = 9;

function SearchResults() {
  const searchParams = useSearchParams();
  const urlQuery = searchParams.get("q") ?? "";

  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [activeRole, setActiveRole] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);

  // Reset page when URL query changes
  useEffect(() => {
    setCurrentPage(1);
    setActiveCategory(null);
    setActiveRole(null);
  }, [urlQuery]);

  const filtered = useMemo(
    () =>
      filterArticles(articles, {
        query: urlQuery,
        categorySlug: activeCategory,
        roleSlug: activeRole,
      }),
    [urlQuery, activeCategory, activeRole]
  );

  const totalPages = getTotalPages(filtered.length, PER_PAGE);
  const paged = paginateArticles(filtered, currentPage, PER_PAGE);

  function handleCategoryChange(slug: string | null) {
    setActiveCategory(slug);
    setCurrentPage(1);
  }

  function handleRoleChange(slug: string | null) {
    setActiveRole(slug);
    setCurrentPage(1);
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Search bar */}
      <div className="mb-8">
        <SearchBar variant="page" initialQuery={urlQuery} />
      </div>

      {/* Results header */}
      {urlQuery && (
        <p className="text-surface-600 mb-6">
          {filtered.length} result{filtered.length !== 1 ? "s" : ""} for{" "}
          <span className="font-semibold text-surface-800">
            &ldquo;{urlQuery}&rdquo;
          </span>
        </p>
      )}

      {/* Filters */}
      <div className="mb-8">
        <FilterBar
          categories={categories}
          roles={roles}
          activeCategory={activeCategory}
          activeRole={activeRole}
          onCategoryChange={handleCategoryChange}
          onRoleChange={handleRoleChange}
        />
      </div>

      <ArticleGrid
        articles={paged}
        emptyMessage={
          urlQuery
            ? `No articles found for "${urlQuery}".`
            : "Enter a search term to find articles."
        }
      />

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
      />
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="h-12 bg-surface-100 rounded-lg animate-pulse mb-8" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="h-64 bg-surface-100 rounded-lg animate-pulse"
              />
            ))}
          </div>
        </div>
      }
    >
      <SearchResults />
    </Suspense>
  );
}

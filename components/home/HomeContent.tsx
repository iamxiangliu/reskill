"use client";

import { useState, useMemo } from "react";
import { Article } from "@/lib/types";
import { categories } from "@/data/categories";
import { roles } from "@/data/roles";
import { filterArticles, paginateArticles, getTotalPages } from "@/lib/search";
import FilterBar from "@/components/filters/FilterBar";
import ArticleGrid from "@/components/articles/ArticleGrid";
import Pagination from "@/components/articles/Pagination";

const PER_PAGE = 9;

interface HomeContentProps {
  articles: Article[];
  initialCategory?: string | null;
  locked?: boolean;
}

export default function HomeContent({
  articles,
  initialCategory = null,
  locked = false,
}: HomeContentProps) {
  const [activeCategory, setActiveCategory] = useState<string | null>(
    initialCategory
  );
  const [activeRole, setActiveRole] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);

  const filtered = useMemo(
    () =>
      filterArticles(articles, {
        categorySlug: activeCategory,
        roleSlug: activeRole,
        query: "",
      }),
    [articles, activeCategory, activeRole]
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
    <div>
      <FilterBar
        categories={categories}
        roles={roles}
        activeCategory={activeCategory}
        activeRole={activeRole}
        lockedCategory={locked ? initialCategory : null}
        onCategoryChange={handleCategoryChange}
        onRoleChange={handleRoleChange}
      />

      <div className="mt-8">
        <p className="text-sm text-surface-400 mb-4">
          {filtered.length} article{filtered.length !== 1 ? "s" : ""}
        </p>
        <ArticleGrid
          articles={paged}
          emptyMessage="No articles match your current filters."
        />
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />
      </div>
    </div>
  );
}

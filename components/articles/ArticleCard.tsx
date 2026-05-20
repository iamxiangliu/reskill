import Link from "next/link";
import { Article } from "@/lib/types";
import { categories } from "@/data/categories";
import { formatDate } from "@/lib/utils";

interface ArticleCardProps {
  article: Article;
  showCategory?: boolean;
  size?: "standard" | "large";
}

export default function ArticleCard({
  article,
  showCategory = true,
  size = "standard",
}: ArticleCardProps) {
  const category = categories.find((c) => c.id === article.categoryId);

  return (
    <Link
      href={`/article/${article.slug}`}
      className="group flex flex-col bg-white border border-surface-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow"
    >
      {/* Thumbnail gradient */}
      <div
        className={`w-full bg-gradient-to-br ${category?.gradient ?? "from-gray-400 to-gray-600"} flex-shrink-0 ${
          size === "large" ? "h-52" : "h-44"
        }`}
        aria-hidden="true"
      >
        <div className="w-full h-full flex items-center justify-center opacity-20">
          <svg
            className="w-16 h-16 text-white"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1}
              d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
            />
          </svg>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-4">
        {showCategory && category && (
          <span className="inline-block text-xs font-semibold uppercase tracking-wide text-brand-blue bg-brand-light px-2 py-0.5 rounded mb-2 self-start">
            {category.label}
          </span>
        )}

        <h2
          className={`font-semibold text-surface-800 group-hover:text-brand-blue transition-colors line-clamp-2 leading-snug mb-2 ${
            size === "large" ? "text-lg" : "text-base"
          }`}
        >
          {article.title}
        </h2>

        <p className="text-sm text-surface-600 line-clamp-2 flex-1 mb-3">
          {article.description}
        </p>

        <div className="flex items-center gap-2 text-xs text-surface-400 mt-auto">
          <span>{formatDate(article.publishedAt)}</span>
          <span>·</span>
          <span>{article.readTimeMinutes} min read</span>
        </div>
      </div>
    </Link>
  );
}

import Link from "next/link";
import { Article } from "@/lib/types";
import { categories } from "@/data/categories";
import { formatDate } from "@/lib/utils";

interface BlogSectionProps {
  articles: Article[];
}

export default function BlogSection({ articles }: BlogSectionProps) {
  return (
    <section id="blog" className="bg-white border-b border-surface-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-xs font-semibold text-brand-blue uppercase tracking-widest mb-2">
              Career Guidance
            </p>
            <h2 className="text-3xl font-bold text-surface-800">
              Latest from the AI Economy
            </h2>
          </div>
          <Link
            href="/category/career-survival"
            className="hidden sm:inline-block text-sm font-semibold text-brand-blue hover:text-brand-dark transition-colors"
          >
            View all articles →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {articles.map((article) => {
            const category = categories.find((c) => c.id === article.categoryId);
            return (
              <Link
                key={article.id}
                href={`/article/${article.slug}`}
                className="group flex flex-col bg-white border border-surface-200 rounded-xl overflow-hidden hover:shadow-md transition-shadow"
              >
                {/* Thumbnail */}
                <div
                  className={`w-full h-36 bg-gradient-to-br ${category?.gradient ?? "from-gray-400 to-gray-600"} flex-shrink-0`}
                />

                {/* Content */}
                <div className="flex flex-col flex-1 p-4">
                  {category && (
                    <span className="text-xs font-semibold uppercase tracking-wide text-brand-blue bg-brand-light px-2 py-0.5 rounded mb-2 self-start">
                      {category.label}
                    </span>
                  )}
                  <h3 className="text-sm font-semibold text-surface-800 group-hover:text-brand-blue transition-colors leading-snug line-clamp-3 flex-1">
                    {article.title}
                  </h3>
                  <p className="text-xs text-surface-400 mt-3">
                    {formatDate(article.publishedAt)} · {article.readTimeMinutes} min
                  </p>
                </div>
              </Link>
            );
          })}
        </div>

        <div className="text-center mt-8 sm:hidden">
          <Link
            href="/category/career-survival"
            className="text-sm font-semibold text-brand-blue hover:text-brand-dark"
          >
            View all articles →
          </Link>
        </div>
      </div>
    </section>
  );
}

import Link from "next/link";
import { Article } from "@/lib/types";
import { categories } from "@/data/categories";
import { formatDate } from "@/lib/utils";

interface FeaturedArticleProps {
  article: Article;
}

export default function FeaturedArticle({ article }: FeaturedArticleProps) {
  const category = categories.find((c) => c.id === article.categoryId);

  return (
    <section className="bg-white border-b border-surface-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <p className="text-xs font-semibold text-brand-blue uppercase tracking-widest mb-8">
          Featured Article
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          {/* Thumbnail */}
          <div
            className={`w-full h-72 rounded-2xl bg-gradient-to-br ${category?.gradient ?? "from-blue-500 to-blue-700"} flex items-end p-6`}
          >
            <span className="inline-block text-xs font-semibold uppercase tracking-wide text-white/80 bg-white/20 px-2.5 py-1 rounded">
              {category?.label}
            </span>
          </div>

          {/* Content */}
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold text-surface-800 leading-tight mb-4">
              {article.title}
            </h2>
            <p className="text-lg text-surface-600 leading-relaxed mb-6">
              {article.description}
            </p>
            <div className="flex items-center gap-3 text-sm text-surface-400 mb-8">
              <span>{formatDate(article.publishedAt)}</span>
              <span>·</span>
              <span>{article.readTimeMinutes} min read</span>
              <span>·</span>
              <span>ReSkill Editorial</span>
            </div>
            <Link
              href={`/article/${article.slug}`}
              className="inline-block px-6 py-3 bg-brand-blue text-white font-semibold rounded-lg hover:bg-brand-dark transition-colors"
            >
              Read Article →
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

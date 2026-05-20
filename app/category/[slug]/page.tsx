import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { categories } from "@/data/categories";
import { articles } from "@/data/articles";
import { formatDate } from "@/lib/utils";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const category = categories.find((c) => c.slug === slug);
  if (!category) return {};
  return {
    title: `${category.label} — ReSkill`,
    description: category.description,
  };
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params;
  const category = categories.find((c) => c.slug === slug);
  if (!category) notFound();

  const categoryArticles = articles.filter((a) => a.categoryId === category.id);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="mb-10 pb-8 border-b border-surface-200">
        <Link
          href="/"
          className="text-sm text-surface-400 hover:text-brand-blue transition-colors mb-4 inline-block"
        >
          ← Back to Home
        </Link>
        <p className="text-xs font-semibold text-brand-blue uppercase tracking-widest mb-2">
          Topic
        </p>
        <h1 className="text-4xl font-bold text-surface-800 mb-3">
          {category.label}
        </h1>
        <p className="text-lg text-surface-600 max-w-xl">{category.description}</p>
      </div>

      {/* Article grid */}
      {categoryArticles.length === 0 ? (
        <p className="text-surface-400 py-12 text-center">No articles yet.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categoryArticles.map((article) => (
            <Link
              key={article.id}
              href={`/article/${article.slug}`}
              className="group flex flex-col bg-white border border-surface-200 rounded-xl overflow-hidden hover:shadow-md transition-shadow"
            >
              <div
                className={`w-full h-44 bg-gradient-to-br ${category.gradient}`}
              />
              <div className="flex flex-col flex-1 p-5">
                <h2 className="text-base font-semibold text-surface-800 group-hover:text-brand-blue transition-colors line-clamp-2 leading-snug mb-2">
                  {article.title}
                </h2>
                <p className="text-sm text-surface-600 line-clamp-2 flex-1 mb-3">
                  {article.description}
                </p>
                <p className="text-xs text-surface-400">
                  {formatDate(article.publishedAt)} · {article.readTimeMinutes} min read
                </p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

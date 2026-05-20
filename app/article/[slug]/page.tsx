import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { articles } from "@/data/articles";
import { categories } from "@/data/categories";
import { formatDate } from "@/lib/utils";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = articles.find((a) => a.slug === slug);
  if (!article) return {};
  return {
    title: `${article.title} — ReSkill`,
    description: article.description,
  };
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = articles.find((a) => a.slug === slug);
  if (!article) notFound();

  const category = categories.find((c) => c.id === article.categoryId);
  const related = articles
    .filter((a) => a.id !== article.id && a.categoryId === article.categoryId)
    .slice(0, 3);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Main content */}
        <article className="lg:col-span-2">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-surface-400 mb-6">
            <Link href="/" className="hover:text-brand-blue transition-colors">
              Home
            </Link>
            <span>›</span>
            {category && (
              <>
                <Link
                  href={`/category/${category.slug}`}
                  className="hover:text-brand-blue transition-colors"
                >
                  {category.label}
                </Link>
                <span>›</span>
              </>
            )}
            <span className="text-surface-600 line-clamp-1">{article.title}</span>
          </nav>

          {/* Category chip */}
          {category && (
            <Link href={`/category/${category.slug}`}>
              <span className="inline-block text-xs font-semibold uppercase tracking-wide text-brand-blue bg-brand-light px-2 py-0.5 rounded mb-4 hover:bg-brand-blue hover:text-white transition-colors">
                {category.label}
              </span>
            </Link>
          )}

          {/* Title */}
          <h1 className="text-3xl sm:text-4xl font-bold text-surface-800 leading-tight mb-4">
            {article.title}
          </h1>

          {/* Meta */}
          <div className="flex items-center gap-3 text-sm text-surface-400 mb-8 pb-6 border-b border-surface-200">
            <span>{formatDate(article.publishedAt)}</span>
            <span>·</span>
            <span>{article.readTimeMinutes} min read</span>
            <span>·</span>
            <span>ReSkill Editorial Team</span>
          </div>

          {/* Thumbnail */}
          <div
            className={`w-full h-64 sm:h-80 rounded-2xl bg-gradient-to-br ${category?.gradient ?? "from-blue-500 to-blue-700"} mb-8 flex items-end p-6`}
            aria-hidden="true"
          >
            <span className="text-white/60 text-xs font-medium uppercase tracking-widest">
              ReSkill · 2038
            </span>
          </div>

          {/* Lead */}
          <p className="text-xl text-surface-600 leading-relaxed font-medium mb-10">
            {article.description}
          </p>

          {/* Content gate */}
          <div className="border border-surface-200 rounded-2xl p-10 text-center bg-surface-50">
            <p className="text-surface-800 font-semibold mb-2">
              Continue reading on ReSkill
            </p>
            <p className="text-sm text-surface-400 mb-6 max-w-xs mx-auto">
              Join 2.3M workers getting career guidance for the AI economy.
              Free to start.
            </p>
            <a
              href="#"
              className="inline-block px-6 py-3 bg-brand-blue text-white font-semibold rounded-lg hover:bg-brand-dark transition-colors"
            >
              Read Full Article — It&apos;s Free
            </a>
          </div>
        </article>

        {/* Sidebar */}
        <aside className="lg:col-span-1">
          <div className="sticky top-24 space-y-8">
            {/* Related */}
            {related.length > 0 && (
              <div>
                <h2 className="text-xs font-semibold text-surface-400 uppercase tracking-wider mb-4">
                  Related Articles
                </h2>
                <div className="space-y-3">
                  {related.map((a) => {
                    const cat = categories.find((c) => c.id === a.categoryId);
                    return (
                      <Link
                        key={a.id}
                        href={`/article/${a.slug}`}
                        className="group flex gap-3 items-start p-3 rounded-xl hover:bg-surface-50 border border-transparent hover:border-surface-200 transition-all"
                      >
                        <div
                          className={`w-14 h-14 flex-shrink-0 rounded-lg bg-gradient-to-br ${cat?.gradient ?? "from-gray-400 to-gray-600"}`}
                        />
                        <p className="text-sm font-medium text-surface-700 group-hover:text-brand-blue transition-colors line-clamp-3 leading-snug">
                          {a.title}
                        </p>
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Assessment CTA */}
            <div className="bg-brand-light rounded-2xl p-6 border border-brand-blue/20">
              <p className="text-xs font-semibold text-brand-blue uppercase tracking-wider mb-2">
                Free Tool
              </p>
              <h3 className="font-bold text-surface-800 mb-2">
                Is Your Career Safe?
              </h3>
              <p className="text-sm text-surface-600 mb-4">
                Get your AI displacement risk score in 30 seconds.
              </p>
              <Link
                href="/#assessment"
                className="inline-block w-full text-center px-4 py-2.5 bg-brand-blue text-white text-sm font-semibold rounded-lg hover:bg-brand-dark transition-colors"
              >
                Take the Assessment
              </Link>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

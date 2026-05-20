import { Article } from "@/lib/types";
import ArticleCard from "./ArticleCard";

interface ArticleGridProps {
  articles: Article[];
  emptyMessage?: string;
}

export default function ArticleGrid({
  articles,
  emptyMessage = "No articles found.",
}: ArticleGridProps) {
  if (articles.length === 0) {
    return (
      <div className="py-20 text-center">
        <p className="text-surface-400 text-lg">{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {articles.map((article) => (
        <ArticleCard key={article.id} article={article} />
      ))}
    </div>
  );
}

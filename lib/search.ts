import { Article, FilterState } from "./types";
import { categories } from "@/data/categories";
import { roles } from "@/data/roles";

export function filterArticles(
  articles: Article[],
  filter: FilterState
): Article[] {
  let result = [...articles];

  if (filter.query.trim()) {
    const q = filter.query.toLowerCase();
    result = result.filter(
      (a) =>
        a.title.toLowerCase().includes(q) ||
        a.description.toLowerCase().includes(q) ||
        a.tags.some((t) => t.toLowerCase().includes(q))
    );
  }

  if (filter.categorySlug) {
    const cat = categories.find((c) => c.slug === filter.categorySlug);
    if (cat) result = result.filter((a) => a.categoryId === cat.id);
  }

  if (filter.roleSlug && filter.roleSlug !== "all") {
    const role = roles.find((r) => r.slug === filter.roleSlug);
    if (role) result = result.filter((a) => a.roleIds.includes(role.id));
  }

  return result;
}

export function paginateArticles<T>(
  items: T[],
  page: number,
  perPage: number
): T[] {
  return items.slice((page - 1) * perPage, page * perPage);
}

export function getTotalPages(total: number, perPage: number): number {
  return Math.max(1, Math.ceil(total / perPage));
}

"use client";

import { Category, Role } from "@/lib/types";

interface FilterBarProps {
  categories: Category[];
  roles: Role[];
  activeCategory: string | null;
  activeRole: string | null;
  lockedCategory?: string | null;
  onCategoryChange: (slug: string | null) => void;
  onRoleChange: (slug: string | null) => void;
}

export default function FilterBar({
  categories,
  roles,
  activeCategory,
  activeRole,
  lockedCategory = null,
  onCategoryChange,
  onRoleChange,
}: FilterBarProps) {
  return (
    <div className="space-y-3">
      {/* Topic row */}
      <div>
        <p className="text-xs font-semibold text-surface-400 uppercase tracking-wider mb-2">
          Browse by topic
        </p>
        <div className="flex gap-2 flex-wrap">
          {lockedCategory === null && (
            <button
              onClick={() => onCategoryChange(null)}
              className={`px-3 py-1.5 text-sm rounded-full border transition-colors ${
                activeCategory === null
                  ? "bg-brand-blue text-white border-brand-blue"
                  : "bg-surface-100 text-surface-800 border-surface-200 hover:border-brand-blue hover:text-brand-blue"
              }`}
            >
              All Topics
            </button>
          )}
          {categories.map((cat) => {
            const isLocked = lockedCategory === cat.slug;
            const isActive = activeCategory === cat.slug;
            return (
              <button
                key={cat.id}
                onClick={() => {
                  if (!isLocked) onCategoryChange(isActive ? null : cat.slug);
                }}
                disabled={isLocked}
                className={`px-3 py-1.5 text-sm rounded-full border transition-colors ${
                  isActive || isLocked
                    ? "bg-brand-blue text-white border-brand-blue"
                    : "bg-surface-100 text-surface-800 border-surface-200 hover:border-brand-blue hover:text-brand-blue"
                } ${isLocked ? "cursor-default" : ""}`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Role row */}
      <div>
        <p className="text-xs font-semibold text-surface-400 uppercase tracking-wider mb-2">
          Browse by role
        </p>
        <div className="flex gap-2 flex-wrap">
          {roles.map((role) => {
            const isActive =
              activeRole === role.slug ||
              (role.slug === "all" && activeRole === null);
            return (
              <button
                key={role.id}
                onClick={() =>
                  onRoleChange(role.slug === "all" ? null : role.slug)
                }
                className={`px-3 py-1.5 text-sm rounded-full border transition-colors ${
                  isActive
                    ? "bg-brand-blue text-white border-brand-blue"
                    : "bg-surface-100 text-surface-800 border-surface-200 hover:border-brand-blue hover:text-brand-blue"
                }`}
              >
                {role.label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

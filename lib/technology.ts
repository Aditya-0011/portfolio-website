import {
  TechnologyCategory,
  TechnologyVisibility,
  type Technology,
  type TechnologyResponse,
} from "@/lib/objects";
import { getTechnologyCategoryLabel } from "@/lib/utils";

export const TECHNOLOGY_CATEGORY_ORDER = [
  TechnologyCategory.Language,
  TechnologyCategory.Frontend,
  TechnologyCategory.Backend,
  TechnologyCategory.Db,
  TechnologyCategory.Apis,
  TechnologyCategory.Cloud,
  TechnologyCategory.Tool,
  TechnologyCategory.Other,
] as const;

const KNOWN_CATEGORIES: readonly number[] = TECHNOLOGY_CATEGORY_ORDER;

const KNOWN_VISIBILITIES: readonly number[] = [
  TechnologyVisibility.Shown,
  TechnologyVisibility.Academic,
  TechnologyVisibility.Hidden,
];

export function normalizeTechnology(tech: TechnologyResponse): Technology {
  const legacyVisibility =
    tech.category === TechnologyCategory.Academics
      ? TechnologyVisibility.Academic
      : tech.category === TechnologyCategory.None
        ? TechnologyVisibility.Hidden
        : TechnologyVisibility.Shown;

  return {
    id: tech.id,
    name: tech.name,
    image_url: tech.image_url,
    fallback_image_url: tech.fallback_image_url,
    category: KNOWN_CATEGORIES.includes(tech.category)
      ? (tech.category as TechnologyCategory)
      : TechnologyCategory.Other,
    visibility: KNOWN_VISIBILITIES.includes(tech.visibility)
      ? (tech.visibility as TechnologyVisibility)
      : legacyVisibility,
  };
}

export type TechnologyGroup = {
  id: string;
  label: string;
  items: Technology[];
};

export function groupTechnologies(
  technologies: Technology[],
): TechnologyGroup[] {
  const shown = technologies.filter(
    (tech) => tech.visibility === TechnologyVisibility.Shown,
  );
  const groups: TechnologyGroup[] = TECHNOLOGY_CATEGORY_ORDER.map(
    (category) => ({
      id: category.toString(),
      label: getTechnologyCategoryLabel(category),
      items: shown.filter((tech) => tech.category === category),
    }),
  );

  groups.push({
    id: "academics",
    label: "Academics",
    items: technologies.filter(
      (tech) => tech.visibility === TechnologyVisibility.Academic,
    ),
  });

  return groups.filter(({ items }) => items.length > 0);
}

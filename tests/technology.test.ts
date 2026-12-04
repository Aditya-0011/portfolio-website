import { describe, expect, test } from "bun:test";
import * as v from "valibot";

import { TechnologiesResponseSchema } from "@/lib/objects";
import { groupTechnologies, normalizeTechnology } from "@/lib/technology";

const tech = (id: number, name: string, extra: Record<string, unknown>) => ({
  id,
  name,
  image_url: "https://example.com/a.svg",
  fallback_image_url: "https://example.com/a.png",
  ...extra,
});

const parse = (technologies: unknown[]) =>
  v
    .parse(TechnologiesResponseSchema, { technologies })
    .technologies.map(normalizeTechnology);

describe("technologies", () => {
  test("the schema accepts unknown and missing values", () => {
    const result = parse([
      tech(1, "Go", { category: 42, visibility: 9 }),
      tech(2, "Rust", {}),
      tech(3, "Zig", { category: "x", visibility: null }),
    ]);
    expect(result.map((t) => [t.category, t.visibility])).toEqual([
      [10, 1],
      [10, 1],
      [10, 1],
    ]);
  });

  test("legacy categories map to a visibility", () => {
    const result = parse([
      tech(1, "C", { category: 6 }),
      tech(2, "HTML 5", { category: 7 }),
      tech(3, "Go", { category: 4 }),
      tech(4, "Flask", { category: 6, visibility: 0 }),
    ]);
    expect(result.map((t) => [t.category, t.visibility])).toEqual([
      [10, 2],
      [10, 3],
      [4, 1],
      [10, 2],
    ]);
  });

  test("an explicit visibility wins over the legacy category", () => {
    const [result] = parse([tech(1, "MySQL", { category: 3, visibility: 2 })]);
    expect([result.category, result.visibility]).toEqual([3, 2]);
  });

  test("groups follow the display order with Academics last", () => {
    const groups = groupTechnologies(
      parse([
        tech(1, "MySQL", { category: 3, visibility: 2 }),
        tech(2, "PyTorch", { category: 10, visibility: 3 }),
        tech(3, "Docker", { category: 5, visibility: 1 }),
        tech(4, "gRPC", { category: 8, visibility: 1 }),
        tech(5, "Vercel", { category: 9, visibility: 1 }),
        tech(6, "Other Thing", { category: 10, visibility: 1 }),
        tech(7, "Go", { category: 4, visibility: 1 }),
        tech(8, "React.js", { category: 1, visibility: 1 }),
        tech(9, "Bun", { category: 2, visibility: 1 }),
        tech(10, "Redis", { category: 3, visibility: 1 }),
        tech(11, "Java", { category: 4, visibility: 2 }),
        tech(12, "C", { category: 6 }),
        tech(13, "CSS 3", { category: 7 }),
      ]),
    );
    expect(groups.map((g) => [g.label, g.items.map((t) => t.name)])).toEqual([
      ["Language", ["Go"]],
      ["Frontend", ["React.js"]],
      ["Backend", ["Bun"]],
      ["Data & Messaging", ["Redis"]],
      ["APIs & Protocols", ["gRPC"]],
      ["Cloud & Hosting", ["Vercel"]],
      ["DevOps & Tooling", ["Docker"]],
      ["Other", ["Other Thing"]],
      ["Academics", ["MySQL", "Java", "C"]],
    ]);
  });

  test("empty groups are left out", () => {
    expect(
      groupTechnologies(
        parse([tech(1, "PyTorch", { category: 10, visibility: 3 })]),
      ),
    ).toEqual([]);
  });
});

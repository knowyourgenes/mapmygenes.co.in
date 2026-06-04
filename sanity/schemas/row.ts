import { defineType, defineField } from "sanity";

export const row = defineType({
  name: "row",
  title: "Library Row",
  type: "document",
  fields: [
    defineField({
      name: "title",
      type: "string",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "slug",
      type: "slug",
      options: { source: "title", maxLength: 64 },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "theme",
      type: "string",
      description: "Short theme tag, e.g. What's hot this week",
    }),
    defineField({
      name: "blurb",
      type: "text",
      rows: 2,
      description: "Row description line.",
    }),
    defineField({ name: "order", type: "number", initialValue: 0 }),
  ],
  orderings: [
    {
      title: "Display order",
      name: "displayOrder",
      by: [{ field: "order", direction: "asc" }],
    },
  ],
  preview: { select: { title: "title", subtitle: "theme" } },
});

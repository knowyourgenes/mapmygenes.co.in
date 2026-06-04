import { defineType, defineField } from "sanity";

export const tile = defineType({
  name: "tile",
  title: "Tile (article)",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Title (question)",
      type: "string",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "slug",
      type: "slug",
      options: { source: "title", maxLength: 96 },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "row",
      type: "reference",
      to: [{ type: "row" }],
      validation: (r) => r.required(),
    }),
    defineField({
      name: "image",
      title: "Cover image",
      type: "image",
      options: { hotspot: true },
      description: "Shown on the card and at the top of the article.",
    }),
    defineField({
      name: "runtime",
      type: "string",
      description: "e.g. 5 min read",
    }),
    defineField({
      name: "hook",
      type: "text",
      rows: 2,
      description: "One-line logline that makes you click.",
    }),
    defineField({
      name: "shortAnswer",
      title: "Short answer (AEO)",
      type: "text",
      rows: 3,
      description: "The single self-contained sentence that answers the title.",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "body",
      title: "Synopsis / body",
      type: "text",
      rows: 8,
      description: "Full explainer. Separate paragraphs with a blank line.",
    }),
    defineField({
      name: "keyTakeaways",
      title: "Key takeaways",
      type: "array",
      of: [{ type: "string" }],
      description:
        "Scannable bullets (great for featured snippets and AI answers).",
    }),
    defineField({
      name: "faqs",
      title: "People also ask (FAQ)",
      type: "array",
      of: [
        defineField({
          name: "faq",
          type: "object",
          fields: [
            defineField({ name: "q", title: "Question", type: "string" }),
            defineField({ name: "a", title: "Answer", type: "text", rows: 2 }),
          ],
          preview: { select: { title: "q", subtitle: "a" } },
        }),
      ],
    }),
    defineField({
      name: "genesInPlay",
      type: "array",
      of: [{ type: "string" }],
      options: { layout: "tags" },
    }),
    defineField({
      name: "reviewedBy",
      type: "string",
      description: "Reviewer name + credential (trust signal).",
    }),
    defineField({
      name: "sources",
      type: "array",
      of: [{ type: "string" }],
      description: "References / citations.",
    }),
    defineField({
      name: "keywords",
      type: "array",
      of: [{ type: "string" }],
      options: { layout: "tags" },
      description: "SEO / AEO / GEO keywords.",
    }),
    defineField({
      name: "updatedAt",
      title: "Last reviewed",
      type: "datetime",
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
  preview: {
    select: { title: "title", runtime: "runtime", media: "image" },
    prepare: ({ title, runtime, media }) => ({
      title,
      subtitle: runtime ?? "",
      media,
    }),
  },
});

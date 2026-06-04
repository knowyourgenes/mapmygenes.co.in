import { defineType, defineField, defineArrayMember } from "sanity";

const linkArray = (name: string, title: string) =>
  defineField({
    name,
    title,
    type: "array",
    of: [
      defineArrayMember({
        type: "object",
        name: "link",
        fields: [
          defineField({
            name: "label",
            type: "string",
            validation: (r) => r.required(),
          }),
          defineField({
            name: "href",
            type: "string",
            validation: (r) => r.required(),
          }),
        ],
        preview: { select: { title: "label", subtitle: "href" } },
      }),
    ],
  });

export const homepage = defineType({
  name: "homepage",
  title: "Homepage & Site",
  type: "document",
  groups: [
    { name: "brand", title: "Brand & Browse bar" },
    { name: "billboard", title: "Billboard (hero)" },
    { name: "newsletter", title: "Newsletter" },
    { name: "footer", title: "Footer" },
  ],
  fields: [
    defineField({
      name: "brandName",
      type: "string",
      group: "brand",
      initialValue: "mapmygenes",
    }),
    defineField({
      name: "brandTld",
      type: "string",
      group: "brand",
      initialValue: ".co.in",
    }),
    defineField({
      name: "tagline",
      type: "string",
      group: "brand",
      description: "e.g. binge your biology",
    }),
    defineField({ name: "searchPlaceholder", type: "string", group: "brand" }),
    { ...linkArray("browseNav", "Browse bar links"), group: "brand" },

    defineField({
      name: "billboardKicker",
      type: "string",
      group: "billboard",
    }),
    defineField({ name: "billboardTitle", type: "string", group: "billboard" }),
    defineField({
      name: "billboardLogline",
      type: "text",
      rows: 3,
      group: "billboard",
    }),
    defineField({
      name: "billboardReadLabel",
      type: "string",
      group: "billboard",
    }),
    defineField({
      name: "featuredTile",
      type: "reference",
      to: [{ type: "tile" }],
      group: "billboard",
      description: "The tile the billboard buttons open.",
    }),

    defineField({
      name: "newsletterTitle",
      type: "string",
      group: "newsletter",
    }),
    defineField({
      name: "newsletterBody",
      type: "text",
      rows: 3,
      group: "newsletter",
    }),
    defineField({
      name: "newsletterPlaceholder",
      type: "string",
      group: "newsletter",
    }),
    defineField({ name: "newsletterCta", type: "string", group: "newsletter" }),

    defineField({
      name: "missionLine",
      type: "text",
      rows: 3,
      group: "footer",
    }),
    { ...linkArray("footerLinks", "Footer links"), group: "footer" },
    defineField({ name: "footerCopy", type: "string", group: "footer" }),
  ],
  preview: { prepare: () => ({ title: "Homepage & Site content" }) },
});

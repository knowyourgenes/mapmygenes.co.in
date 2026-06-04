import type { SchemaTypeDefinition } from "sanity";
import { homepage } from "./homepage";
import { row } from "./row";
import { tile } from "./tile";

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [homepage, row, tile],
};

import type { PageBlock } from "@/types/strapi";
import { Hero } from "@/components/blocks/Hero";

/**
 * Maps each dynamic-zone block to its React component, keyed by __component.
 * The switch narrows the discriminated union, so each block gets correct props.
 * Add a `case` here whenever you add a new block component.
 */
export function BlockRenderer({ blocks }: { blocks: PageBlock[] }) {
  return (
    <>
      {blocks.map((block) => {
        switch (block.__component) {
          case "sections.hero":
            return <Hero key={block.id} {...block} />;
          default:
            return null;
        }
      })}
    </>
  );
}

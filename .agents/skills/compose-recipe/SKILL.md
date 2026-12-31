---
name: compose-recipe
description: Compose a site-specific component from KD parts. Use when a website needs something like a contact row or game tile, or when it is unclear whether something belongs in the packages.
---

# Compose a recipe

A recipe is a site-specific component made of KD primitives and patterns. The website owns it. This repository shows it as a story, which proves the parts compose.

1. **Name the parts.** Map every visible piece of the design to a KD component or one of its slots. Done when nothing is left over, or each leftover is listed as a gap.
2. **Close the gaps in the right place.**
   - Useful without the domain word? Add it to the pattern through the `add-component` skill: a slot, a variant or a new pattern.
   - Only meaningful on this site? Keep it in the recipe.
3. **Compose.** Domain data comes in as props of the recipe and leaves it as neutral slots and texts. The recipe's own CSS is limited to layout: grid, flex, gap, width.
4. **Story.** Add it under "Recipes" in all three Storybooks with invented data. This repository is public, so real contacts stay out.
5. **Test the composition.** Check what only appears in combination: reading order, focus order, labels that name their target, 320px width.

Example: `ContactRow` is a `Row` with an `Avatar` in `media`, the name in `title`, the company in `meta`, and two `IconButton`s in `actions`. `Row` never learns what a contact is.

When a second website needs the same recipe, look for the generic pattern inside it and move that into the packages.

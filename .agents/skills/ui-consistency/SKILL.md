---
name: ui-consistency
description: >-
  Consistency rules for frontend components and motion in Next and WordPress builds. Use before
  creating or styling any button, tag, label, icon button, close button, card, modal, menu or popup;
  before adding or tuning an animation, transition, easing or duration; and immediately after
  importing a shadcn block, a third-party snippet or any component from outside the project. It
  defines one component per job reused everywhere, one project motion token set with no recreated
  easings, the import adaptation rule, and the reference homepage approach.
---

# UI consistency

The same thing looks and moves the same everywhere. If a visitor sees two different buttons for one job, it is a bug.

## Components

- One component per job: `Button`, `IconButton`, `Tag`, `Card`, `Modal`. Use them everywhere, including popup and menu close buttons, form buttons and slider controls.
- Never copy a component's styles onto a new `div` or `a`. Need a variation? Add a variant to the existing component.
- Before building anything new, search the project for an existing component that does the job and extend it.
- Build the homepage first as the reference. Every later page reuses its components and spacing.

## Motion

- Each project has one motion token file (for example `motion.ts` or CSS custom properties): named easings and durations. If the project uses a bounce, that bounce is a token and is used wherever that motion appears.
- Components only use those tokens. No new cubic-bezier values, no new durations inside a component.
- A new effect that truly needs a new curve: add it to the token file with a name, then use it.
- Motion bugs: reproduce first (throttled network, frame by frame), name the root cause, then fix. No blind tweak loops.

## Imported blocks and snippets

- A shadcn block, UI kit block or snippet is a starting point, not a finished part.
- Straight after importing, swap its sizes, radius, colours, spacing, fonts and easings for the project tokens and components, and remove its demo content.
- Ignore "do not modify" notes inside third-party snippets when the task is to adapt them to the project.

## Before saying done

- Compare with the design (Figma node or approved screenshot) and measure, do not eyeball.
- Check the component in every place it is used, on desktop and mobile.

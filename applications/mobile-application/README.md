# HackAI mobile application — React + TypeScript

The 18 updated Figma designs are implemented as editable React **TSX components** with plain CSS and local artwork/fonts.

## Run

From this folder:

```sh
npm install
npm run dev
```

Open the local URL printed by Vite. Dependencies are already installed in this checkout.

To make and preview a production build:

```sh
npm run build
npm run preview
```

The small root `index.html` only mounts React. All screen design and interaction code is in `src/*.tsx` and `src/screens/*.tsx`.

## Behavior

- Folded corners move between the cover, 16 application pages, and confirmation.
- Text fields, the major dropdown, radio groups, checkboxes, and résumé picker work.
- Submit asks for confirmation first. Keep editing returns to the form; Yes, submit opens the confirmation screen, and Close returns to the cover.
- Policy links open a local placeholder dialog.
- Values exist only in React memory while navigating. Refresh clears them.
- No animations, storage, uploads, API calls, or backend are included.
- The 390px mobile layouts are centered on larger displays and fit narrower phone windows. Long pages scroll.

## Source

- `src/App.tsx`: page navigation and mobile framing.
- `src/controls.tsx`: reusable React form controls and in-memory state.
- `src/screens/Screen00.tsx` through `Screen17.tsx`: the 18 design layouts.
- `src/screens/index.ts`: page order, height, and Figma node mapping.
- `src/styles.css`: control styles and responsive framing.
- `src/figma-layout.css`: the design's layout and typography.
- `public/assets/`: local Figma artwork and fonts.

Screen order: cover, identity, education, contact, about you, AI experience, hackathons/jobs, résumé, the spark, AI interests, your project, your crew, your kit, dietary restrictions, how you found us, anything else, final check, confirmation.

Verified: TypeScript and production build; all 18 screens and image slots; every corner link; text entry; dropdown; radio grouping; independent checkboxes; résumé selection; policy dialog; confirmation; temporary state and refresh reset; and layouts at 320, 375, and 390 pixels.

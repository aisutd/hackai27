# HackAI desktop application — React + TypeScript

Six Figma designs implemented as runnable React TSX components, plain CSS, and local artwork/fonts.

## Run

From this folder:

```sh
npm install
npm run dev
```

Open the URL printed by Vite. Dependencies are already installed in this checkout.

For a production build and preview:

```sh
npm run build
npm run preview
```

The root `index.html` only mounts React. Screen design and interactions are implemented in TSX.

## Behavior

- Cover → applicant details → experience → story → weekend → confirmation.
- Navigation buttons, page corners, and chapter progress links work.
- Text fields, the major dropdown, radio groups, checkboxes, and résumé picker are usable.
- Submit asks for confirmation first; cancelling keeps your answers in place.
- Values remain in React memory while navigating and clear on refresh.
- No animations, storage, uploads, API calls, or backend.
- The desktop composition stays centered at the size settled on in the earlier desktop preview, scaled to fit the window.
- The surrounding space uses the previously selected Figma background only.

## Source

- `src/App.tsx`: page navigation and desktop sizing.
- `src/controls.tsx`: native form controls, temporary React state, and dialogs.
- `src/DesktopChrome.tsx`: shared chapter headers, navigation, and positioning.
- `src/screens/`: six screens and their editable TSX sections.
- `src/styles.css`: desktop framing and interaction styles.
- `src/figma-layout.css`: layout and typography from the designs.
- `public/assets/`: local Figma artwork and fonts.

Verified: TypeScript and production build; all six layouts and local images; navigation/progress links; text fields; dropdown; radio grouping; independent checkboxes; file selection; submit confirmation; values retained while navigating and cleared on refresh; desktop window fit; and no animations.

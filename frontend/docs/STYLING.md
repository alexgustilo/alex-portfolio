# Styling Guide

## Styling stack

The frontend uses Tailwind CSS 4 and shared global styles in `src/app/globals.css`.

Most component styling is expressed through Tailwind utility classes.

## Existing visual direction

The public portfolio uses a dark visual theme with blue and purple accents. Its theme variables are scoped to `.public-site` in `src/app/globals.css`.

- Dark public background (`#0a0b12`).
- Light foreground text for readability.
- Blue primary accent (`#7390fa`).
- Purple secondary accent (`#a895ff`).
- Dark card surfaces and subtle borders.
- Responsive spacing, typography, and layouts.

The global CSS root variables retain light defaults. The public website overrides these values inside `.public-site`. Admin pages have their own styling and should not automatically be described as using the public dark theme.

## Styling guidelines

- Review `src/app/globals.css` before adding global rules or design tokens.
- Reuse existing Tailwind classes and theme variables.
- Preserve the current portfolio identity when improving the design.
- Keep mobile, tablet, and desktop layouts usable.
- Maintain readable contrast and visible focus states.
- Use semantic interactive elements.
- Avoid adding another CSS framework or duplicating existing design rules.
- Keep animation lightweight and purposeful.
- Respect reduced-motion preferences when adding animations.

## Responsive design

Check the affected page at relevant viewport sizes:

- Mobile phones.
- Tablets.
- Desktop screens.

Avoid fixed widths that cause horizontal overflow. Use responsive grid, flex, spacing, and typography utilities where appropriate.

## Updating styles

Make focused changes that improve the requested visual result without unnecessarily replacing existing layouts or application logic.

Test the affected page after styling changes. A full production build is best reserved for a grouped verification pass or release check rather than every minor style adjustment.

# Motion and icon sources

The checked-in components are MIT-licensed source adaptations, not copied demo pages. Preserve each library's license.

- [Lucide Animated](https://github.com/pqoqubbw/icons/tree/0f9920917a5d45d1d263299d56f9015c69c21b70/icons), commit 0f9920917a5d45d1d263299d56f9015c69c21b70: home, folder-open, file-text, send, arrow-up-right, copy, check, book-text. SVG geometry and motion variants come from upstream; changed Motion imports to the existing framer-motion package, use inline spans and consistent stroke width. The site's InteractiveIcon adapter makes hover/focus respond to the whole semantic link or button, and respects reduced motion.
- [Magic UI](https://github.com/magicuidesign/magicui/tree/2ef6969696aa8ddea19dbaf9a77536285e318694/apps/www/registry/magicui), commit 2ef6969696aa8ddea19dbaf9a77536285e318694: Blur Fade, Interactive Hover Button (credit AayushBharti), Scroll Progress (credit dipesh_the_dev), and Number Ticker (viewport-triggered count, final SSR value, reduced-motion support). Adapted for React 18 and Framer Motion 10, the site's neutral palette and accessible links, and visible server-rendered content.

Existing original bot mascots and local Claude/product SVG marks are separate from these libraries. No paid component, remote script, or unlicensed brand art was added.

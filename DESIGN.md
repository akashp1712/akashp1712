# Akash Panchal · Agent harness engineering

## Homepage audit

Firecrawl’s December 5, 2026 capture of [akashpanchal.com](https://akashpanchal.com) showed a narrow, centered introduction, circular portrait, yellow text highlight, and white background. It identified IBM Plex Sans and near-black #18181B for text and links. The runtime walkthrough appeared after authored skills, work history, education, technical skills, and projects. A reader could see what Akash does without seeing how he thinks through a run.

## Editorial direction

Use the sketchbook reference for the opening spread: warm paper, a graphite portrait drawn from Akash’s headshot, typewriter headings and one ochre marker highlight. Pair readable engineering copy with the project index and a linked essay. Put the Mastra runtime details in one paragraph. Feature VibeFrames and Evercall first, with the remaining projects in an expandable index. Distinguish independent projects from employer work. Each project shows what the product does, what Akash built, the stack, a real product screenshot, and a live or source link. The case-study spread follows the text and project artifact pairing in [metic. on Mobbin](https://mobbin.com/sites/sections/5f78a717-de9a-41a3-8ef8-aa38290f460e). [Retool’s case-study section](https://mobbin.com/sites/sections/4cfb5ef9-6a98-4c24-8952-04c4f4d0a0d0) shows the outcome alongside the work. The runtime details come from the Salesforce Agentic Content Studio entry in the career record.

## Visual system

Use self-hosted Fraunces for the name and section headings, and IBM Plex Sans for reading and navigation. The project description and contribution stay together. On phones, copy precedes each screenshot. The lab follows projects, career history and writing. The lab uses [AgentFaces](https://ajibadedapo.github.io/agentfaces/) for Maker and Reviewer, with explicit text labels for each state. [Turnstone](https://myturnstone.ai/) gives each teammate a distinct job and stages the interaction on the homepage. [OpenBot](https://open.bot/) surfaces actions that require approval. [Ando](https://www.ando.so/) shows people and agents working in a shared thread. For this portfolio the transfer of responsibility happens at the eval: the Maker hands over and the Reviewer either verifies the result or asks for help. The demo is simulated. AgentFaces supplies the motion and follows the OS reduced-motion preference.

## Sharing

Share run copies a link containing the task, active stage, and tool outcome. A recipient can reopen the same example without an account. Link previews use a 1200 × 630 editorial card. To evaluate the design after launch, test whether independent visitors can explain the timeout outcome and whether a shared link leads a second visitor into the demo.


## December 9 — Directory-inspired visual direction

Supersedes the sketchbook visual direction for the home, project index, skills and bots directory. Reference: https://grok-bot.directory/ (branding extraction December 9: white #FFFFFF, primary #0A0A0A, muted #737373, secondary controls #F0F0F0, 68px hero / 20px section / 18px intro, pill controls). X VF is the reference font; use the existing platform's system sans stack instead of copying proprietary font files. Keep actual project images and distinct personal branding. Use compact rows with search, category filters, honest bot status, and expandable install/workflow details. Motion inspiration: 21st.dev's Animated Chip Tab, Motion Primitives and Animated Project Cards; original implementation using existing Framer Motion and lightweight CSS. Respect reduced motion, preserve keyboard access, and keep mobile navigation compact. No new animation dependency or copied brand artwork.


### Micro-motion and color accents

Preserve the directory's monochrome palette and typography. Give six bot concepts original expressive SVG silhouettes with stable role-specific color accents; the home and navigation use the neutral lab mark. Hover, keyboard focus, and touch activation produce a short spring-like greeting and a smiling expression, not an endless animation. The existing Claude mark (documented in public/tool-icons/README.md) identifies the agent skills library and the Claude Code-specific OneCue skill. Other skills and projects use semantic colored glyphs; technical expertise uses existing product marks. Copy feedback animates once when successful. Keep all status and interaction information available in text, no motion dependency for meaning, no new package, and no copied Grok mascot assets.


### December 9 — Critique, polish and discoverability

Reviewed the live rendered text and extracted styles against the directory reference, then applied Impeccable's critique/audit/polish approach (https://impeccable.style/) rather than replacing the design. Fix legacy theme leakage with stronger root tokens; preserve white surfaces and readable type. Social links use GitHub graphite, LinkedIn blue, and the classic Twitter blue bird as requested (the modern X mark is black). Make links real touch targets, consolidate the footer, and give images accurate responsive sizes. The existing skill agent-ready-nextjs informed discovery work. Use the observed final www host for canonicals, one Person entity, homepage ProfilePage, collection/breadcrumb data, page-specific share images, HTML-only sitemap and accurate Markdown/JSON catalogs. Explicit search crawler rules preserve existing training crawler policy. Do not publish fake bot install URLs, usage counts, OAuth or MCP endpoints. llms.txt and custom catalog files aid compatible readers; they are not Google ranking requirements. Run node scripts/verify-discoverability.mjs against a public deployment and check visual quality on phones and desktop before merging.


### Footer and contact refinement

The previous screenshot showed two unnecessarily boxed degrees, a redundant Contact badge, a giant gray call-to-action, and an unrelated Amazon metric in the contact area. Replace education with a plain, institution-first list and aligned dates. Use an open contact section with direct email, copy feedback, and a paid-project engagement link. Keep the existing career evidence under work experience. Consolidate footer copyright, colored social marks and writing links in a single horizontal group; retain the machine-readable disclosure. No new marketing cards, animations on noninteractive content, or invented credentials.


### Curated motion and icon library pass

Use actual MIT-licensed Lucide Animated icons (Home, Folder Open, File Text, Send, Arrow Up Right, Copy, Check, Book Text) on semantic navigation and action targets, keeping the existing expressive bot marks and Claude/product identities. Motion triggers from the full link/button via hover and keyboard focus, not a tiny icon. Magic UI Blur Fade lightly reveals actual project screenshots once, Interactive Hover Button is adapted as a link for the hero's primary CTA, and Scroll Progress appears only on article/tutorial detail pages. No additional card containers, custom cursor, endlessly looping decorative backgrounds, or new dependencies. Vendor sources, upstream commit references and licenses live in components/vendor. Existing SEO/AEO data and compact education/contact remain intact.


### December 13 — Work with me

Shift the primary portfolio CTA from the old résumé to paid independent AI engineering engagements. The new page uses the existing white directory-inspired design, five capability rows with specific proposed deliverables, evidence from independent projects, and direct prefilled email inquiries. No public pricing; discuss the project scope privately. Use monochrome outline icons for services, neutral borders and backgrounds, and keep genuine product and social brand colors elsewhere. Avoid invented client results, agency staff, availability claims and guaranteed savings. Keep engagements subject to scope, availability and conflict review. Add metadata, a share image, service schema and Markdown discovery from one service definition; remove the old CV.pdf from the current tree and all live links. Do not rewrite public Git history or imply old copies are erased. Validate the old PDF returns 404/410, navigation on mobile, and the new page and machine-readable routes before release.


### December 13 — Product-led service storytelling

Studied https://siteglade.com/NuboBot (rendered copy and brand extraction): its miniature computer, task, routine and voice interfaces demonstrate capabilities rather than repeat them in prose. Use that interaction principle, not NuboBot's artwork, colors or typefaces. The revised Work with me hero is a switchable gallery of existing public project screenshots. Counts come from the existing profile, services and published skills data. Each service has an original, local example (voice turns, trace steps, a synthetic context comparison, typed tool payloads, and task-based routing), with explicit sample labeling and no live model/API calls, autoplay or performance guarantees. Keep monochrome iconography, real tool logos, project evidence, no public pricing, semantic links, reduced motion and responsive layouts. Screenshots are portfolio assets, not newly captured product screens.


### December 13 — Calm portfolio-native engagement page

Supersedes the product-led landing-page layout above. The route now uses a compact personal introduction, a single factual credentials row, a divided services directory with native expandable details, and small thumbnail links to actual independent work. Keep interactive sample panels inside opt-in details, not five large feature sections. The homepage invitation is a quiet divided row. References: Magic UI Blur Fade (https://magicui.design/docs/components/blur-fade; reuse the existing vendored adaptation for project thumbnails); 21st Motion Accordion (https://dev.21st.dev/@motiondotdev/components/motion-accordion; take the restrained disclosure/chevron motion idea); Aceternity Expandable Cards (https://ui.aceternity.com/components/expandable-card; progressive disclosure instead of large visual blocks). No third-party template code or dependencies added. Preserve keyboard-native details, reduced motion, factual experience and skills counts, neutral icons and genuine stack marks. Publish one generated Markdown document at /work-with-me.md, linked from HTML metadata, llms.txt, profile JSON and the public catalog; include service anchors, fit, delivery, technologies, evidence and inquiry instructions, no prices or synthetic demo results as performance claims.


### December 13 — Company-level work experience

Group the homepage career history by employer, retaining all seven original roles, dates, descriptions, achievements and technology lists in experiencesData. Salesforce is expanded by default and displays both its current AI role and earlier Marketing Cloud role in full. Amazon and Broadcom keep their compact disclosures; McAfee has one company header with an accurate overall tenure and a Backend & Mobile subtitle, with all three distinct roles and their original detail on expansion. One shared career-record link replaces repeated links. No claim rewriting, date rounding, or removal of career data from /about.md or /profile.json. Keep neutral dividers and genuine employer logo colors.


### Career achievement emphasis

Use Magic UI's Highlighter (https://magicui.design/docs/components/highlighter) and Aceternity's Highlight (https://ui.aceternity.com/components/hero-highlight) as references for restrained, original inline annotations. Technical contributions use stronger graphite text; exact measured outcomes and awards use a quiet neutral highlight. The Marketing Cloud role has one slim outcome strip with the existing approximately $10M annual customer saving, approximately 16-to-4-week ready-to-onboard change and Q3 2024 Quarter Award. Reuse Magic UI Number Ticker's upstream MIT-licensed viewport-count concept with the existing Framer Motion package; final value remains accessible and server-rendered, no new dependency. Preserve all career prose, approximation qualifiers, roles, dates, and Markdown/JSON data. No manufactured AI performance claims.

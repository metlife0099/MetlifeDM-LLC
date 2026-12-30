# Industry pages

## Editing

In **Admin → Content → Industries**, select an industry. Edit the short description for the hero and directory card. The hero button can lead to Consultation, Contact or All services. Use a short title for SEO. The industry template adds the MetlifeDM suffix and uses the industry name with “Digital Marketing” when the title exceeds 53 characters.

Use **Workflow** to change the section heading or add one to six ordered steps. An empty list uses the built-in industry plan. Hide the section to remove it without losing the saved steps. The artwork and default workflows are mapped by slug in `frontend/src/content/industries.js`.

Choose **Use uploaded photo** for a custom cover. Choose **Industry artwork when available** to restore the generated photo. Existing uploads can appear in the overview alongside rich text. Construction retains its dedicated search title, heading, service links, case study and FAQs.

## Release

For **Interior Design**, the first workflow controls the website and marketing steps. The second list controls 3D modeling. Empty lists use separate defaults. The visibility switch hides both workflows. The service descriptions, illustrations and FAQ are maintained in `frontend/src/components/sections/InteriorServices.jsx` and `frontend/src/content/interiorServices.js`. Each quote link uses a fixed project identifier to prefill an editable contact subject and service selections. The two new examples are AI illustrations, separate from any client case studies.

The Interior Design page uses the dedicated rewrite for `/industries/interior-design` before the general industry fallback. If routing is managed through a hosting dashboard, keep that rule in sync with `render.yaml`.

Start the updated backend before building the public site. Its one-time migration inserts Interior Design if missing and records completion in `contentMigrations`. It preserves an existing entry under the same name or slug. No full database seed is necessary. Check the backend startup logs for migration errors. The published entry is included by the existing database sitemap query.

Deploy the admin build and rebuild the frontend after publishing changes to refresh page source. The browser can refresh content from the public API between builds. A build with an unavailable catalog uses the bundled industry list, so verify the industries source in `dist/ssg-report.json` before releasing changes to publication status.

## Image assets

The built-in imagegen tool generated eight illustrative photographs in text-to-image mode. These are editorial illustrations and make no claim to depict client work. Each source was encoded as responsive WebP at 600 and 1200 pixels wide in `frontend/public/images/industries/`. The filenames use the slug followed by `-600.webp` or `-1200.webp`.

### Interior Design service illustrations

Built-in imagegen, text-to-image mode. Each illustration is supplied in 540px and 1080px widths under `frontend/public/images/industries/`.

- **studio-kitchen** — Editorial interiors photograph for the sample project page of an interior design studio. A completed kitchen with warm walnut cabinetry, deeply veined light marble island with three oak stools, smooth plaster hood and black steel sunlit tall windows at the right. Eye-level architectural photography composed from the dining room looking back towards the stove, warm morning light, a branch in a simple stoneware vase, true to life textures. Landscape 3:2, full bleed. No lettering, people, logos or graphics.
- **studio-model** — A premium architectural visualization for an interior designer's website, square composition. Isometric three-quarter overhead cutaway 3D model of a contemporary kitchen and dining room, an elegant self-contained diorama with two walls, open roof, on a warm off-white studio background. Pale oak plank flooring, warm walnut cabinets along one wall, veined cream stone island with three stools, olive green dining chairs around a round table, tall windows casting sunlight. A realistic architectural scale model with beautiful texture, precise geometry, subtle shadows. Center the whole room with a small margin all around. No lettering, dimensions, people, logos or labels.

### Shared prompt for the eight covers

Create a single photorealistic editorial photograph for a premium digital agency's industry page, landscape 3:2. Art directed, modern, warm neutrals with rich shadows, natural light, subtle film grain, realistic details. Center key subject for near-square cropping. No text, no logos, no overlays or watermarks.

### Scene prompts

- **interior-design** — Sunwashed high-end American interior designer's finished living room. Low oatmeal curved sofa, sculptural walnut coffee table with a stone vase and airy branches, deep olive lounge chair, creamy limewash walls, warm oak slatted joinery, dramatic long diagonal sunlight, layered natural textiles. Architectural Digest.
- **construction** — Two construction professionals in hard hats and hi-vis vests reviewing a plan together on the upper deck of a modern concrete building under construction, crane in the golden sky, deep navy shadows. Candid side view.
- **real-estate** — Exterior of a distinctive modern American home for sale, warm cedar, glass and pale limestone, welcoming entryway, lush mature trees and landscaped garden at twilight, lights glowing inside.
- **healthcare** — A friendly female physician in white coat with stethoscope having a conversation with an adult patient in a sunlit modern US clinic, natural smile, over patient shoulder, sage accents.
- **education** — Two diverse college students studying together over a laptop at a bright oak table in a university library, warm afternoon window light, shelves of books softly out of focus.
- **legal-services** — An experienced lawyer in a tailored navy jacket speaking attentively with a client across a walnut conference table in a handsome city law office. Candid over the shoulder, daylight through tall windows.
- **hospitality-tourism** — Stylish boutique coastal resort courtyard with turquoise swimming pool, cream umbrellas, terracotta tile and palm trees in warm Florida sunshine, travel magazine photography.
- **ecommerce** — Small business owner in denim apron packing artisan skincare orders in kraft mailers in a sunlit small studio with shelves and amber bottles, natural candid smile, laptop to one side.

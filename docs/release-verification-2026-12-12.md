# App Street — 2026-12-12 verification

A malformed comparison response could reach React with null answer rows or object-valued text and replace the whole site with the render-error page. The client now validates the result before rendering it. Invalid responses remain in the comparison form, preserving the question and selected apps. The exact error stack from the reported screenshot was not available; this matching failure was reproduced with a mocked API response.

The release adds 31 AI products (including Muse, Manus, Genspark, Gamma, Claude Code and CodeBuddy), bringing the catalog from 1,319 to 1,350 records. Existing records, metadata and prior fee evidence are preserved; Duolingo's confirmed missing image source is repaired. New entries use the existing detail/card components, include official-source fee notes and original brand assets, and have Chinese and English use/strength/limitation fields at least as long as Doubao's corresponding fields. The previous introduction-cleaning rule no longer removes the opening sentences of the new curated copy. Their detail banners use the existing artwork palettes matched to their logos.

Validation completed:

- 93 browser detail flows: all 31 additions in desktop Chinese, desktop English and mobile Chinese, checking complete text, fee notes, image loading and horizontal overflow.
- Initial category loading in all 20 supported interface languages. Native summary availability was checked; this does not certify a complete professional translation of every new detail into all languages.
- Search paths for Muse, Claude Code, research papers and presentations; additions also appear in the AI category, recent-apps page and relevant presentation group.
- A valid comparison remains visible until closed; closing clears its completed selection. A malformed response produces an inline error while the page, question and selection remain available.
- Browsing without Element.animate, plus actual standalone HTML opening and embedded Muse detail loading.
- Manifest/category/search record consistency, unchanged original fee records, content length comparisons, standalone/hosted fee parity and ZIP file integrity.
- Catalog overrides endpoint GET response and unsupported-method handling.

Comparison tests used a mocked Google identity and mocked AI responses; no real account login or paid model call was performed. Official product and fee sources are recorded in `ai-additions-2026-12-12.json` and `pricing-ai-2026-12-12.csv`. Service prices and eligibility can change after the review date.

Run the response regression checks with `node --test tests/compare-response.test.mjs`.

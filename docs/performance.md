# Performance

- No framework, no dependencies. Total CSS is about 6 KB and JavaScript about 2 KB.
- Hero photo is WebP in two sizes (800 and 1010 px wide) with width and height set, and is preloaded.
- The device photo below the fold loads lazily.
- Scripts use defer, so they don't block the first paint.
- Logo is a small PNG here. On the real site it should be an SVG hosted on Skitii's own server.
- Fonts: Inter if installed, otherwise the system font. For production I'd self-host Inter (WOFF2, two weights) with font-display: swap.

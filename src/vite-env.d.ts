/// <reference types="vite/client" />

// Injected by vite.config.ts `define`. The UK date the build ran (YYYY-MM-DD),
// and whether scheduled (future-dated) blog posts should be shown anyway.
declare const __BLOG_BUILD_DATE__: string;
declare const __BLOG_SHOW_SCHEDULED__: boolean;
// When the build ran, in milliseconds since 1970 (see src/lib/use-christmas-offer.ts).
declare const __BUILD_TIME_MS__: number;

// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import starlight from '@astrojs/starlight';
import { SERVICES } from './src/data/features.ts';

// https://astro.build/config
export default defineConfig({
  site: 'https://kyde.com',
  // /products and /platform became /control on 2026-12-02 (Joerg, option A):
  // Hosted Kyde is the home page, Kyde Control has its own page. GitHub Pages
  // serves static files only, so Astro emits a meta refresh page with a
  // canonical link for each, not an HTTP 301.
  redirects: {
    '/products': '/control/',
    '/platform': '/control/',
    // The build service and its audit left the site (Joerg 15.12.2026).
    '/services': '/control/',
    '/audit': '/control/',
    // Industries around recurring business processes (Joerg 15.12.2026).
    '/industries/agentic-commerce': '/industries/finance-operations/',
    '/industries/physical-ai': '/industries/',
    '/industries/security-providers': '/industries/',
    '/industries/healthcare': '/industries/',
    // The nine July 2026 comparisons (claims not in public-claims, competitor
    // facts unchecked since July) point to the honest category list (Joerg 2026-12-03).
    '/compare/kyde-vs-alinia': '/silent-failure-detection-tools/',
    '/compare/kyde-vs-geordie': '/silent-failure-detection-tools/',
    '/compare/kyde-vs-kyvvu': '/silent-failure-detection-tools/',
    '/compare/kyde-vs-lakera': '/silent-failure-detection-tools/',
    '/compare/kyde-vs-microsoft-agent-365': '/silent-failure-detection-tools/',
    '/compare/kyde-vs-noma-security': '/silent-failure-detection-tools/',
    '/compare/kyde-vs-vanta': '/silent-failure-detection-tools/',
    '/compare/kyde-vs-witnessai': '/silent-failure-detection-tools/',
    '/compare/kyde-vs-zenity': '/silent-failure-detection-tools/',
  },
  integrations: [
    starlight({
      title: 'Kyde Docs',
      description: 'Documentation for Kyde and Kyde Control: quickstarts, API, MCP, limits, deployment, and reference.',
      // The marketing site owns the homepage and 404; Starlight only serves /docs/**
      disable404Route: true,
      favicon: '/favicon.svg?v=4',
      head: [
        // Same full favicon set as Base.astro, same cache-busting version
        { tag: 'link', attrs: { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico?v=4' } },
        { tag: 'link', attrs: { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicon-32x32.png?v=4' } },
        { tag: 'link', attrs: { rel: 'icon', type: 'image/png', sizes: '16x16', href: '/favicon-16x16.png?v=4' } },
        { tag: 'link', attrs: { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png?v=4' } },
        // Link preview card for every docs page, drawn by src/pages/og/[slug].png.ts.
        // Keep ?v= in step with OG_VERSION in src/data/content-index.ts.
        { tag: 'meta', attrs: { property: 'og:image', content: 'https://kyde.com/og/docs.png?v=3' } },
        { tag: 'meta', attrs: { property: 'og:image:width', content: '1200' } },
        { tag: 'meta', attrs: { property: 'og:image:height', content: '630' } },
        { tag: 'meta', attrs: { property: 'og:image:alt', content: 'Kyde Documentation' } },
        { tag: 'meta', attrs: { name: 'twitter:image', content: 'https://kyde.com/og/docs.png?v=3' } },
        // Umami Cloud, same as Base.astro
        { tag: 'script', attrs: { defer: true, src: 'https://cloud.umami.is/script.js', 'data-website-id': 'f4e58da4-64fd-473c-9f90-29179942dd4d' } },
      ],
      social: [{ icon: 'github', label: 'Kyde on GitHub', href: 'https://github.com/kydehq' }],
      customCss: ['./src/styles/starlight-kyde.css'],
      components: {
        // Same light default and same stored choice as the marketing site
        ThemeProvider: './src/components/starlight/ThemeProviderKyde.astro',
        ThemeSelect: './src/components/starlight/ThemeSelectKyde.astro',
        // KYDE logo top-left, linking back to the marketing site
        SiteTitle: './src/components/starlight/SiteTitleKyde.astro',
      },
      sidebar: [
        { label: 'Overview', slug: 'docs' },
        {
          label: 'Kyde, hosted',
          items: [
            { label: 'Overview', slug: 'docs/score' },
            { label: 'Quickstart', slug: 'docs/score/quickstart' },
            { label: 'For agents', slug: 'docs/score/agents' },
            { label: 'API', slug: 'docs/score/api' },
            { label: 'Webhooks', slug: 'docs/score/webhooks' },
            { label: 'Limits and privacy', slug: 'docs/score/limits' },
          ],
        },
        {
          // Gateway pages keep their old URLs so existing links do not break.
          label: 'Kyde Control',
          items: [
            { label: 'Overview', slug: 'docs/control' },
            { label: 'Quickstart', slug: 'docs/quickstart' },
            { label: 'User Manual', slug: 'docs/user-manual' },
            { label: 'Deployment', slug: 'docs/deployment' },
            { label: 'Reference', slug: 'docs/reference' },
          ],
        },
      ],
    }),
    sitemap({
      // Ad-test landing pages (noindex), the /sandbox redirect stub, and
      // password-gated investor decks (noindex) stay out
      filter: (page) => (SERVICES || !/\/(services|audit)\/?$/.test(page)) && !page.includes('/lp/') && !page.includes('/sandbox') && !page.includes('/slides') && !page.includes('/receipts'),
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
    // Dev only: the lab dashboard reads score.kyde.com through this proxy,
    // because score.kyde.com does not allow CORS for kyde.com yet (KYDE-376).
    // The static build calls https://score.kyde.com directly.
    server: {
      proxy: {
        '/score-api': {
          target: 'https://score.kyde.com',
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/score-api/, ''),
        },
      },
    },
  },
});

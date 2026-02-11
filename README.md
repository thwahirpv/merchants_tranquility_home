This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.js`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.


## SEO Implementation

This project includes comprehensive technical SEO optimizations:

### 1. Global Metadata (Next.js Metadata API)
- **Title & Description**: Optimized for "Homestay in Wayanad", "2BHK Villa", "Vythiri".
- **Open Graph & Twitter Cards**: Configured for social sharing with a custom OG image.
- **Canonical URL**: Set to `https://merchantshome.in`.
- **Geo-Tags**: Localized for Wayanad, Kerala (IN-KL).

### 2. Structured Data (JSON-LD)
- **LodgingBusiness Schema**: Full details including name, address, rating, and price range.
- **FAQPage Schema**: Dynamically generated from the FAQ content.

### 3. Crawlability
- **robots.txt**: Configured to allow crawling of all pages (disallowing `/api/`).
- **sitemap.xml**: Auto-generated sitemap at `/sitemap.xml`.

### 4. Semantic HTML & Accessibility
- **Heading Hierarchy**: Proper usage of `<h1>` (Hero) and `<h2>` (Sections).
- **Semantic Tags**: Usage of `<header>`, `<nav>`, `<main>`, `<footer>`, `<figure>`, `<article>`.
- **ARIA Labels**: Added to navigation, buttons, and social links for better accessibility.
- **Image optimization**: All images use `next/image` with descriptive `alt` text.

### 5. Performance
- **Local Fonts**: Google Fonts (`Cormorant Garamond`, `Manrope`) are self-hosted using `next/font/local` to eliminate external blocking resources.
- **Image Loading**: Critical images (Hero, Logo) use `priority` loading.

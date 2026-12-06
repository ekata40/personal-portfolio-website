# Digital Ekta

Portfolio and consulting site for Ekta Upadhyay, built with Next.js App Router, TypeScript, and Tailwind CSS.

## Start locally

```bash
npm install
npm run dev
```

Copy `.env.example` to `.env.local` and replace `NEXT_PUBLIC_SITE_URL` before deployment.

## Editing content

- Brand/contact details: `content/site.ts`
- Services and service detail pages: `content/services.ts`
- Articles and post pages: `content/blog-posts.ts`

The contact form validates in the browser and posts to `/api/contact`. The API validates/sanitizes again and has a honeypot field. Add an email or CRM provider in `app/api/contact/route.ts` using `CONTACT_TO_EMAIL` and `EMAIL_PROVIDER_API_KEY`; no message is claimed as sent unless a provider is configured.

### Publishing a blog article with Codex

Give Codex the final article text, title, short description, category, publication date, read time, and featured image. Use this prompt with your content:

> Add this article to the top of `content/blog-posts.ts`. Use a unique lowercase, hyphenated slug. Use my title and summary for the article card, and the supplied SEO title and meta description as `seoTitle` and `seoDescription` if provided. Save any supplied local image under `public` and reference it from the article. Keep existing posts and slugs. Build the site and verify the new article, its canonical URL, and its sitemap entry.

The first article is featured on the listing. If you omit the optional SEO fields, the article title and short description are used. Deploy the site to publish the article at `/blog/<slug>` and include its URL in the sitemap automatically.

## Deployment

Deploy to any Next.js-compatible host. Set the environment variables in the host dashboard and update the public site URL for canonical metadata, sitemap, and robots output.

## Google Analytics

The root layout loads GTM container `GTM-KLDS94ZP` after visitors allow optional analytics. It queues `site_analytics_ready` once per consented document and `site_page_view` for the current pathname and each subsequent pathname change.

1. In GA4, open the web stream for `G-Y23FY3ZT33`. In **Enhanced measurement → Page views → Show advanced settings**, turn off **Page changes based on browser history events**.
2. In GTM, create or update one **Google tag** with tag ID `G-Y23FY3ZT33`. Set the configuration parameter `send_page_view` to `false`. Trigger it on the custom event `site_analytics_ready`. Set the tag to require `analytics_storage` in its consent settings.
3. Create two **Data Layer Variable** entries named `analytics_page_location` and `analytics_page_referrer`, each reading the data layer key with the same name.
4. Create or update a **Google Analytics: GA4 Event** tag with measurement ID `G-Y23FY3ZT33` and event name `page_view`. Set `page_location` and `page_referrer` to the corresponding Data Layer Variables. Trigger it on the custom event `site_page_view` and require `analytics_storage`.
5. Review existing tags in the container and any tags injected by the hosting platform. Use only the page-view tag above for this stream, and keep this container limited to tags covered by the site's analytics choice. Preview and publish the GTM changes, then verify the deployed site.

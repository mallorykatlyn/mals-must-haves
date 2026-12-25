# Mals Must Haves

A responsive, static HTML/CSS/JavaScript affiliate blog starter.

## Files
- `index.html` — home page and sample featured product comparison.
- `styles.css` — responsive visual styling.
- `script.js` — mobile navigation and Amazon link helper.
- `disclosure.html` — affiliate disclosure page.
- `privacy.html` — privacy-policy starter (customize before publishing).

## Before publishing
1. Replace every `YOUR-DOMAIN.example` canonical/Open Graph URL with your real domain. If you do not have a custom domain yet, update or remove the canonical URL until your GitHub Pages URL is known.
2. Replace the sample featured product name, image placeholder, pros/cons and rating with accurate information. Do not invent reviews, star ratings, prices or product claims.
3. Replace `REPLACE_WITH_ASIN` in the featured product's `data-asin` with the real Amazon ASIN. The script will create a link using `malsmusthaves02-20`.
4. Confirm which tracking ID is registered for this website in your Amazon Associates account. The alternate ID `malloryandr07-20` is not used by default; change `TRACKING_ID` in `script.js` if appropriate.
5. Add the FTC disclosure prominently near the beginning of every individual post/review page, before affiliate links or endorsements. Suggested text: **"As an Amazon Associate I earn from qualifying purchases."** Add a plain-language disclosure explaining that you may earn a commission.
6. Customize the privacy policy for the tools and data practices on your site.
7. Update the Amazon storefront URL if your public storefront URL differs.

## Adding affiliate links
Use a normal Amazon product URL with your tracking ID, e.g.
`https://www.amazon.com/dp/ASIN?tag=malsmusthaves02-20`

Every affiliate link must include:
`rel="nofollow sponsored noopener noreferrer"`

The featured product button is marked with `class="affiliate-link"` and `data-asin="YOUR_ASIN"`; the script fills its URL and rel attributes. For other links, add the URL and rel attribute directly.

## SEO notes
- Write a unique title and meta description for every post.
- Use one clear H1 per page, descriptive H2/H3 headings, useful original copy and descriptive image alt text.
- Add a canonical URL for each page and update the XML sitemap when you have a domain and published URLs.
- Compress images, use descriptive filenames, and avoid keyword stuffing.
- Add real internal links between related guides and product reviews.
- Structured data should only describe content actually visible on the page. Add `Article` or `Product` markup to individual posts only when accurate and eligible.
- SEO cannot guarantee indexing or rankings.

## GitHub Pages
Upload these files to the root of a GitHub repository. In repository Settings → Pages, choose deployment from the `main` branch and `/ (root)`. Your published URL will look like `https://USERNAME.github.io/REPOSITORY/`.

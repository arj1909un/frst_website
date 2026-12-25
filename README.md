# Dessert Trail

Angular 21 storefront written in TypeScript, HTML and CSS. The site runs entirely in the browser. It has no backend, checkout or order submission.

## Run locally

Use Node.js 24 LTS and npm for the Angular development tools.

```sh
cd pragyabakery
npm ci
npm start
```

Open http://localhost:4200. Run `npm run build` for the production site.

## Static hosting

Upload the contents of `pragyabakery/dist/dessert-trail/browser/` to a static host. The app uses hash routes such as `#/cookies` so refreshing a category works without server rewrites. Existing links like `cookies.html` redirect to the matching route.

To build a ZIP from the repository root use `bash package-site.sh` (requires zip) or `./package-site.ps1` in PowerShell. The scripts install locked dependencies, build the application and write `pragyabakery-site.zip`. The archive has index.html at its root.

## Where to edit

- `pragyabakery/src/app/catalogue.ts` defines products, prices in whole rupees, category names, photos and customisation labels.
- `src/app/storefront.html` under the same project contains the header, category menu and product cards.
- `src/app/cart.service.ts` stores only product IDs and quantities in local storage. It calculates totals from the catalogue. With storage disabled the cart lasts until refresh.
- `src/app/cart.html` and `src/app/cart.ts` handle the cart dialog and add confirmation.
- `src/styles/style.css` contains the shared design. The hero image and fonts load from Unsplash and Google Fonts.

## Cart check

Add one Classic Vanilla Cake and one Choco Chip Cookies from Home. Add the same cookies again from Cookies. The cart should have three items in two lines for ₹997. Increase the cake quantity to two (₹1,596), reload and remove the cookies (₹1,198). Remove the cakes to return to the empty state.

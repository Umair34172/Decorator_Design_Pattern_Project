# Images folder

CoffeeCraft loads its coffee photos from Unsplash URLs (see `js/app.js` and `index.html`).
If an image cannot load (no internet, link removed), the app shows a coffee-cup placeholder automatically.

To use your own photos offline:
1. Save your images in this folder (for example `latte.jpg`).
2. In `js/app.js`, change the `img:` value of that coffee to `"images/latte.jpg"`.
3. In `index.html`, change the hero image `src` to `images/hero.jpg`.

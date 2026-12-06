# MAINLY.RIPTEY — Photography Portfolio

A responsive, single-page photography portfolio starter website.

## Preview on your computer
1. Extract the ZIP file.
2. Open `index.html` in Chrome, Firefox or Edge.
3. An internet connection is needed for the demo photographs and Google Fonts.

## Important before publishing
The gallery and hero currently use demo editorial photographs from Unsplash. Replace them with your own photographs before presenting the site as your portfolio.

### Update contact details
Open `script.js` and edit:

```js
const SITE_CONFIG = {
  email: "YOUR_EMAIL@example.com",
  instagram: "https://instagram.com/mainly.riptey"
};
```

Put your real email address in `email`. Change the Instagram URL if needed.

### Replace demo photographs
Open `index.html` and search for `images.unsplash.com`. Each project card has:
- a `background-image` URL for the thumbnail;
- a `data-image` URL for the larger lightbox image.

Replace both with the URL/path of your own photograph. For example, after creating an `images` folder and adding `my-fashion-photo.jpg`, use `images/my-fashion-photo.jpg` in both places.

The hero and About section images are set in `styles.css`; search for `images.unsplash.com` there too.

## Publish free with GitHub Pages
1. Create a free account at https://github.com/.
2. Create a new public repository named `mainly-riptey-portfolio`.
3. Upload `index.html`, `styles.css`, `script.js` and this README (plus any image folder you add) to the repository root.
4. In the repository, open **Settings → Pages**.
5. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then save.
6. GitHub will provide a public website address after deployment.

A free GitHub Pages address looks like `https://YOUR-USERNAME.github.io/mainly-riptey-portfolio/`. A custom domain is optional and costs extra.

## Included features
- Responsive desktop and mobile layout
- Mobile navigation menu
- Portfolio category filters
- Click-to-open project lightbox
- About, Services and Contact sections
- No paid theme, plugin or hosting requirement

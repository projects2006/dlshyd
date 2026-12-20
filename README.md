# Defence Laboratories' School (DLS)

Static HTML5/CSS3/vanilla JavaScript website for Defence Laboratories' School, Kanchanbagh, Hyderabad, Telangana – 500058, India.

**Slogan:** Knowledge. Discipline. Excellence.

## Pages

- `index.html` — GitHub Pages entry point; redirects to `home.html` and includes a manual fallback link.
- `home.html` — About the school, history, vision, mission, developer and location.
- `facilities.html` — Facilities and activities.
- `achievements.html` — Achievements and events.
- `css/style.css` — Shared responsive stylesheet.
- `js/dls-transition.js` — Mobile navigation, page transitions and video sound control.
- `images/` — Emblem, school and event photographs.

Open `index.html` in a browser to preview the site locally. No build step or package installation is required.

## Publish with GitHub Pages

1. Upload or push the project files and folders to the root of your GitHub repository on the `main` branch.
2. In GitHub, open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select branch **main** and folder **/(root)**, then save.
5. Wait for the Pages deployment to finish. Open the published URL; GitHub Pages serves the root `index.html`, which redirects to `home.html`.

The site uses only relative local paths for its own pages and assets. YouTube and Google Maps are external embeds and require an internet connection.

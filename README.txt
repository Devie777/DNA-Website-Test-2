DNA BESPOKE WEBSITE - HOW TO USE
================================
HOSTING (free options): Cloudflare Pages, Netlify, GitHub Pages. Or any normal web host:
upload everything in this folder to the public_html (or www) folder so index.html is at the top.
Free hosts keep the site online no matter how often you update it.

EVERYDAY UPDATES (no coding)
1. Open admin.html in your browser (double-click it from this folder on your computer, or go to yourdomain/admin.html).
2. Change the availability message, announcements, projects, images, videos or contact details.
3. Click "Download update package", unzip it, and upload the data/, images/ and videos/ folders to your host, replacing the old ones.
Tip: on your own computer admin.html loads the current data from this folder, so keep a master copy of the site here and
re-upload the whole folder after each change.

NOTICE BOARD: the announcements sit beside the headline on the homepage. Add one for availability, e.g. "Fully booked until February 2027". Untick "Visible" to hide an announcement.

PROJECT VIDEOS: in admin.html, upload a short video (or type a YouTube ID) and pick Start or End. Keep videos short (under ~30MB).

CONTACT FORM: by default it opens the visitor's email app. For a real form, create a free form at formspree.io or web3forms.com,
paste its URL into "Contact form endpoint" in admin.html, and form messages will arrive in your inbox.

HIDING ADMIN: admin.html only produces files - it cannot change the live site by itself. If you prefer, don't upload it
and keep it only on your computer.

CODE LAYOUT: css/style.css (look), js/main.js (behaviour), data/*.js (all content), one HTML file per page.
IMAGES: the homepage/category photos (hero, cat-*) are stock photos from your old site. Replace them in images/site/ with your own (same file names).

SECTIONS: in admin.html, "Project sections" lets you add, rename, reorder or delete the headings on the Projects page (e.g. Vanities, Office Spaces).
BIG VIDEOS: upload to YouTube as UNLISTED (not Private), then paste the video link into the project's Video box in admin.html.
UPDATE PACKAGE: contains only new images/videos plus the data files. Merge it into your site folders; existing images stay.

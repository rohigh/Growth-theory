GROWTH THEORY WEBSITE CLONE

Run locally
  npm run dev
  Open http://127.0.0.1:4173

Validate the deployable site
  npm run build

No npm installation is required. Node.js runs the local preview server.
The dist directory is deployable to a static host.

Implementation
This is a localized copy of the publicly published Framer site at
https://decisive-kimchi-799141.framer.app/.
It preserves the compiled React/Framer/Motion application, illustrations,
fonts, images, 3D showreel video, responsive variants, service panels,
case-study overlays, process steps, pricing toggle, and testimonial slider.
It is not an iframe. Main assets and application modules are served locally.
The original editable Framer project and original 3D authoring files are not
available from the public website and are not included.

Files
  dist/index.html       Published page HTML and styling
  dist/modules/         Original published application and animation modules
  dist/assets/          Local images, fonts, SVGs, and video
  dist/responsive.css   Mobile hero text overflow correction
  asset-manifest.json   Original URL to local asset mapping
  scripts/serve.mjs     Static preview server with video byte-range support
  scripts/verify.mjs    Asset and module dependency validation
  scripts/mirror.py     Public-asset retrieval and localization utility

The clone preserves original content and outgoing destinations, including
the reference site's template placeholder links and case-study copy.
Contact submission is not connected to a new email delivery backend.
YouTube embeds and outgoing social/contact links still require internet.
The standalone Framer analytics script is omitted.

To refresh the mirror, download the reference HTML to reference.html in
this directory, then run python scripts/mirror.py. This requires Python,
curl.exe, and network access. Existing downloaded assets are reused.

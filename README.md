# Edward Domínguez — Engineering Portfolio

Static personal portfolio, written in English. No frontend dependencies, build system, backend, database, analytics or contact form.

## Local preview

From the repository root:

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory site
```

Open http://127.0.0.1:8000. All project content remains readable without JavaScript.

## Validation

```sh
python3 tests/check_site.py
node --check site/assets/main.js
node tests/check_filters.js
```

The offline tests check internal anchors and assets, basic HTML structure, filtering metadata and filter-handler behavior, CSP and selected prohibited elements. They do not replace a full accessibility or security audit, external-link uptime monitoring, or browser tests.

## Publish with GitHub Pages

1. Create a new public repository named `EdwardDominguez.github.io` (if it already exists, inspect it instead of overwriting it).
2. Commit this directory's contents on `main`. Include the hidden `.github` directory.
3. In repository Settings → Pages → Build and deployment, choose **GitHub Actions**.
4. From Actions, run **Portfolio CI and Pages** (or push a change on main). Only validated main-branch artifacts are deployed.
5. Confirm successful deployment and enforce HTTPS in Settings → Pages. The expected address is https://edwarddominguez.github.io/ after publication.
6. Configure the github-pages environment to allow deployments only from main. Enable two-factor authentication and consider branch rules requiring PR checks. Review and pin the official workflow action versions to reviewed commit SHAs before relying on the workflow for a production security guarantee.

References: https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages

## Security & privacy

- Self-hosted assets and restrictive meta CSP; no external scripts, third-party widgets, tracking or remote API calls.
- No input processing or sensitive data. The meta CSP cannot enforce all HTTP-level headers (for example frame-ancestors); GitHub Pages controls the response headers.
- The source and published assets are public. Review every commit for secrets, private screenshots, personal contact information, and confidential work details.
- Content: no patient imagery, no personal address, telephone or private email, no CV attachment. Professional details are generalized; internal metrics are omitted pending owner approval.
- Keep research labels non-diagnostic and mark incomplete projects as such.
- The current public contact link is the GitHub profile. Add a verified public professional email or LinkedIn URL only after the owner approves it.

## File layout

- `site/index.html` — page and content
- `site/assets/styles.css` — responsive layout
- `site/assets/main.js` — progressive project filters
- `tests/check_site.py` — offline checks
- `.github/workflows/pages.yml` — CI and deployment

## Content references

- https://github.com/EdwardDominguez/School-Bell-ESP32
- https://github.com/EdwardDominguez/acanthosis-nigricans-research
- https://www.rcs.cic.ipn.mx/2021_150_6/

Additional experience and academic details were supplied by the owner. Review before publication. Project diagrams are explanatory visualizations, not photographs.

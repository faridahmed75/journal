# Journal platform demo (JLJED)

A realistic, clickable demo of an international open access journal website and its editorial control panel, built by JoulesLabs as a prototype for a client proposal.

> **Sample content.** The demo journal is named *JoulesLabs Journal of Environment and Development (JLJED)*. Its articles, authors, board members, institutions and numbers are invented for demonstration. DOIs use `10.5555`, the prefix Crossref reserves for testing, and email addresses use the reserved `.example` domain.

It is plain HTML, CSS and JavaScript: no build step, no backend, nothing is saved.

## What is inside

### Public journal website

| Page | File |
| --- | --- |
| Home: hero, metrics, current issue, announcements, most read, call for papers | `index.html` |
| Issue table of contents (current or any past issue) | `issue.html`, `issue.html?id=v1n1` |
| Archive of all issues | `archive.html` |
| Article page: authors, ORCID, affiliations, dates, DOI, abstract, full text, figure, references, citation export (APA, Vancouver, BibTeX, RIS), metrics, Google Scholar meta tags | `article.html?id=jljed-2026-0201` |
| About: aims and scope, journal details, indexing, publisher, contact form | `about.html` |
| Editorial board | `editorial-board.html` |
| Policies: peer review, ethics (COPE), plagiarism and AI, open access, charges and waivers, archiving | `policies.html` |
| Author guidelines | `authors.html` |
| Search with filters | `search.html` |
| Log in and register (with ORCID) | `login.html` |
| Six-step submission wizard | `submit.html` |
| Not-found page | `404.html` |

### Editorial control panel (`admin/`)

| Page | File |
| --- | --- |
| Dashboard: tasks, activity, stages, performance | `admin/index.html` |
| Submission queue with filters | `admin/submissions.html` |
| Submission workflow: files, checks, desk decision, reviewers, decision letters, copyediting, production, publication | `admin/submission.html?id=JLJED-2027-011` |
| Reviewer workspace: invitation, guidelines, review form, completion | `admin/review.html` |
| Issue planning and published issues | `admin/issues.html` |
| Article charges (bKash, SSLCommerz, PayPal, bank transfer) and Crossref DOI deposits | `admin/payments.html` |
| Users and roles | `admin/users.html` |

The workflow follows the standard journal process used by Open Journal Systems (OJS): Submission → Review → Copyediting → Production.

## Project structure

```
.
├── index.html, issue.html, article.html, …   public site pages
├── admin/                                    editorial control panel
├── assets/
│   ├── css/main.css                          all styles (design tokens at the top)
│   ├── js/data.js                            demo data: journal, issues, articles, board, submissions, users, invoices
│   ├── js/layout.js                          shared header, footer, sidebar and helpers
│   └── img/                                  logo and issue covers (SVG)
├── 404.html
└── .nojekyll                                 tells GitHub Pages to serve files as they are
```

To change the journal name, people or articles, edit `assets/js/data.js`. To change colours or fonts, edit the variables at the top of `assets/css/main.css`.

## Run it locally

Double-click `index.html`, or serve the folder:

```
python3 -m http.server 8000
```

and open http://localhost:8000.

## Publish with GitHub Pages

1. Push this folder to a GitHub repository (branch `main`).
2. Open the repository's **Settings › Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, branch **main**, folder **/ (root)**, then **Save**.
4. After a minute or two the site is live at `https://<account>.github.io/<repository>/`.

GitHub Pages on a private repository needs a paid GitHub plan.

## What this demo is not

It is a design and interaction prototype. The production platform would run on OJS with a custom JoulesLabs theme and plugins, or on a custom backend, as set out in the proposal.

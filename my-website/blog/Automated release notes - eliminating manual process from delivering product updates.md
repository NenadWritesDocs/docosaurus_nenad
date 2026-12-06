---
title: "Automated release notes - eliminating manual process from delivering product updates "
slug: "automated-release-notes"
date: 2026-04-03
tags: [automation,AI, work]
---

Release notes can be a list of changes or a booklet covering everything between two releases. I never enjoyed writing them when the pressure to sell a feature turned the notes into marketing copy.
<!--truncate-->

In my current role, release notes are owned by the product owners, not the documentation team. We use MadCap Flare for writing all our content, a software whose annual subscription fee causes a headache for all managers who have to approve its purchase order, so not everyone has access to it. Before my update, the POs wrote their updates in a Word file and we imported it to Flare through its built-in import function. However, in a biweekly release cycle this proved to be too error-prone, as POs had to use SVN, which caused many conflicts within the file and numerous broken builds on Jenkins. 

I wanted to remove the Word import from our release process, so I used GitHub Copilot in VS Code to help build this workflow.

> A script that downloads the release notes text from a Confluence page, converts it into a snippet, applies the necessary syntax and formatting, and adds it to the release notes topic in Flare — thus eliminating the technical writer from this process (mostly).

## Approach

To give more context: for each biweekly SaaS release, we publish release notes for 6 different products. Before automation, the workflow looked like this:

```
  BEFORE
  ──────────────────────────────────────────────────────────────────
  PO writes in Word  →  Commits to SVN  →  TW imports to Flare
                              │                     │
                              ▼                     ▼
                        SVN conflicts        Broken Jenkins builds
```

To fix this, I created 6 parent pages in Confluence, one per product, and a set of formatting rules for Product Owners to prevent errors in the pipeline:

- Use h4 headings for Enhancements, Known issues, and Addressed issues
- Use bold for UI labels
- Use the provided template when there are no updates

### The Confluence part

The setup requires two things from each Confluence page:

1. A **tag** — the script uses it to create a matching folder within the Flare project and to give the snippet a descriptive name.
2. The **PageID** — found in the URL when you open *Page Information*. The script uses it to fetch the page content via the Confluence API.

You also need to create a Personal Access Token (PAT) for Confluence so that the script can authenticate API requests.

### Under the hood

I used Claude Sonnet 4.5 to draft the first version of the Python script. I defined the requirements, supplied the initial structure, and reviewed and edited the script and configuration.

The libraries used are all standard Python libraries, with the exception of `requests` (for the Confluence API call) and `python-dotenv` (for loading your `.env` file containing the Personal Access Token).

At a high level, the script does the following:

```
  AFTER (automated workflow)
  ──────────────────────────────────────────────────────────────────

  PO writes on           Python script            MadCap Flare
  Confluence             (automated)               project
  ┌─────────────┐     ┌──────────────────┐     ┌────────────────┐
  │ Release notes│     │ Fetch via API    │     │                │
  │ per product  │────▶│ Parse HTML       │────▶│ Release notes  │
  │ (6 pages)    │     │ Convert styles   │     │ topic updated  │
  │              │     │ Apply Flare      │     │                │
  │              │     │   syntax         │     │ Ready for      │
  │              │     │ Insert release   │     │ deployment     │
  │              │     │   variable       │     │                │
  └─────────────┘     └──────────────────┘     └────────────────┘
``` 

## The result

Product owners write or paste their updates into Confluence. This removes their SVN commits and my Word imports. Once they confirm the notes are ready, I run the script. It prepares the notes for deployment in under 10 minutes.

## Further improvements

After the initial script was implemented, the technical writer still had to manually prepare Flare projects before every release. Two repetitive tasks remained:

- **Updating the release version variable** — The global variable for the release version had to be updated in each product's Flare project individually. To fix this, I created a PowerShell script that imports the variable from the Global Flare project to each product project in one go.
- **Moving previous release notes** — The content under the Latest Release heading had to be moved to the Previous Releases section. A second Python script now handles this automatically, moving the snippet file from one section to another.

With these additions, the technical writer only needs to update the version variable in the Global project. Everything else is automated.

```
  FINAL WORKFLOW (end-to-end)
  ──────────────────────────────────────────────────────────────────

  TW updates version          POs confirm           TW runs
  in Global project           drafts are ready      the script
        │                          │                     │
        ▼                          ▼                     ▼
  ┌──────────────┐    ┌───────────────────┐    ┌─────────────────┐
  │ PowerShell   │    │ Python script     │    │ Python script   │
  │ imports var  │    │ fetches, converts │    │ moves previous  │
  │ to all       │    │ and inserts       │    │ release to      │
  │ products     │    │ release notes     │    │ archive section │
  └──────┬───────┘    └────────┬──────────┘    └────────┬────────┘
         │                     │                        │
         └─────────────────────┼────────────────────────┘
                               ▼
                    Ready for deployment
                      (< 10 minutes)
``` 

## In conclusion 

I started with the part of the process I could describe to someone else: where the drafts lived, how we formatted them, and what Flare expected. Copilot helped me turn those requirements into a first script. I still had to check that the output matched what we published.


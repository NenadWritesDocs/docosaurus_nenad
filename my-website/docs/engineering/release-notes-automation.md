---
last_updated: 2026-12-06
title: Automating release notes
description: How a Python and PowerShell workflow replaced manual release note imports from Word.
pagination_prev: null
pagination_next: null
hide_table_of_contents: true
---

import SampleMetadata from '@site/src/components/SampleMetadata';
import WorkflowDiagram from '@site/src/components/WorkflowDiagram';

<SampleMetadata items={{Type: 'Documentation engineering case study', Role: 'Technical Writer', Tools: 'Python, PowerShell, Confluence, MadCap Flare, Jenkins', Scope: 'Biweekly releases for six products'}} />

## The problem

Product owners drafted release notes in Word, committed the files to SVN, and handed them to a writer to import into Flare. On a biweekly SaaS release cadence, the handoff produced merge conflicts and failed Jenkins builds. Product owners needed a place to draft and review their updates without working in the publishing tools.

## My approach

I set up a Confluence page for each of the six products and documented the formatting rules for headings, UI labels, and releases with no changes. I defined the requirements for a Python script, used GitHub Copilot to help implement it, and reviewed and adjusted the generated code. It fetches the approved content through the Confluence API, maps the formatting to Flare markup, and adds a reusable snippet to the release notes topic.

<WorkflowDiagram caption="Release notes workflow after automation" steps={['Product owners draft in Confluence', 'Writer confirms readiness', 'Scripts update Flare and archive prior notes', 'Updated topics are ready to publish']} />

## Technical challenges

The script needed to connect the right Confluence page to the right product and preserve meaningful formatting during conversion. Two manual steps remained after the initial rollout. I added a PowerShell script to distribute the shared release version across the product projects and a Python script to move previous notes into the archive.

## Results

Product owners can prepare their updates in Confluence. After they confirm the drafts are ready, I update the shared release version and run the scripts. The six sets of notes are ready for deployment in under ten minutes. The workflow removes Word imports and SVN commits from the product owners’ handoff.

## What I learned

A short authoring template gives product owners clear expectations and makes the conversion easier to maintain. Keeping the readiness check with the writer preserves a point where someone confirms the content is ready to publish.

[Read the original article](/blog/automated-release-notes) · [Related CV role](/cv#fis-technical-writer)

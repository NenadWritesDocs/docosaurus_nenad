---
last_updated: 2026-12-06
title: Migrating from MadCap Flare to docs-as-code
sidebar_label: Docs-as-code migration
description: A case study about moving a documentation library to AsciiDoc, Antora, and Git.
pagination_prev: null
pagination_next: null
hide_table_of_contents: true
---

import SampleMetadata from '@site/src/components/SampleMetadata';
import WorkflowDiagram from '@site/src/components/WorkflowDiagram';

<SampleMetadata items={{Type: 'Documentation engineering case study', Role: 'Documentation Infrastructure Engineer', Tools: 'Git, AsciiDoc, Antora, CI/CD', Status: 'Migration in progress'}} />

## The problem

Our documentation lived in MadCap Flare. We wanted developers to help maintain it, but giving every contributor access to a paid authoring tool made that difficult. We also needed to preserve the information modeled in Flare, including shared values and content that appears in some outputs but is excluded from others.

## My approach

I started with a proof of concept to see what a Git-based contribution and publishing workflow could support. AsciiDoc and Antora became the target architecture. The migration work covers file conversion, Git repository structure, and a publishing pipeline that developers can contribute to through the same review process they use for code.

<WorkflowDiagram caption="Publishing workflow in Git and Antora" steps={['MadCap Flare source', 'Convert and review AsciiDoc', 'Merge changes in Git', 'Build and publish with Antora']} />

## Technical challenges

The migration needs to preserve how Flare handles variables, conditions, and snippets. Variables provide values used across the library, conditions control which outputs include a passage, and snippets store text that multiple pages share.

For example, a converted topic can render correctly for one audience and still include text intended for an internal build. For each output, the checks cover which passages appear and whether shared content and links resolve.

## What changed

The proof of concept led to migration work with AsciiDoc and Antora in Git. I maintain the repository structure, publishing pipelines, and scripts for the migration. The target workflow gives developers a way to review and contribute changes through Git.

## What I learned

I’d start a conversion test with a topic that uses a snippet and appears in both public and internal builds. That lets me check whether the shared text still resolves and whether each build includes the intended passages.

[Related CV role](/cv#fis-documentation-infrastructure-engineer)

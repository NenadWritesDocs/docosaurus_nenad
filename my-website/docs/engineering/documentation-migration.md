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

<WorkflowDiagram caption="Simplified target publishing workflow" steps={['MadCap Flare source', 'Convert and review AsciiDoc', 'Merge changes in Git', 'Build and publish with Antora']} />

## Technical challenges

The format conversion is one part of the job. A Flare variable can represent a value used throughout the library. A condition determines where content can appear. A snippet keeps common text in one place. Preserving those behaviors means looking beyond the appearance of any single converted page.

For example, a converted topic can render correctly for one audience and still include text intended for an internal build. Each publishing configuration needs to be checked against the intended audience, with reusable content and links checked in context.

## What changed

The proof of concept led to migration work with AsciiDoc and Antora in Git. In my infrastructure role I own the architecture and publishing pipelines and maintain supporting automation. The target workflow gives developers a way to review and contribute changes through Git.

## What I learned

A useful conversion test should include a topic with shared content and more than one output variant. Those examples expose decisions about reuse and audience that a folder of straightforward pages can hide.

[Background on the migration](/blog/doc-ops) · [Related CV role](/cv#fis-documentation-infrastructure-engineer)

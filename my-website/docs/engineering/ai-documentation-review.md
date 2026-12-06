---
last_updated: 2026-12-06
title: AI-assisted documentation reviews
description: An experiment using a Markdown style guide to inform GitHub Copilot reviews.
pagination_prev: null
pagination_next: null
hide_table_of_contents: true
---

import SampleMetadata from '@site/src/components/SampleMetadata';

<SampleMetadata items={{Type: 'Documentation engineering case study', Role: 'Technical Writer', Tools: 'GitHub Copilot, VS Code, Markdown', Scope: 'Review experiment'}} />

## The problem

Drafts from engineers, support teams, and new writers often need the same editorial checks. A writer reviewing them needs to catch inconsistent terminology, unclear instructions, and product UI labels that do not follow the style guide.

## My approach

I distilled rules from the Microsoft Writing Style Guide, general technical writing practice, and our own conventions into a Markdown reference. I asked Copilot in VS Code to review drafts with that reference in context. The guide includes short instructions, preferred and discouraged terms, and UI formatting examples.

## Technical challenges

A review prompt needs specific rules to be actionable. For example, a general request to improve style offers little evidence for a suggestion. A rule about using bold for labels gives the reviewer a convention they can check against the text. Product meaning, exceptions to a rule, and acceptance of any suggested change remain editorial decisions.

## Results

The experiment gave me a repeatable way to ask for a first pass on incoming content and peer reviews. I used the style guide as prompt context and kept final review with the writer.

## What I learned

Small, explicit rules and examples make the reference easier to maintain and give the writer a way to evaluate the model’s suggestions.

[Read the original experiment](/blog/exploring_custom_writing_instructions) · [Related CV role](/cv#fis-technical-writer)

---
last_updated: 2026-12-06
title: Automating pre-release checks in MadCap Flare
sidebar_label: Flare pre-release checks
description: A Python script lists the publishing conditions for each MadCap Flare target before release.
pagination_prev: null
pagination_next: null
hide_table_of_contents: true
---

import SampleMetadata from '@site/src/components/SampleMetadata';

<SampleMetadata items={{Type: 'Documentation engineering case study', Role: 'Technical Writer', Tools: 'Python, XML, CSV, MadCap Flare', Scope: 'Five Flare projects'}} />

## The problem

Before each biweekly documentation release, we needed to confirm that publishing targets excluded internal questions and comments. The documentation was spread across five Flare projects. Checking the targets by hand meant opening each project and inspecting its condition settings.

## My approach

I used Python to read each Flare target’s XML and extract its conditional tag expression. After iterating on the first version, I saved the target name and expression in a dated CSV report so I could review the settings together before release.

## Technical challenges

Each row pairs a target name with its conditional tag expression. A missing expression needs its own entry so the writer knows which target to check.

## Results

Before a release I read the CSV to see which targets exclude internal comments and questions. I open Flare if a setting needs to change.

## What I learned

I kept the script read-only so I could review the settings before deciding whether to change them. The date in the filename records which settings I checked for a release.

[Read the original article](/blog/python-script-madcap-flare) · [Related CV role](/cv#fis-technical-writer)

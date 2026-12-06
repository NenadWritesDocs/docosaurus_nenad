---
last_updated: 2026-12-06
title: Designing a developer onboarding guide
sidebar_label: Developer onboarding case study
description: How I worked with PHP developers to document access, configuration, and first launch.
pagination_prev: null
pagination_next: null
hide_table_of_contents: true
---

import SampleMetadata from '@site/src/components/SampleMetadata';

<SampleMetadata items={{Type: 'Technical documentation case study', Role: 'Technical Writer', Audience: 'New backend developers', Technologies: 'PHP, Docker, Azure DevOps'}} />

## The problem

A new backend developer needed access to two repositories and had to configure the application, test runner, containers, and local hostname before they could start work. Familiarity with PHP alone would leave several project-specific steps to figure out.

## My approach

I worked with senior PHP developers to document the setup. The guide puts repository access and required tools first, then follows the order a new team member needs to configure and run the application. It identifies where to ask for access and distinguishes environment, test, and Docker configuration.

## Editorial decisions

I named the template files and showed where to put local overrides so readers could identify the file to edit in each step. The guide ends with the application’s local address and the next step of initializing the database. The portfolio version uses placeholders for environment-specific values.

## Results

New developers could use one guide for repository access, configuration, and the first local launch.

## What I learned

I’d list access requests at the start again. That gives new developers time to contact DevOps before they reach a step that needs the repositories.

[Read the onboarding guide](developer-onboarding.md) · [Related CV role](/cv#think-big-development)

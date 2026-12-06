---
last_updated: 2026-12-06
title: Designing a developer onboarding guide
sidebar_label: Developer onboarding case study
description: Turning a multi-step PHP development environment setup into a guide new hires can use.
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

The reader needs enough detail to complete each step and recognize the expected state. For example, I included the names of template files and showed where to put local overrides. The guide ends with the application’s local address and the next step of initializing the database. The portfolio version uses placeholders for environment-specific values.

## Results

The guide gave the team a single reference covering prerequisites through first launch. The sample shows how collaboration with engineers informed a procedure that a new hire could follow in order.

## What I learned

Access and configuration belong in the prerequisites wherever possible. A reader who knows what to request before setup can use the rest of the guide to work through the steps independently.

[Read the onboarding guide](developer-onboarding.md) · [Related CV role](/cv#think-big-development)

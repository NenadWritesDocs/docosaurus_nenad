---
last_updated: 2026-12-06
title: Building a gamification experience
sidebar_label: Gamification tutorial
description: A scenario-based tutorial on events, player statistics, missions, and rewards in Peregrine.
slug: /Portfolio/Challenge your audience
pagination_prev: null
pagination_next: null
---

import SampleMetadata from '@site/src/components/SampleMetadata';

I wrote this tutorial around a streaming-platform scenario to show administrators how features described elsewhere in the documentation work together. The same video-viewing event connects the leaderboard, the mission objective, and the reward rule.

<SampleMetadata items={{Audience: 'Peregrine administrators', 'Content type': 'Scenario-based tutorial', Skills: 'Task sequencing, cross-feature documentation'}} />

## Introduction

In Peregrine, you can create missions, leaderboards, and rewards such as badges and pins. This example uses the following features.

- **Missions** give users specific goals, such as answering a quiz or completing an action.
- **Leaderboards** rank users by a player statistic. You can rank all users or show rankings within a group.
- **Badges and pins** are items that recognize achievements, such as completing a mission or reaching a milestone.

## Example

Create a rule that awards a badge and updates a leaderboard when a player watches a video. This example assumes you have permission to create items, statistics, events, missions, and rules.

### Step 1. Create a reward badge {#step-1---create-a-reward-badge}

Create an item class named **Badges**. Add a **Text** property named **StatName** to the class and use it to store the name of the player statistic associated with each badge.

For this example, create a **First Video** badge. You can also create badges for later milestones, such as watching five or ten episodes.

### Step 2. Create a player statistic {#step-2---create-a-player-statistic}

Go to **Configuration** > **Statistics** > **Create Leaderboard**. Create a player statistic to track video views. The rule engine updates the statistic when a player watches a video, and the leaderboard uses it to rank players.

### Step 3. Create a custom event {#step-3---create-custom-events}

Go to **Configuration** > **Custom Events** and create an event named `player_watched_video`. The name follows a subject–verb–object pattern. Use this same event for the mission objective and the reward rule.

### Step 4. Create a mission with an objective {#step-4---create-a-mission-with-objectives}

Create a mission with an objective such as **Watch a video**. Set the objective’s trigger to `player_watched_video`.

An objective can grant its own reward. For this scenario, configure the badge in the rule so a single action controls when it is granted.

### Step 5. Create a rule {#step-5---create-a-rule}

Go to **Rule Engine** > **Create Rule** and set the following fields.

- **EventName** – Select `player_watched_video`.
- **Actions** – Select **Grant Item** for the badge and **Update Player Statistic** for the video-view statistic.

When a player watches a video, the rule grants the configured badge and updates the statistic used by the leaderboard.

## Advanced rule settings {#advanced-rule-settings---using-conditions}

To grant a badge only after a player reaches a milestone, add a condition based on the player statistic. For example, award a badge when a player reaches five views. Keep the view count updating on every event so the leaderboard reflects the player’s progress.

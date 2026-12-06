---
last_updated: 2026-12-06
title: Published writing
description: Selected articles for software engineers and technical audiences.
slug: /Portfolio/Freelance-writing
pagination_prev: null
pagination_next: null
hide_table_of_contents: true
---

import ProjectCard from '@site/src/components/ProjectCard';
import {publishedArticles} from '@site/src/data/portfolio';

My published articles explore how software teams write about their work and how they use data to understand it. I write for engineers, technical writers, and readers who want practical explanations of software development.

<ul className="project-grid">
  {publishedArticles.map((article) => <ProjectCard key={article.href} {...article} />)}
</ul>

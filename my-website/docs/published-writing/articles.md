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

I write for engineers and technical writers. These articles cover writing documentation and using Git data to understand how software teams work.

<ul className="project-grid">
  {publishedArticles.map((article) => <ProjectCard key={article.href} {...article} />)}
</ul>

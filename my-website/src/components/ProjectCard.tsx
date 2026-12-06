import React from 'react';
import Link from '@docusaurus/Link';

export type Project = {
  title: string;
  description: string;
  href: string;
  detail?: string;
};

export default function ProjectCard({title, description, href, detail}: Project): JSX.Element {
  return (
    <li className="project-card">
      <h3><Link to={href}>{title}</Link></h3>
      <p>{description}</p>
      {detail && <p className="project-card__detail">{detail}</p>}
    </li>
  );
}

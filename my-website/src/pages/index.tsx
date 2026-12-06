import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import ProjectCard from '@site/src/components/ProjectCard';
import {workSections} from '@site/src/data/portfolio';

export default function Home(): JSX.Element {
  return (
    <Layout description="Nenad Pajović writes technical documentation, builds tools, and improves how software teams publish content.">
      <main className="site-content">
        <header className="home-intro">
          <p className="page-kicker">Technical writing &amp; documentation engineering</p>
          <h1>Hi, I’m Nenad.</h1>
          <p className="page-lead">I write documentation, build tools, and improve the systems behind technical content.</p>
          <p className="home-intro__summary">
            I work with software teams on developer guides, docs-as-code migrations, and publishing automation.
          </p>
          <div className="page-actions">
            <Link className="button button--primary" to="/portfolio">Explore my work <span aria-hidden="true">→</span></Link>
            <Link className="button button--outline button--primary" to="/cv">View CV</Link>
          </div>
        </header>

        <section className="work-section" aria-labelledby="selected-work">
          <h2 id="selected-work">Selected work</h2>
          <ul className="project-grid">
            {workSections.map(({id, title, summary}) => (
              <ProjectCard key={id} title={title} description={summary} href={`/portfolio#${id}`} />
            ))}
          </ul>
        </section>
      </main>
    </Layout>
  );
}

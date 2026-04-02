// src/pages/index.tsx
import React from 'react';
import Link from '@docusaurus/Link';
import styles from './Home.module.css';

const TITLE = 'NENAD WRITES DOCS';

export default function Home(): JSX.Element {
  return (
    <main className={styles.hero}>
      <div className={styles.keyboard}>

        {/* Row 1: site name as individual letter keys */}
        <div className={styles.keyRow}>
          {TITLE.split('').map((char, i) =>
            char === ' '
              ? <span key={i} className={styles.keySpacer} />
              : <span key={i} className={styles.key}>{char}</span>
          )}
        </div>

        {/* Row 2: social icon keys + wide action keys */}
        <div className={styles.keyRow}>
          <a
            href="https://github.com/NenadWritesDocs"
            className={`${styles.key} ${styles.keyAction}`}
            target="_blank"
            rel="noopener noreferrer"
            title="GitHub"
          >
            <img
              src="https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/github.svg"
              alt="GitHub"
              className={styles.keyIcon}
            />
          </a>
          <a
            href="https://www.linkedin.com/in/nenad-pajovi%C4%87-127272159/"
            className={`${styles.key} ${styles.keyAction}`}
            target="_blank"
            rel="noopener noreferrer"
            title="LinkedIn"
          >
            <img
              src="https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/linkedin.svg"
              alt="LinkedIn"
              className={styles.keyIcon}
            />
          </a>
          <Link
            to="/blog"
            className={`${styles.key} ${styles.keyAction} ${styles.keyWide}`}
          >
            Blog
          </Link>
          <Link
            to="/docs/CV/NenadPajovic_CV"
            className={`${styles.key} ${styles.keyAction} ${styles.keyWide}`}
          >
            Portfolio &amp; CV
          </Link>
          <a
            href="mailto:nenadwritesdocs@proton.me"
            className={`${styles.key} ${styles.keyAction} ${styles.keyWide}`}
          >
            Contact Me
          </a>
        </div>

        {/* Description below the keyboard */}
        <p className={styles.tagline}>
          I write clean, efficient, user-focused documentation for humans and machines.
        </p>

      </div>

      {/* Footer */}
      <footer className={styles.footer}>
        <span>© Nenad Pajović</span>
        <span className={styles.footerDivider}>|</span>
        <span>
          Powered by{' '}
          <a
            href="https://docusaurus.io"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.footerLink}
          >
            Docusaurus
          </a>
        </span>
      </footer>
    </main>
  );
}

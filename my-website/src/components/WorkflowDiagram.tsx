import React from 'react';

type WorkflowDiagramProps = {caption: string; steps: string[]};

export default function WorkflowDiagram({caption, steps}: WorkflowDiagramProps): JSX.Element {
  return (
    <figure className="workflow">
      <figcaption>{caption}</figcaption>
      <ol>
        {steps.map((step) => <li key={step}>{step}</li>)}
      </ol>
    </figure>
  );
}

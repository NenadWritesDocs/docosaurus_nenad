import React from 'react';

type SampleMetadataProps = {items: Record<string, string>};

export default function SampleMetadata({items}: SampleMetadataProps): JSX.Element {
  return (
    <dl className="sample-metadata">
      {Object.entries(items).map(([label, value]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}

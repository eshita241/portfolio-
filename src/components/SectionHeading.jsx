import React from 'react';

export default function SectionHeading({ id, icon: Icon, title, children }) {
  return (
    <div className="section-heading">
      <div className="section-title">
        <span className="section-icon"><Icon aria-hidden="true" /></span>
        <h2 id={id}>{title}</h2>
      </div>
      {children && <p className="section-intro">{children}</p>}
    </div>
  );
}

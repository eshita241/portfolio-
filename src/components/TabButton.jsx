import React from 'react'

export default function TabButton({ selectTab, active, children }) {
  return (
    <button type="button" aria-pressed={active} onClick={selectTab}>
      {children}
    </button>
  );
}

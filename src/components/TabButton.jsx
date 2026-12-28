import React from 'react'

const TabButton = ({ selectTab, active, children }) => {
    return (
      <button
        onClick={selectTab}
        className={`border-b-2 transition hover:border-green hover:text-white ${active ? 'border-green text-white' : 'border-white/0 text-green'}`}
      >
        {children}
      </button>
    );
  };
  
  export default TabButton;

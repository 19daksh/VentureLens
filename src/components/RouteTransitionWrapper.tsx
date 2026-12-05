import React from 'react';
import { useLocation } from 'react-router-dom';

export const RouteTransitionWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();

  return (
    <div
      key={location.pathname}
      className="flex-1 flex flex-col animate-in fade-in duration-250 fill-mode-both"
    >
      {children}
    </div>
  );
};

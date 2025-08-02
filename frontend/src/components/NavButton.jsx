import React from 'react';
import clsx from 'clsx';

const NavButton = ({ active, children, ...rest }) => (
  <button
    {...rest}
    className={clsx(
      'rounded-full px-5 py-2 text-sm font-semibold transition-colors',
      active
        ? 'bg-pink-600 text-white'
        : 'text-purple-200 hover:bg-white/10 hover:text-white'
    )}
  >
    {children}
  </button>
);

export default NavButton;

import React, { ReactNode } from 'react';

interface LayoutProps {
  children: ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <html lang="en">
      <head>
        <title>Family App</title>
      </head>
      <body>{children}</body>
    </html>
  );
};

export default Layout;

import React from 'react';
import { Header } from './Header';
import { Footer } from './Footer';
import { PortfolioAssistant } from '../ui/PortfolioAssistant';

interface LayoutProps {
  children: React.ReactNode;
}

/**
 * Main layout wrapper with header, content area, footer, and built-in portfolio assistant.
 */
export const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
      <PortfolioAssistant />
    </div>
  );
};

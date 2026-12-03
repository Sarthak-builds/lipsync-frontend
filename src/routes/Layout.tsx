import React, { type ReactNode, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from '../components/UI/Sidebar';
import { Menu } from 'lucide-react';
import logoImage from '../assets/logo.jpg';

interface LayoutProps {
  children?: ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const { pathname } = useLocation();
  const showSidebar = pathname !== '/';
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-[#faf8f5] dark:bg-[#0d0d0c] transition-colors duration-300">
      {showSidebar && (
        <Sidebar
          className={mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}
          onClose={() => setMobileMenuOpen(false)}
        />
      )}
      <main className="flex-1 min-h-screen overflow-hidden flex flex-col">
        {/* Mobile Header */}
        {showSidebar && (
          <div className="md:hidden h-16 flex items-center justify-between px-4 border-b border-[#ebdcd0]/60 dark:border-[#201f1c] bg-[#fdfdfc] dark:bg-[#121211]">
            <div className="flex items-center gap-2.5 font-semibold text-base tracking-tight text-[#1c1c1c] dark:text-[#e5e1db]">
              <img src={logoImage} className="w-7 h-7 rounded-full object-cover border border-[#ebdcd0] dark:border-[#201f1c]" alt="" />
              LIPSYNC AI
            </div>
            <button
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              className="p-2 rounded-full text-[#5c5852] dark:text-[#a39e95] hover:bg-[#f3eee5] dark:hover:bg-[#1a1917]"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        )}

        {children || <Outlet />}
      </main>
    </div>
  );
};

export default Layout;
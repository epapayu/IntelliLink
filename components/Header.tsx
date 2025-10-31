import React from 'react';
import { signOut } from '../services/firebase';

interface HeaderProps {
  // onLogout is no longer needed
}

const LinkIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-2.202-2.202l5.656-5.656a4 4 0 000-5.656l-4-4a4 4 0 00-5.656 5.656l1.101 1.102" />
    </svg>
);

const LogoutIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
  </svg>
);

const Header: React.FC<HeaderProps> = () => {
  return (
    <header className="bg-surface shadow-sm sticky top-0 z-10">
      <div className="container mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center">
             <LinkIcon className="h-8 w-8 text-primary"/>
            <h1 className="ml-2 text-2xl font-bold text-gray-800">
              LinkSavvy AI
            </h1>
          </div>
          <button
            onClick={signOut}
            className="inline-flex items-center justify-center rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 transition-all"
          >
            <LogoutIcon className="-ml-1 mr-2 h-5 w-5 text-gray-500" />
            Sign Out
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
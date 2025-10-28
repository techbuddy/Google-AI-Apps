
import React from 'react';

interface HeaderProps {
  title: string;
  onMenuClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ title, onMenuClick }) => {
  return (
    <header className="flex items-center justify-between p-4 bg-surface border-b border-gray-200">
      <div className="flex items-center">
        <button
          onClick={onMenuClick}
          className="text-gray-500 focus:outline-none lg:hidden mr-4"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M4 6h16M4 12h16m-7 6h7"
            ></path>
          </svg>
        </button>
        <h1 className="text-xl sm:text-2xl font-semibold text-text-primary">{title}</h1>
      </div>
      <div className="flex items-center">
        <div className="relative">
          <img
            className="w-10 h-10 rounded-full"
            src="https://picsum.photos/seed/admin/200"
            alt="Admin Avatar"
          />
        </div>
      </div>
    </header>
  );
};

export default Header;

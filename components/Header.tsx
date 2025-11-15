import React from 'react';

interface HeaderProps {
  title: string;
  action?: React.ReactNode;
}

const Header: React.FC<HeaderProps> = ({ title, action }) => {
  return (
    <header className="bg-white md:bg-gray-100/80 md:backdrop-blur-sm sticky top-0 z-10 pt-4 pb-4 px-4 border-b md:border-none">
      <div className="flex justify-between items-center min-h-[36px]">
        <h1 className="text-3xl font-bold text-gray-900 tracking-tight">{title}</h1>
        <div className="hidden md:block">{action}</div>
      </div>
    </header>
  );
};

export default Header;
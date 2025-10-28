
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-slate-50/80 backdrop-blur-md sticky top-0 z-50 shadow-sm">
      <nav className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-center">
          <h1 className="text-xl md:text-2xl font-bold text-indigo-700">
            금호강 바람소리길 축제
          </h1>
        </div>
      </nav>
    </header>
  );
};

export default Header;

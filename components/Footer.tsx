
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 py-8">
      <div className="container mx-auto px-6 text-center">
        <p className="font-semibold text-slate-100">주최/주관</p>
        <p>대구광역시 북구 / (재)행복북구문화재단</p>
        <p className="text-sm mt-4 text-slate-400">
          &copy; {new Date().getFullYear()} Geumhogang Baramsorigil Festival. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;


import React from 'react';

interface ProgramHighlightProps {
  category: string;
  items: string[];
  icon: React.ReactNode;
}

const ProgramHighlight: React.FC<ProgramHighlightProps> = ({ category, items, icon }) => {
  return (
    <div className="bg-white rounded-lg shadow-lg p-6 flex flex-col">
      <div className="flex items-center mb-4">
        <div className="text-indigo-600 mr-3">{icon}</div>
        <h3 className="text-2xl font-bold text-slate-800">{category}</h3>
      </div>
      <ul className="list-disc list-inside space-y-2 text-slate-600 flex-grow">
        {items.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
};

export default ProgramHighlight;

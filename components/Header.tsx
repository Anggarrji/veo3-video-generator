
import React from 'react';
import { FilmIcon } from './icons';

const Header: React.FC = () => {
  return (
    <header className="bg-neutral-800/50 backdrop-blur-sm border-b border-neutral-700 sticky top-0 z-10">
      <div className="container mx-auto px-4 md:px-8 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <FilmIcon className="w-8 h-8 text-brand-primary" />
          {/* FIX: Updated model name from "VEO3" to "VEO" for accuracy. */}
          <h1 className="text-2xl md:text-3xl font-bold text-neutral-100 tracking-tight">
            VEO Video Generator
          </h1>
        </div>
        <a 
          href="https://aistudio.google.com/app/prompts/new_videofx"
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm bg-brand-primary hover:bg-blue-500 text-white font-bold py-2 px-4 rounded-lg transition-colors duration-300"
        >
          Try in AI Studio
        </a>
      </div>
    </header>
  );
};

export default Header;

import React from "react";
import { HiSearch } from "react-icons/hi";

const Header = React.memo(({ searchQuery, onSearch }) => {
  return (
    <header className="py-12 px-6" data-purpose="navigation-header">
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        <h1 className="text-2xl font-light tracking-widest uppercase mb-8">
          Gallery
        </h1>
        {/* search  */}
        <div className="w-full max-w-md relative" data-purpose="search-bar">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <HiSearch className="h-5 w-5 text-gray-400" />
          </div>
          <input
            className="block w-full pl-10 pr-3 py-3 border-none rounded-full bg-white shadow-sm ring-1 ring-gray-200 focus:ring-2 focus:ring-gray-400 transition-all outline-none text-sm placeholder-gray-400"
            placeholder="Search photos by author..."
            type="text"
            value={searchQuery}
            onChange={(e) => onSearch(e.target.value)}
          />
        </div>
        {/* search end */}
      </div>
    </header>
  );
});

export default Header;

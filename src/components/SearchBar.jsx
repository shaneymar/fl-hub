import React from "react";
import { Search } from "lucide-react";

const SearchBar = () => {
  return (
    <div className="relative hidden sm:block">
      <input
        type="text"
        placeholder="Search articles..."
        className="w-64 pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-opacity-20 focus:outline-none"
        style={{ '--tw-ring-color': '#db4b25' }}
      />
      <Search className="absolute left-3 top-2.5 w-5 h-5 text-gray-400" />
    </div>
  );
};

export default SearchBar;
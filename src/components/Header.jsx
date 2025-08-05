import React from "react";
import { Menu, Bell, User } from "lucide-react";
import SearchBar from "./SearchBar";

const Header = ({ activeNavItem, onMenuToggle }) => {
  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Mobile menu button */}
          <button 
            className="lg:hidden p-2 text-gray-600 hover:text-gray-900"
            onClick={onMenuToggle}
          >
            <Menu className="w-6 h-6" />
          </button>

          {/* Page Title */}
          <div className="flex-1 lg:flex-none">
            <h1 className="text-xl font-bold ml-4 lg:ml-0" style={{ color: '#2e3346' }}>
              {activeNavItem === 'Home' ? 'Latest Articles' : activeNavItem}
            </h1>
          </div>

          {/* Search and Actions */}
          <div className="flex items-center space-x-4">
            <SearchBar />
            
            <button className="relative p-2 text-gray-600 hover:text-gray-900 transition-colors">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-2 h-2 rounded-full" style={{ backgroundColor: '#db4b25' }}></span>
            </button>
            
            <button className="p-2 rounded-lg text-white transition-all hover:scale-105" style={{ backgroundColor: '#db4b25' }}>
              <User className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header
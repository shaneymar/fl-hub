import React from 'react'
import { BookOpen, TrendingUp, Home, SquarePen,FileText, Tag, Info, Mail, Settings, Bookmark, Users } from 'lucide-react';
import UserProfile from './UserProfile';
import NavigationItem from './NavigationItem';
import { Link, useNavigate } from 'react-router-dom';

const SidebarNavigation = ({ isOpen, onClose, activeNavItem, onNavItemClick }) => {

    const navigate = useNavigate();

    const navigationItems = [
    { name: 'Home', icon: Home, href: '/' },
    { name: 'Write Post', icon: SquarePen, href: '/write' },
    { name: 'Articles', icon: FileText, href: '/articles' },
    { name: 'Categories', icon: Tag, href: '/categories' },
    { name: 'Bookmarks', icon: Bookmark, href: '/bookmarks' },
    { name: 'Authors', icon: Users, href: '/authors' },
    { name: 'Trending', icon: TrendingUp, href: '/trending' },
    
  ];

  const bottomNavItems = [
    { name: 'Settings', icon: Settings, href: '#' },
    { name: 'About', icon: Info, href: '#' },
    { name: 'Contact', icon: Mail, href: '#' }
  ];

   const handleBottomNavClick = (href) => {
    navigate(href);
    onClose(); // Close mobile menu
  };
  return (
      <>
      <div className={`fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-lg transform ${isOpen ? 'translate-x-0' : '-translate-x-full'} transition-transform duration-300 ease-in-out lg:translate-x-0`}>
        <div className="flex flex-col h-full">
          {/* Logo */}
          <Link to="/" className="flex items-center px-6 py-4 border-b border-gray-200 hover:bg-gray-50">
            <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#db4b25' }}>
              <BookOpen className="w-6 h-6 text-white" />
            </div>
            <span className="ml-3 text-xl font-bold" style={{ color: '#2e3346' }}>FindLawHub</span>
          </Link>

          <UserProfile />

          {/* Navigation Items */}
          <nav className="flex-1 px-4 py-4 space-y-2 overflow-y-auto">
            {navigationItems.map((item) => (
              <NavigationItem
                key={item.name}
                item={item}
                isActive={activeNavItem === item.name}
                onClick={onNavItemClick}
              />
            ))}
          </nav>

          {/* Bottom Navigation */}
          <div className="px-4 py-4 border-t border-gray-200 space-y-2">
            {bottomNavItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.name}
                  onClick={() => handleBottomNavClick(item.href)}
                  className="w-full flex items-center px-4 py-3 text-left rounded-lg font-medium text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition-all"
                >
                  <Icon className="w-5 h-5 mr-3" />
                  {item.name}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}
    </>
  )
}

export default SidebarNavigation
import React, {useState} from "react";
import { Search, Bell, User, Heart, MessageCircle, Share2, BookOpen, TrendingUp, Calendar, Clock, Eye, ChevronRight, Menu, X, Home, FileText, Tag, Info, Mail, Settings, Star, Bookmark, Users } from 'lucide-react';
import SidebarNavigation from "./SidebarNavigation";
import Header from "./Header";
import { useLocation, Routes, Route} from "react-router-dom";
import MainContent from "./MainContent";
import RightSidebar from "./RightSidebar";
import ArticlePage from "../pages/ArticlePage";
import WritePost from "../pages/WritePost";
import Category from '../pages/Category'
import Authors from "../pages/Authors";
import Trending from "../pages/Trending";
import FeaturedBanner from './FeaturedBanner';


const BlogWebsite = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState('All');
  //const [activeNavItem, setActiveNavItem] = useState('Home');

  const location = useLocation();
  const isWritePage = location.pathname === "/write";
  // Determine active nav item based on current route
  const getActiveNavItem = () => {
    const path = location.pathname;
    switch (path) {
      case '/':
      case '/home':
        return 'Home';
      case '/articles':
        return 'Articles';
      case '/write':
        return 'Write Post'
      case '/categories':
        return 'Categories';
      case '/bookmarks':
        return 'Bookmarks';
      case '/authors':
        return 'Authors';
      case '/trending':
        return 'Trending';
      default:
        return 'Home';
    }
  };

  const activeNavItem = getActiveNavItem();


  const categories = ['All', 'Technology', 'Design', 'Business', 'Lifestyle', 'Travel'];
  
  const featuredPost = {
    id: 1,
    title: "The Future of Web Development: Trends to Watch in 2025",
    excerpt: "Explore the cutting-edge technologies and methodologies that are shaping the future of web development, from AI integration to new frameworks.",
    author: "Sarah Chen",
    date: "Aug 5, 2025",
    readTime: "8 min read",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
    category: "Technology",
    views: "2.4k",
    likes: 156
  };

  const blogPosts = [
    {
      id: 2,
      title: "Mastering Modern UI/UX Design Principles",
      excerpt: "Learn the essential design principles that create exceptional user experiences in today's digital landscape.",
      author: "Alex Johnson",
      date: "Aug 4, 2025",
      readTime: "6 min read",
      image: "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      category: "Design",
      views: "1.8k",
      likes: 89
    },
    {
      id: 3,
      title: "Building Scalable Business Solutions",
      excerpt: "Discover strategies for creating business solutions that grow with your company's needs and market demands.",
      author: "Michael Torres",
      date: "Aug 3, 2025",
      readTime: "10 min read",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      category: "Business",
      views: "3.1k",
      likes: 201
    },
    {
      id: 4,
      title: "The Art of Minimalist Living",
      excerpt: "Embrace simplicity and discover how minimalism can transform your daily life and mental well-being.",
      author: "Emma Wilson",
      date: "Aug 2, 2025",
      readTime: "5 min read",
      image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      category: "Lifestyle",
      views: "2.7k",
      likes: 134
    },
    {
      id: 5,
      title: "Hidden Gems: European Travel Guide",
      excerpt: "Uncover the most beautiful and lesser-known destinations across Europe for your next adventure.",
      author: "David Park",
      date: "Aug 1, 2025",
      readTime: "12 min read",
      image: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      category: "Travel",
      views: "4.2k",
      likes: 287
    },
    
  ];

  const trendingTopics = [
    "React 19 Features",
    "AI in Web Design",
    "Remote Work Tips",
    "Sustainable Tech",
    "Digital Nomad Life"
  ];

  return (
    <div className="min-h-screen flex" style={{ backgroundColor: '#e8eaec' }}>
      <SidebarNavigation
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        activeNavItem={activeNavItem}
        onNavItemClick={() => {}} // This can be empty since navigation is handled by router
      />

      <div className="flex-1 flex flex-col ml-0 lg:ml-64">
        <Header
          activeNavItem={activeNavItem}
          onMenuToggle={() => setIsSidebarOpen(!isSidebarOpen)}
        />
<main className="flex-1 px-4 sm:px-6 lg:px-8 py-8">
  <div className="max-w-6xl mx-auto">
    <FeaturedBanner />

    <div className={`grid ${isWritePage ? 'grid-cols-1' : 'grid-cols-1 xl:grid-cols-4'} gap-8`}>
      <div className={`${isWritePage ? 'col-span-1 xl:col-span-4' : 'xl:col-span-3'}`}>
        <Routes>
          <Route
            path="/"
            element={
              <MainContent
                featuredPost={featuredPost}
                blogPosts={blogPosts}
                categories={categories}
                activeCategory={activeCategory}
                onCategoryChange={setActiveCategory}
              />
            }
          />
          <Route path="/articles" element={<ArticlePage />} />
          <Route path="/write" element={<WritePost />} />
          <Route path="/categories" element={<Category />} />
          <Route path="/authors" element={<Authors />} />
          <Route path="/trending" element={<Trending />} />
        </Routes>
      </div>

      {!isWritePage && (
        <RightSidebar
          trendingTopics={trendingTopics}
          popularPosts={blogPosts}
        />
      )}
      </div>
      </div>
    </main>
      </div>
    </div>
  );
};

export default BlogWebsite;
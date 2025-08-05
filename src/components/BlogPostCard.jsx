import React from "react";
import PostMetadata from "./PostMetadata";
import { Bookmark, Eye, Heart, User } from "lucide-react";

const BlogPostCard = ({ post }) => {
  return (
    <article className="bg-white rounded-2xl shadow-sm overflow-hidden hover:shadow-md transition-all hover:-translate-y-1">
      <div className="relative">
        <img 
          src={post.image} 
          alt={post.title}
          className="w-full h-48 object-cover"
        />
        <div className="absolute top-3 left-3">
          <span className="px-2 py-1 bg-white bg-opacity-90 text-gray-700 text-xs font-medium rounded-md">
            {post.category}
          </span>
        </div>
        <div className="absolute top-3 right-3">
          <button className="p-1.5 bg-white bg-opacity-90 rounded-full hover:bg-opacity-100 transition-all">
            <Bookmark className="w-3 h-3 text-gray-600" />
          </button>
        </div>
      </div>
      
      <div className="p-5">
        <PostMetadata 
          date={post.date}
          readTime={post.readTime}
          showViews={false}
        />
        
        <h2 className="text-lg font-bold mb-3 line-clamp-2 hover:text-opacity-80 cursor-pointer" style={{ color: '#2e3346' }}>
          {post.title}
        </h2>
        
        <p className="text-gray-600 text-sm mb-4 line-clamp-3">
          {post.excerpt}
        </p>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-6 h-6 rounded-full bg-gray-300 flex items-center justify-center">
              <User className="w-4 h-4 text-gray-600" />
            </div>
            <span className="text-sm font-medium" style={{ color: '#2e3346' }}>{post.author}</span>
          </div>
          
          <div className="flex items-center space-x-3 text-gray-500">
            <div className="flex items-center space-x-1">
              <Eye className="w-3 h-3" />
              <span className="text-xs">{post.views}</span>
            </div>
            <button className="flex items-center space-x-1 hover:text-red-500 transition-colors">
              <Heart className="w-3 h-3" />
              <span className="text-xs">{post.likes}</span>
            </button>
          </div>
        </div>
      </div>
    </article>
  );
};

export default BlogPostCard
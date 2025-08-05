import React from "react";
import AuthorInfo from "./AuthorInfo";
import PostActions from "./PostActions";
import PostMetadata from "./PostMetadata";
import { Bookmark } from "lucide-react";

const FeaturedPost = ({ post }) => {
  return (
    <div className="bg-white rounded-2xl shadow-sm overflow-hidden mb-8 hover:shadow-md transition-shadow">
      <div className="relative">
        <img 
          src={post.image} 
          alt={post.title}
          className="w-full h-64 sm:h-80 object-cover"
        />
        <div className="absolute top-4 left-4">
          <span className="px-3 py-1 text-white text-sm font-medium rounded-full" style={{ backgroundColor: '#db4b25' }}>
            Featured
          </span>
        </div>
        <div className="absolute top-4 right-4">
          <button className="p-2 bg-white bg-opacity-90 rounded-full hover:bg-opacity-100 transition-all">
            <Bookmark className="w-4 h-4 text-gray-600" />
          </button>
        </div>
      </div>
      
      <div className="p-6 sm:p-8">
        <PostMetadata 
          category={post.category}
          date={post.date}
          readTime={post.readTime}
          views={post.views}
        />
        
        <h1 className="text-2xl sm:text-3xl font-bold mb-4" style={{ color: '#2e3346' }}>
          {post.title}
        </h1>
        
        <p className="text-gray-600 text-lg mb-6 leading-relaxed">
          {post.excerpt}
        </p>
        
        <div className="flex items-center justify-between">
          <AuthorInfo author={post.author} />
          <PostActions views={post.views} likes={post.likes} />
        </div>
      </div>
    </div>
  );
};

export default FeaturedPost
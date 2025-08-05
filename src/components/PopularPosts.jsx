import React from "react";
import { Star } from "lucide-react";


const PopularPosts = ({ posts }) => {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm">
      <h3 className="text-lg font-bold mb-4 flex items-center" style={{ color: '#2e3346' }}>
        <Star className="w-5 h-5 mr-2" style={{ color: '#db4b25' }} />
        Popular
      </h3>
      <div className="space-y-4">
        {posts.slice(0, 3).map((post) => (
          <div key={post.id} className="flex space-x-3">
            <div className="flex-shrink-0 w-16 h-16 rounded-lg overflow-hidden">
              <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="text-sm font-medium line-clamp-2 mb-1" style={{ color: '#2e3346' }}>
                {post.title}
              </h4>
              <p className="text-xs text-gray-500">{post.readTime}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PopularPosts
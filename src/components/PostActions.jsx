import React from "react";
import { Eye, Heart, Share2 } from "lucide-react";

const PostActions = ({ views, likes, showShare = true }) => {
  return (
    <div className="flex items-center space-x-4 text-gray-500">
      {views && (
        <div className="flex items-center space-x-1">
          <Eye className="w-4 h-4" />
          <span className="text-sm">{views}</span>
        </div>
      )}
      <button className="flex items-center space-x-1 hover:text-red-500 transition-colors">
        <Heart className="w-4 h-4" />
        <span className="text-sm">{likes}</span>
      </button>
      {showShare && (
        <button className="hover:text-blue-500 transition-colors">
          <Share2 className="w-4 h-4" />
        </button>
      )}
    </div>
  );
};

export default PostActions;
import React from "react";
import { Calendar, Eye, Clock } from "lucide-react";


const PostMetadata = ({ category, date, readTime, views,  showViews = true }) => {
  return (
    <div className="flex items-center space-x-3 text-xs text-gray-500 mb-3">
      {category && <span className="px-2 py-1 bg-gray-100 rounded-md">{category}</span>}
      <div className="flex items-center space-x-1">
        <Calendar className="w-3 h-3" />
        <span>{date}</span>
      </div>
      <div className="flex items-center space-x-1">
        <Clock className="w-3 h-3" />
        <span>{readTime}</span>
      </div>
      {showViews && views && (
        <div className="flex items-center space-x-1">
          <Eye className="w-3 h-3" />
          <span>{views}</span>
        </div>
      )}
    </div>
  );
};

export default PostMetadata
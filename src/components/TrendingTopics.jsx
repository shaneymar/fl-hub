import React from "react";
import { TrendingUp, ChevronRight } from "lucide-react";

const TrendingTopics = ({ topics }) => {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm">
      <h3 className="text-lg font-bold mb-4 flex items-center" style={{ color: '#2e3346' }}>
        <TrendingUp className="w-5 h-5 mr-2" style={{ color: '#db4b25' }} />
        Trending
      </h3>
      <div className="space-y-3">
        {topics.map((topic, index) => (
          <div key={index} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-b-0">
            <span className="text-sm text-gray-700 hover:text-gray-900 cursor-pointer">{topic}</span>
            <ChevronRight className="w-4 h-4 text-gray-400" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default TrendingTopics
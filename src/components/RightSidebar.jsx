import React from "react";
import StatsCard from "./StatsCard";
import TrendingTopics from "./TrendingTopics";
import PopularPosts from "./PopularPosts";

const RightSidebar = ({ trendingTopics, popularPosts }) => {
  return (
    <div className="xl:col-span-1">
      <div className="space-y-6">
        <StatsCard />
        <TrendingTopics topics={trendingTopics} />
        <PopularPosts posts={popularPosts} />
      </div>
    </div>
  );
};

export default RightSidebar
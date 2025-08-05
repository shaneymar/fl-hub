import React from "react";
import FeaturedPost from "./FeaturedPost";
import CategoryFilter from "./CategoryFilter";
import BlogPostCard from "./BlogPostCard";
//import FeaturedBanner from "./FeaturedBanner";

const MainContent = ({ featuredPost, blogPosts, categories, activeCategory, onCategoryChange }) => {
  const filteredPosts = activeCategory === 'All' 
    ? blogPosts 
    : blogPosts.filter(post => post.category === activeCategory);

  return (
    <div className="xl:col-span-3">
      
      <FeaturedPost post={featuredPost} />
      <CategoryFilter 
        categories={categories}
        activeCategory={activeCategory}
        onCategoryChange={onCategoryChange}
      />
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredPosts.map((post) => (
          <BlogPostCard key={post.id} post={post} />
        ))}
      </div>

      
    </div>
  );
};

export default MainContent
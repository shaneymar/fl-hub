import React, { useState, useEffect } from "react";
import { toast } from "react-toastify";



const WritePost = () => {
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [author, setAuthor] = useState("");
  const [date, setDate] = useState("");
  const [category, setCategory] = useState("");
  const [excerpt, setExcerpt] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    const generatedSlug = title
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-");
    setSlug(generatedSlug);
  }, [title]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const postData = {
      title,
      slug,
      imageUrl,
      author,
      date,
      category,
      excerpt,
      description: JSON.stringify(description),
    };

    console.log("Post Submitted:", postData);
    toast.success("Post submitted successfully!");

    setImageUrl("");
    setAuthor("");
    setCategory("");
    setExcerpt("");
    setDate("");
    setDescription("");
    setTitle("");
  };

  return (
    <div className="min-h-screen px-4 py-6 bg-gray-100">
      <div className="max-w-6xl mx-auto bg-white p-6 rounded-lg shadow">
        <h1 className="text-2xl font-bold mb-6 text-gray-800">
          Write a New Post
        </h1>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Row 1: Title + Slug */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block mb-1 font-medium text-gray-800">Title</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full border border-gray-300 rounded-md px-3 py-2"
                required
              />
            </div>
            <div>
              <label className="block mb-1 font-medium text-gray-800">Slug</label>
              <input
                type="text"
                value={slug}
                readOnly
                className="w-full bg-gray-100 border border-gray-300 rounded-md px-3 py-2"
              />
            </div>
          </div>

          {/* Row 2: Date + Author */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block mb-1 font-medium text-gray-800">Date</label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full border border-gray-300 rounded-md px-3 py-2"
                required
              />
            </div>
            <div>
              <label className="block mb-1 font-medium text-gray-800">Author</label>
              <input
                type="text"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                className="w-full border border-gray-300 rounded-md px-3 py-2"
                required
              />
            </div>
          </div>

          {/* Row 3: Category + Image URL */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block mb-1 font-medium text-gray-800">Category</label>
              <input
                type="text"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full border border-gray-300 rounded-md px-3 py-2"
                required
              />
            </div>
            <div>
              <label className="block mb-1 font-medium text-gray-800">Image URL</label>
              <input
                type="url"
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                className="w-full border border-gray-300 rounded-md px-3 py-2"
              />
            </div>
          </div>

          {/* Row 4: Excerpt */}
          <div>
            <label className="block mb-1 font-medium text-gray-800">Excerpt</label>
            <textarea
              value={excerpt}
              onChange={(e) => setExcerpt(e.target.value)}
              className="w-full border border-gray-300 rounded-md px-3 py-2"
              rows={3}
              required
            />
          </div>

          {/* Row 5: Description as Rich Text */}
         <div>
            <label className="block mb-1 font-medium text-gray-800">Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full border border-gray-300 rounded-md px-3 py-2"
              rows={6}
              placeholder="Write your post description..."
              required
            />
          </div>

          {/* Row 6: Button */}
          <div className="flex justify-end">
            <button
              type="submit"
              className="bg-[#db4b25] hover:bg-[#bf3d1e] text-white font-semibold px-6 py-2 rounded-md"
            >
              Submit Post
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default WritePost;

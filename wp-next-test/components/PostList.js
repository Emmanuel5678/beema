// components/PostList.js
import React from "react";

export default function PostList({ posts, showAll, settings }) {
  // Determine which posts to show based on toggle
  const displayedPosts = showAll ? posts : posts.slice(0, 3);

  // Handle empty state
  if (!posts || posts.length === 0) {
    return (
      <div className="p-4 text-gray-500">
        No posts available. Make sure WordPress is running.
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Show site settings if available */}
      {settings && (
        <div className="mb-6">
          <h1 className="text-2xl font-bold">{settings.title}</h1>
          <p className="text-gray-600">{settings.description}</p>
        </div>
      )}

      {/* Header showing current view */}
      <h2 className="text-xl font-semibold">
        {showAll ? "All Posts" : "Recent Posts"}
      </h2>

      {/* Posts list */}
      <ul className="space-y-2">
        {displayedPosts.map((post) => (
          <li key={post.id} className="p-3 bg-gray-50 rounded">
            <h3 className="font-medium">{post.title}</h3>
            <p className="text-sm text-gray-500">
              {new Date(post.date).toLocaleDateString()}
            </p>
          </li>
        ))}
      </ul>

      {/* Post count indicator */}
      <p className="text-sm text-gray-400">
        Showing {displayedPosts.length} of {posts.length} posts
      </p>
    </div>
  );
}

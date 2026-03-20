// pages/index.js
import React, { useState, useEffect } from "react";
import PostList from "../components/PostList";
import ToggleButton from "../components/ToggleButton";
import ExchangeRate from "../components/ExchangeRate";
import CurrencySetting from "../components/CurrencySetting";
import NameForm from "../components/NameForm";
import { fetchPosts } from "../lib/api/graphql";

export default function Home() {
  // State for posts
  const [posts, setPosts] = useState([]);
  const [settings, setSettings] = useState(null);
  const [showAll, setShowAll] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch posts on mount
  useEffect(() => {
    async function loadPosts() {
      try {
        setLoading(true);
        const data = await fetchPosts();
        setPosts(data.posts);
        setSettings(data.settings);
        setError(null);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadPosts();
  }, []);

  // Show loading state
  if (loading) {
    return (
      <div className="container mx-auto p-4">
        <div className="text-center py-8">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
          <p className="mt-2 text-gray-600">Loading posts...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-4 max-w-4xl">
      <div className="space-y-6">
        {/* Header */}
        <header className="bg-blue-600 text-white p-4 rounded-lg">
          <h1 className="text-2xl font-bold">WordPress Headless CMS Demo</h1>
          <p className="text-blue-100">Next.js + WordPress + GraphQL + REST</p>
        </header>

        {/* Posts Section */}
        <section className="bg-white shadow rounded-lg p-6">
          <h2 className="text-xl font-bold mb-4 flex items-center">
            <span className="bg-blue-100 text-blue-800 p-1 rounded mr-2">
              📝
            </span>
            Blog Posts
          </h2>

          {error ? (
            <div className="p-4 bg-red-50 text-red-700 rounded">
              Error loading posts: {error}
            </div>
          ) : (
            <>
              <PostList posts={posts} showAll={showAll} settings={settings} />
              <div className="mt-4">
                <ToggleButton
                  showAll={showAll}
                  onToggle={() => setShowAll(!showAll)}
                />
              </div>
            </>
          )}
        </section>

        {/* External Data Section */}
        <section className="bg-white shadow rounded-lg p-6">
          <h2 className="text-xl font-bold mb-4 flex items-center">
            <span className="bg-green-100 text-green-800 p-1 rounded mr-2">
              🌐
            </span>
            External Data
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            <ExchangeRate />
            <CurrencySetting />
          </div>
        </section>

        {/* Custom API Section */}
        <section className="bg-white shadow rounded-lg p-6">
          <h2 className="text-xl font-bold mb-4 flex items-center">
            <span className="bg-purple-100 text-purple-800 p-1 rounded mr-2">
              ⚡
            </span>
            WordPress Custom API
          </h2>
          <NameForm />
        </section>

        {/* Architecture Info */}
        <section className="bg-gray-50 rounded-lg p-4 text-sm text-gray-600">
          <h3 className="font-semibold mb-2">📋 Architecture Overview:</h3>
          <ul className="list-disc ml-5 space-y-1">
            <li>Posts fetched via GraphQL from WordPress</li>
            <li>Exchange rate from exchangerate.host API</li>
            <li>Currency from EDD plugin REST endpoint</li>
            <li>Name reversal via WordPress custom endpoints</li>
            <li>All API calls in lib/api/, components in components/</li>
          </ul>
        </section>
      </div>
    </div>
  );
}

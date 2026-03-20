// components/NameForm.js
import React, { useState } from "react";

const WORDPRESS_URL =
  process.env.NEXT_PUBLIC_WORDPRESS_URL || "http://wp-headless-test.local";

export default function NameForm() {
  const [name, setName] = useState("");
  const [reversedName, setReversedName] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name.trim()) {
      setError("Please enter a name");
      return;
    }

    setLoading(true);
    setError(null);
    setSuccess(false);

    try {
      // POST the name
      const postRes = await fetch(
        `${WORDPRESS_URL}/wp-json/custom/v1/submit-name`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name }),
        },
      );

      if (!postRes.ok) {
        throw new Error(`HTTP error! status: ${postRes.status}`);
      }

      const postData = await postRes.json();
      console.log("POST response:", postData);

      // GET the reversed name
      const getRes = await fetch(`${WORDPRESS_URL}/wp-json/custom/v1/get-name`);

      if (!getRes.ok) {
        throw new Error(`HTTP error! status: ${getRes.status}`);
      }

      const getData = await getRes.json();
      console.log("GET response:", getData);

      setReversedName(getData.reversed_name || "");
      setSuccess(true);
      setName("");
    } catch (err) {
      console.error("Name form error:", err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-4 border rounded-lg space-y-4 bg-white">
      <h3 className="text-lg font-semibold">WordPress Name Reversal Demo</h3>

      <form onSubmit={handleSubmit} className="space-y-3">
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter your name"
          className="w-full p-2 border rounded"
          disabled={loading}
        />
        <button
          type="submit"
          disabled={loading || !name.trim()}
          className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 disabled:bg-gray-300"
        >
          {loading ? "Processing..." : "Submit to WordPress"}
        </button>
      </form>

      {error && (
        <div className="p-3 bg-red-50 text-red-700 rounded">❌ {error}</div>
      )}

      {success && reversedName && (
        <div className="p-3 bg-blue-50 rounded">
          <p className="font-bold">Reversed name: {reversedName}</p>
        </div>
      )}
    </div>
  );
}

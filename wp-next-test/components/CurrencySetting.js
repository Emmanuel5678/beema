// components/CurrencySetting.js
import React, { useState, useEffect } from "react";
import { fetchEDDSettings } from "../lib/api/wordpressRest";

export default function CurrencySetting() {
  const [currency, setCurrency] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function getCurrency() {
      try {
        const settings = await fetchEDDSettings();
        // EDD typically returns currency in the response
        setCurrency(settings.currency || "USD (default)");
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    getCurrency();
  }, []);

  if (loading) return <div className="text-gray-500">Loading currency...</div>;
  if (error) return <div className="text-red-500">Currency unavailable</div>;

  return (
    <div className="p-3 bg-purple-50 rounded">
      <h3 className="font-semibold">Store Currency (EDD)</h3>
      <p className="text-lg">{currency}</p>
    </div>
  );
}

// components/ExchangeRate.js
import React, { useState, useEffect } from "react";

export default function ExchangeRate() {
  const [rate, setRate] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [lastUpdated, setLastUpdated] = useState(null);

  useEffect(() => {
    let isMounted = true;
    const controller = new AbortController();

    async function fetchRate() {
      try {
        setLoading(true);

        // Try multiple API endpoints
        const apis = [
          "https://api.exchangerate.host/latest?base=NGN&symbols=USD",
          "https://api.exchangerate-api.com/v4/latest/NGN",
          "https://open.er-api.com/v6/latest/NGN",
        ];

        let rate = null;

        for (const api of apis) {
          try {
            const response = await fetch(api, {
              signal: controller.signal,
              timeout: 5000,
            });

            if (!response.ok) continue;

            const data = await response.json();

            if (data.rates && data.rates.USD) {
              rate = data.rates.USD;
              break;
            }
          } catch (e) {
            continue;
          }
        }

        if (isMounted) {
          if (rate) {
            setRate(rate);
            setLastUpdated(new Date().toLocaleTimeString());
            setError(null);
          } else {
            // Fallback rate
            setRate(0.00065);
            setError("Using estimated rate - live rates unavailable");
          }
          setLoading(false);
        }
      } catch (err) {
        if (isMounted) {
          setError("Exchange rate temporarily unavailable");
          setRate(0.00065); // Fallback rate
          setLoading(false);
        }
      }
    }

    fetchRate();

    // Refresh every 5 minutes
    const interval = setInterval(fetchRate, 5 * 60 * 1000);

    return () => {
      isMounted = false;
      controller.abort();
      clearInterval(interval);
    };
  }, []);

  if (loading) {
    return (
      <div className="p-3 bg-gray-50 rounded animate-pulse">
        <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
        <div className="h-4 bg-gray-200 rounded w-1/2"></div>
      </div>
    );
  }

  return (
    <div className="p-3 bg-gradient-to-r from-green-50 to-green-100 rounded-lg border border-green-200">
      <h3 className="font-semibold text-green-800 flex items-center">
        <span className="mr-2">💱</span>
        NGN to USD Exchange Rate
      </h3>

      <div className="mt-2">
        <p className="text-2xl font-bold text-green-700">
          ₦1 = ${rate?.toFixed(4)}
        </p>
        <p className="text-sm text-gray-600 mt-1">
          1 USD = {(1 / rate).toFixed(2)} NGN
        </p>
      </div>

      {error && (
        <p className="text-xs text-amber-600 mt-2 flex items-center">
          <span className="mr-1">⚠️</span>
          {error}
        </p>
      )}

      {lastUpdated && (
        <p className="text-xs text-gray-500 mt-2">Updated: {lastUpdated}</p>
      )}
    </div>
  );
}

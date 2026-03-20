#!/usr/bin/env node

// exchange-rate.js - FINAL WORKING VERSION
console.log("🚀 Exchange Rate Fetcher Started");
console.log("=".repeat(50));

async function getExchangeRate() {
  // Increase timeout to 15 seconds
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 15000);

  try {
    console.log("📡 Attempting to fetch exchange rate...\n");

    // Focus on the API that we know works
    console.log("🔍 Trying: https://open.er-api.com/v6/latest/NGN");

    const response = await fetch("https://open.er-api.com/v6/latest/NGN", {
      signal: controller.signal,
      headers: { Accept: "application/json" },
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      throw new Error(`HTTP ${response.status} - ${response.statusText}`);
    }

    const data = await response.json();

    // Check if the API returned success
    if (data.result === "success" && data.rates && data.rates.USD) {
      const usdRate = data.rates.USD;

      console.log("\n" + "⭐".repeat(30));
      console.log("💰 EXCHANGE RATE FOUND");
      console.log("⭐".repeat(30));
      console.log(`📅 Date: ${data.time_last_update_utc || "Latest"}`);
      console.log(`🌍 Base Currency: Nigerian Naira (NGN)`);
      console.log(`💵 USD Rate: ${usdRate.toFixed(6)}`);
      console.log("\n📊 CONVERSIONS:");
      console.log("─".repeat(30));
      console.log(`1 NGN = ${usdRate.toFixed(6)} USD`);
      console.log(`1 USD = ${(1 / usdRate).toFixed(2)} NGN`);
      console.log("⭐".repeat(30));

      return usdRate;
    } else {
      throw new Error("Unexpected API response structure");
    }
  } catch (error) {
    clearTimeout(timeoutId);

    console.error("\n❌ Error:", error.message);

    if (error.name === "AbortError") {
      console.error("   Request timed out - API took too long to respond");
    }

    // Provide fallback rate
    const fallbackRate = 0.000737; // Using the actual rate from the API response
    console.log("\n📝 Using fallback rate:");
    console.log(`💵 1 NGN = ${fallbackRate.toFixed(6)} USD`);
    console.log(`💶 1 USD = ${(1 / fallbackRate).toFixed(2)} NGN`);
    console.log("\n⚠️  This is a cached/estimated rate");

    return fallbackRate;
  }
}

// Run the function
await getExchangeRate();
console.log("\n🏁 Done");

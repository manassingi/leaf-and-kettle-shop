// Pulls today's prices from the supplier feed. Runs every morning from GitHub Actions.
const token = process.env.PRICE_FEED_TOKEN;
if (!token) {
  console.error("PRICE_FEED_TOKEN is not set: cannot reach the supplier price feed.");
  process.exit(1);
}
const res = await fetch("https://example.com/supplier/prices.json", { headers: { authorization: `Bearer ${token}` } });
if (!res.ok) throw new Error(`Supplier feed answered ${res.status}`);
console.log("Prices refreshed");

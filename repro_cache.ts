import { Cache } from "./src/pokecache.js";

async function testCache() {
  const interval = 1000;
  const cache = new Cache(interval);

  console.log("Testing Cache add/get...");
  cache.add("key1", "val1");
  const val = cache.get("key1");
  if (val === "val1") {
    console.log("PASS: get('key1') === 'val1'");
  } else {
    console.error(`FAIL: get('key1') === ${val}`);
  }

  console.log("Testing Cache reaping...");
  cache.add("old", "data");
  console.log("Waiting 2 seconds for reaping...");
  await new Promise(resolve => setTimeout(resolve, 2000));

  const reapedVal = cache.get("old");
  if (reapedVal === undefined) {
    console.log("PASS: 'old' was reaped");
  } else {
    console.error(`FAIL: 'old' was not reaped, val = ${reapedVal}`);
  }

  console.log("Testing fresh entry not reaped...");
  cache.add("fresh", "newdata");
  await new Promise(resolve => setTimeout(resolve, 500));
  const freshVal = cache.get("fresh");
  if (freshVal === "newdata") {
    console.log("PASS: 'fresh' still exists");
  } else {
    console.error(`FAIL: 'fresh' was reaped too early`);
  }

  cache.stopReapLoop();
  console.log("Manual test finished.");
}

testCache().catch(console.error);

import { describe, it, expect, vi } from "vitest";
import { Cache } from "./pokecache.js";

describe("Cache", () => {
  it("should add and get an item", () => {
    const cache = new Cache(1000);
    cache.add("test", { data: "hello" });
    const val = cache.get<{ data: string }>("test");
    expect(val).toEqual({ data: "hello" });
    cache.stopReapLoop();
  });

  it("should return undefined for missing item", () => {
    const cache = new Cache(1000);
    const val = cache.get("missing");
    expect(val).toBeUndefined();
    cache.stopReapLoop();
  });

  it("should reap old entries", async () => {
    const interval = 100;
    const cache = new Cache(interval);
    
    cache.add("old", "data1");
    
    // Wait for longer than the interval
    await new Promise(resolve => setTimeout(resolve, interval * 2));
    
    const val = cache.get("old");
    expect(val).toBeUndefined();
    
    cache.stopReapLoop();
  });

  it("should not reap fresh entries", async () => {
    const interval = 500;
    const cache = new Cache(interval);
    
    cache.add("fresh", "data2");
    
    // Wait for less than the interval
    await new Promise(resolve => setTimeout(resolve, interval / 2));
    
    const val = cache.get("fresh");
    expect(val).toEqual("data2");
    
    cache.stopReapLoop();
  });
});

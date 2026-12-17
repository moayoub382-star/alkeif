// Run against a local production build. Never submit forms or follow external links.
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { createRequire } from "node:module";
import { setTimeout as wait } from "node:timers/promises";

const port = "3218";
const origin = "http://127.0.0.1:" + port;
const server = spawn(process.execPath, [
  createRequire(import.meta.url).resolve("next/dist/bin/next"),
  "start", "-H", "127.0.0.1", "-p", port,
], { stdio: "inherit" });
const get = (path) => fetch(origin + path, { redirect: "manual" });

try {
  for (let i = 0; i < 80; i++) {
    await wait(125);
    assert.equal(server.exitCode, null, "Failed to start test server");
    if (await get("/robots.txt").catch(() => null)) break;
  }
  const robots = await (await get("/robots.txt")).text();
  assert.match(robots, /Sitemap: https:\/\/alkeiflv\.com\/sitemap.xml/);
  const sitemap = await (await get("/sitemap.xml")).text();
  const paths = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(([, url]) => new URL(url).pathname);
  assert.ok(paths.includes("/") && paths.includes("/menu"));
  const pages = new Map();
  const titles = new Set();
  for (const path of paths) {
    const response = await get(path);
    assert.equal(response.status, 200, path);
    const html = await response.text();
    assert.equal(html.match(/<h1\b/g)?.length, 1, path);
    const title = html.match(/<title>(.*?)<\/title>/)?.[1];
    assert.ok(title && !titles.has(title), path);
    titles.add(title);
    const canonical = html.match(/rel="canonical" href="([^"]+)"/)?.[1];
    assert.equal(new URL(canonical).href, new URL(path, "https://alkeiflv.com").href);
    const schemas = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)]
      .map(([, data]) => JSON.parse(data)["@type"]);
    assert.ok(schemas.includes("Restaurant"), path);
    if (path === "/menu") assert.ok(schemas.includes("Menu"));
    if (path === "/faq") assert.ok(schemas.includes("FAQPage"));
    pages.set(path, html);
  }
  const links = new Set();
  for (const [source, html] of pages) {
    for (const [, href] of html.matchAll(/<a\b[^>]*?href="([/#][^"]*)"/g)) {
      const url = new URL(href, origin + source);
      assert.ok(pages.has(url.pathname), href);
      if (url.hash) assert.ok(pages.get(url.pathname).includes('id="' + url.hash.slice(1) + '"'), href);
      links.add(url.pathname + url.hash);
    }
  }
  for (const asset of ["/icon", "/apple-icon", "/en/opengraph-image", "/en/twitter-image"]) {
    const response = await get(asset);
    assert.equal(response.status, 200, asset);
    assert.match(response.headers.get("content-type"), /^image\//);
  }
  for (const [path, target, status] of [["/en", "/", 308], ["/ar/menu", "/menu", 301], ["/en/menu?q=1", "/menu?q=1", 308]]) {
    const response = await get(path);
    assert.equal(response.status, status);
    assert.equal(new URL(response.headers.get("location"), origin).href, origin + target);
  }
  assert.equal((await get("/nonexistent-route")).status, 404);
  console.log(`Verified ${pages.size} pages, ${links.size} link targets, metadata, icons and redirects.`);
} finally {
  server.kill();
}

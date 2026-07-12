import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

const templateRoot = new URL("../", import.meta.url);

async function render(pathname = "/") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}-${pathname}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request(`http://localhost${pathname}`, {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("server-renders the heritage landing page", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<title>听见八桂｜广西非遗文化声景<\/title>/);
  assert.match(html, /听见八桂/);
  assert.match(html, /山有回声，锦有经纬/);
  assert.match(html, /壮锦图案/);
  assert.match(html, /侗族大歌/);
  assert.match(html, /侗族建筑/);
  assert.match(html, /山水风光/);
  assert.doesNotMatch(html, /Starter Project|Your site is taking shape|react-loading-skeleton/);
});

test("keeps the homepage interactive, responsive, and asset-backed", async () => {
  const [page, experience, css, layout] = await Promise.all([
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/HeritageLanding.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/home.module.css", import.meta.url), "utf8"),
    readFile(new URL("../app/layout.tsx", import.meta.url), "utf8"),
  ]);

  assert.match(page, /<HeritageLanding \/>/);
  assert.match(experience, /^"use client";/);
  assert.match(experience, /aria-pressed=\{soundscapeActive\}/);
  assert.match(experience, /requestAnimationFrame/);
  assert.match(experience, /soundscape-timber-merge\.png/);
  assert.match(experience, /<canvas/);
  assert.match(css, /prefers-reduced-motion:\s*reduce/);
  assert.match(css, /@media \(pointer:\s*coarse\)/);
  assert.match(layout, /听见八桂｜广西非遗文化声景/);

  await Promise.all([
    access(new URL("../public/soundscape-timber-merge.png", import.meta.url)),
    access(new URL("../public/heritage-divider-v2.png", import.meta.url)),
    access(new URL("../public/motif-panels-v2.png", import.meta.url)),
  ]);
  await assert.rejects(access(new URL("public/_sites-preview", templateRoot)));
});

import { spawnSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = dirname(dirname(fileURLToPath(import.meta.url)));
const basePath = process.env.PAGES_BASE_PATH ?? "/-";
const nextBin = join(projectRoot, "node_modules", "next", "dist", "bin", "next");

const build = spawnSync(process.execPath, [nextBin, "build"], {
  cwd: projectRoot,
  env: {
    ...process.env,
    GITHUB_PAGES: "true",
    PAGES_BASE_PATH: basePath,
    NEXT_PUBLIC_SITE_BASE_PATH: basePath,
  },
  stdio: "inherit",
});

if (build.error) throw build.error;
if (build.status !== 0) process.exit(build.status ?? 1);

const outputRoot = join(projectRoot, "out");
const requiredFiles = [
  "index.html",
  "404.html",
  "weave/index.html",
  "song/index.html",
  "build/index.html",
  "field/index.html",
];

for (const relativePath of requiredFiles) {
  if (!existsSync(join(outputRoot, relativePath))) {
    throw new Error(`GitHub Pages export is missing ${relativePath}`);
  }
}

const collectFiles = (directory) => readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
  const absolutePath = join(directory, entry.name);
  return entry.isDirectory() ? collectFiles(absolutePath) : [absolutePath];
});

const escapedBasePath = basePath.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const escapedBaseSegment = escapedBasePath.slice(1);
const unprefixedAttribute = basePath
  ? new RegExp(`(?:src|poster|href)=["']/(?!${escapedBaseSegment}/)`)
  : null;
const unprefixedCssUrl = basePath
  ? new RegExp(`url\\(["']?/(?!${escapedBaseSegment}/)`)
  : null;

for (const htmlPath of collectFiles(outputRoot).filter((file) => file.endsWith(".html"))) {
  const html = readFileSync(htmlPath, "utf8");
  if (unprefixedAttribute?.test(html)) {
    throw new Error(`GitHub Pages export contains an unprefixed root URL in ${htmlPath}`);
  }
}

for (const cssPath of collectFiles(outputRoot).filter((file) => file.endsWith(".css"))) {
  const css = readFileSync(cssPath, "utf8");
  if (unprefixedCssUrl?.test(css)) {
    throw new Error(`GitHub Pages export contains an unprefixed CSS asset in ${cssPath}`);
  }
}

writeFileSync(join(outputRoot, ".nojekyll"), "", "utf8");
console.log(`Validated GitHub Pages export at ${basePath || "/"}`);

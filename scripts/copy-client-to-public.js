const fs = require("fs");
const path = require("path");

function copyDir(src, dest) {
  if (!fs.existsSync(dest)) fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const from = path.join(src, entry.name);
    const to = path.join(dest, entry.name);
    if (entry.isDirectory()) copyDir(from, to);
    else fs.copyFileSync(from, to);
  }
}

const dist = path.join(__dirname, "..", "client", "dist");
const publicDir = path.join(__dirname, "..", "public");

if (!fs.existsSync(dist)) {
  console.error("client/dist not found. Run `npm run build -w client` first.");
  process.exit(1);
}

// Clear public (keep folder)
for (const entry of fs.readdirSync(publicDir)) {
  fs.rmSync(path.join(publicDir, entry), { recursive: true, force: true });
}

copyDir(dist, publicDir);
console.log("✅ Copied client/dist -> public/");

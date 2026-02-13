// Example script using remove.bg API (Node.js)
// This provides higher-quality background removal but requires an API key.
// Usage:
// 1. `npm init -y`
// 2. `npm install node-fetch@2 form-data` (or use built-in fetch on newer Node)
// 3. Set environment variable REMOVE_BG_KEY to your API key
// 4. `node scripts/removebg_example_node.js`

const fs = require("fs");
const path = require("path");
const fetch = require("node-fetch");
const FormData = require("form-data");

const folders = ["Coffees", "Drinks", "Food", "Desserts"];
const srcRoot = "assets";
const dstRoot = "assets/processed_removebg";
const API_KEY = process.env.REMOVE_BG_KEY; // set in environment

if (!API_KEY) {
  console.error(
    "Set REMOVE_BG_KEY environment variable with your remove.bg API key",
  );
  process.exit(1);
}

async function removeBgFile(inputPath, outputPath) {
  const form = new FormData();
  form.append("image_file", fs.createReadStream(inputPath));
  form.append("size", "auto");

  const res = await fetch("https://api.remove.bg/v1.0/removebg", {
    method: "POST",
    headers: {
      "X-Api-Key": API_KEY,
    },
    body: form,
  });

  if (!res.ok) {
    const txt = await res.text();
    throw new Error(`remove.bg error: ${res.status} ${txt}`);
  }

  const buffer = await res.buffer();
  fs.writeFileSync(outputPath, buffer);
}

(async () => {
  for (const folder of folders) {
    const inDir = path.join(srcRoot, folder);
    if (!fs.existsSync(inDir)) continue;
    const outDir = path.join(dstRoot, folder);
    fs.mkdirSync(outDir, { recursive: true });

    const files = fs
      .readdirSync(inDir)
      .filter((f) => /\.(jpg|jpeg|png|webp|avif)$/i.test(f));
    for (const file of files) {
      const input = path.join(inDir, file);
      const base = path.parse(file).name;
      const output = path.join(outDir, base + ".png");
      console.log("Processing", input);
      try {
        await removeBgFile(input, output);
        console.log("Saved", output);
      } catch (err) {
        console.error("Failed for", input, err.message);
      }
    }
  }
})();

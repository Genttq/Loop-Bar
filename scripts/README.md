Background removal scripts

What I added:
- `scripts/remove_background_imagemagick.ps1` — PowerShell script that uses ImageMagick to make white backgrounds transparent and writes PNGs to `assets/processed/<folder>`.
- `scripts/removebg_example_node.js` — Optional Node.js example that uses the remove.bg API for higher-quality removal; outputs to `assets/processed_removebg/<folder>`.

Recommended (ImageMagick, offline & free):
1. Install ImageMagick: https://imagemagick.org
   - Make sure `magick` is available in your PATH.
2. From project root run PowerShell:

```powershell
# run from project root (loop-bar)
./scripts/remove_background_imagemagick.ps1
```

3. Check processed outputs at `assets/processed/*` and replace product image `src` in `products.html` to point to processed files when you're happy with results.

Tips:
- Adjust the `$fuzz` value in the PowerShell script (default 12%) to capture slight color variation in backgrounds. Increase to 20% for varied backgrounds, decrease if too much of the subject is removed.
- For images with complex backgrounds or similar colors to the product, remove.bg gives much better results (but requires an API key and has usage costs).

remove.bg Node example:
- Create a Node project and install dependencies:

```bash
npm init -y
npm install node-fetch@2 form-data
```
- Set your API key in environment: `SET REMOVE_BG_KEY=your_key_here` (Windows PowerShell: `$env:REMOVE_BG_KEY = 'your_key'`)
- Run: `node scripts/removebg_example_node.js`

After processing:
- Replace image `src` paths in `products.html` from `assets/<folder>/name.jpg` to `assets/processed/<folder>/name.png` (or `assets/processed_removebg`), or update HTML dynamically to prefer processed images if present.

If you want, I can:
- Add a small JS function to prefer processed images automatically.
- Batch-update `products.html` to use processed images (I can do this once you confirm you want to overwrite src paths).

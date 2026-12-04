import sharp from "sharp";
import pngToIco from "png-to-ico";
import { writeFile } from "node:fs/promises";

const SOURCE = "public/icon-512.png"; // favicon isi image se banega
const SCALE = 0.65; // chhota number = zyada zoom out

const clear = { r: 0, g: 0, b: 0, alpha: 0 };

async function makeIcon(
  logoSource: Buffer,
  size: number,
  background: string | typeof clear = clear,
): Promise<Buffer> {
  const inner = Math.round(size * SCALE);
  const logo = await sharp(logoSource)
    .resize(inner, inner, { fit: "contain", background: clear })
    .toBuffer();

  return sharp({
    create: { width: size, height: size, channels: 4, background },
  })
    .composite([{ input: logo, gravity: "center" }])
    .png()
    .toBuffer();
}

async function main(): Promise<void> {
  // pehle se jo khaali border hai use hata do
  const trimmed = await sharp(SOURCE).trim().toBuffer();

  const outputs: Record<string, number> = {
    "favicon-48x48.png": 48,
    "favicon-96x96.png": 96,
    "favicon-144x144.png": 144,
    "icon-192.png": 192,
    "icon.png": 512,
  };

  for (const [name, size] of Object.entries(outputs)) {
    await writeFile(`public/${name}`, await makeIcon(trimmed, size));
  }

  // iOS ke liye solid background
  await writeFile(
    "public/apple-icon.png",
    await makeIcon(trimmed, 180, "#ffffff"),
  );

  const icoImages = await Promise.all(
    [16, 32, 48].map((size) => makeIcon(trimmed, size)),
  );
  await writeFile("public/favicon.ico", await pngToIco(icoImages));

  console.log("Favicons updated");
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});

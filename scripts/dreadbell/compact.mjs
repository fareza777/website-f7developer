import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import sharp from "sharp";

// All scenery GLBs use a single binary buffer with embedded material maps.
// Repack the buffer views after shrinking the maps. Geometry, indices,
// material slots, UVs and collision data stay byte-for-byte identical.
const padded = (data, fill = 0) =>
  Buffer.concat([data, Buffer.alloc((4 - (data.length % 4)) % 4, fill)]);
async function scenery(data, name) {
  if (data.toString("ascii", 0, 4) !== "glTF" || data.readUInt32LE(4) !== 2)
    throw Error("Expected GLB v2");
  const end = 20 + data.readUInt32LE(12);
  const model = JSON.parse(data.subarray(20, end).toString());
  if (
    model.buffers.length !== 1 ||
    model.buffers[0].uri ||
    data.readUInt32LE(end + 4) !== 0x004e4942
  )
    throw Error("Unexpected buffer layout");
  const chunks = [];
  let size = 0;
  for (const [i, view] of model.bufferViews.entries()) {
    if (view.buffer !== 0) throw Error("External GLB buffer");
    const start = end + 8 + (view.byteOffset || 0);
    let bytes = data.subarray(start, start + view.byteLength);
    const img = model.images.find((item) => item.bufferView === i);
    if (img) {
      const dim = name === "cantors.glb" ? 512 : 384;
      const image = sharp(bytes).resize(dim, dim, {
        fit: "inside",
        withoutEnlargement: true,
      });
      bytes =
        img.mimeType === "image/png"
          ? await image.png({ palette: true, quality: 88 }).toBuffer()
          : await image
              .jpeg({ quality: 76, chromaSubsampling: "4:4:4" })
              .toBuffer();
    }
    view.byteOffset = size;
    view.byteLength = bytes.length;
    const chunk = padded(bytes);
    chunks.push(chunk);
    size += chunk.length;
  }
  model.buffers[0].byteLength = size;
  const json = padded(Buffer.from(JSON.stringify(model)), 32);
  const header = Buffer.from(data.subarray(0, 20));
  header.writeUInt32LE(28 + json.length + size, 8);
  header.writeUInt32LE(json.length, 12);
  const bin = Buffer.from(data.subarray(end, end + 8));
  bin.writeUInt32LE(size, 0);
  return Buffer.concat([header, json, bin, ...chunks]);
}

export async function compactAssets(source, destination, menu) {
  for (const name of readdirSync(source)) {
    if (!/\.(webp|jpg|glb)$/.test(name)) continue;
    const data =
      name === "vesper.webp" ? menu : readFileSync(join(source, name));
    const dest = join(destination, name);
    if (name.endsWith(".glb")) {
      writeFileSync(dest, await scenery(data, name));
      continue;
    }
    // Preserve the three panorama strips and keep armor detail above the stone tier.
    const max = /^(horizons|vaults|vesper|sky)/.test(name)
      ? 1152
      : /^(cantor|seraph|causeway)/.test(name)
        ? 1024
        : /^(brown|rusty)/.test(name)
          ? 640
          : 512;
    const image = sharp(data).resize(max, max, {
      fit: "inside",
      withoutEnlargement: true,
    });
    if (name.endsWith(".jpg"))
      await image
        .jpeg({ quality: 73, chromaSubsampling: "4:4:4" })
        .toFile(dest);
    else
      await image
        .webp({ quality: name === "vesper.webp" ? 83 : 76, effort: 5 })
        .toFile(dest);
  }
}

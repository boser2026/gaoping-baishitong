// 生成高平百事通公开链接的二维码 PNG（零依赖：自带 PNG 编码）
const fs = require("fs");
const zlib = require("zlib");
const qrlib = require("D:/Gpbst/_tools/qrcode.js");

const URL = "https://boser2026.github.io/gaoping-baishitong/";
const qr = qrlib(0, "M");
qr.addData(URL);
qr.make();

const n = qr.getModuleCount();
const scale = 10;
const margin = 4; // 模块数
const size = (n + margin * 2) * scale; // 正方形

// 灰度位图：亮=255
const px = Buffer.alloc(size * size, 255);
for (let r = 0; r < n; r++) {
  for (let c = 0; c < n; c++) {
    if (!qr.isDark(r, c)) continue;
    const x0 = (c + margin) * scale, y0 = (r + margin) * scale;
    for (let y = y0; y < y0 + scale; y++) {
      px.fill(0, y * size + x0, y * size + x0 + scale);
    }
  }
}

// 组装 PNG（8bit 灰度，color type 0）
const raw = Buffer.alloc((size + 1) * size);
for (let y = 0; y < size; y++) {
  raw[y * (size + 1)] = 0; // filter: none
  px.copy(raw, y * (size + 1) + 1, y * size, (y + 1) * size);
}

function crc32(buf) {
  let c, crc = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c = (crc ^ buf[i]) & 0xff;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    crc = (crc >>> 8) ^ c;
  }
  return (crc ^ 0xffffffff) >>> 0;
}
function chunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length);
  const t = Buffer.from(type, "ascii");
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(Buffer.concat([t, data])));
  return Buffer.concat([len, t, data, crc]);
}

const ihdr = Buffer.alloc(13);
ihdr.writeUInt32BE(size, 0);
ihdr.writeUInt32BE(size, 4);
ihdr[8] = 8;  // bit depth
ihdr[9] = 0;  // grayscale
ihdr[10] = 0; ihdr[11] = 0; ihdr[12] = 0;

const png = Buffer.concat([
  Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
  chunk("IHDR", ihdr),
  chunk("IDAT", zlib.deflateSync(raw, { level: 9 })),
  chunk("IEND", Buffer.alloc(0)),
]);

fs.writeFileSync("D:/Gpbst/高平百事通-二维码.png", png);
console.log("modules=" + n + " size=" + size + " bytes=" + png.length);

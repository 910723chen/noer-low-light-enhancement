import fs from "node:fs/promises";
import path from "node:path";
import { performance } from "node:perf_hooks";
import { fileURLToPath } from "node:url";
import { PNG } from "pngjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const RESULTS = path.join(ROOT, "results");
const IMAGE_DIR = path.join(RESULTS, "images");
const FIGURE_DIR = path.join(RESULTS, "figures");
const DATA_DIR = path.join(RESULTS, "data");
const INNOVATION_DIR = path.join(RESULTS, "innovation");

const W = 256;
const H = 256;
const REPEATS = 8;

await fs.mkdir(IMAGE_DIR, { recursive: true });
await fs.mkdir(FIGURE_DIR, { recursive: true });
await fs.mkdir(DATA_DIR, { recursive: true });
await fs.mkdir(INNOVATION_DIR, { recursive: true });

function makeRng(seed = 123456789) {
  let state = seed >>> 0;
  return () => {
    state = (1664525 * state + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

const rng = makeRng(20260601);

function randn() {
  const u1 = Math.max(rng(), 1e-12);
  const u2 = rng();
  return Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
}

function image(width = W, height = H, fill = 0) {
  const data = new Float32Array(width * height * 3);
  if (fill !== 0) data.fill(fill);
  return { width, height, data };
}

function clone(img) {
  return { width: img.width, height: img.height, data: new Float32Array(img.data) };
}

function clamp01(v) {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

function idx(img, x, y) {
  return (y * img.width + x) * 3;
}

function setPixel(img, x, y, r, g, b) {
  if (x < 0 || y < 0 || x >= img.width || y >= img.height) return;
  const i = idx(img, x, y);
  img.data[i] = clamp01(r);
  img.data[i + 1] = clamp01(g);
  img.data[i + 2] = clamp01(b);
}

function getPixel(img, x, y, c) {
  x = Math.max(0, Math.min(img.width - 1, x));
  y = Math.max(0, Math.min(img.height - 1, y));
  return img.data[(y * img.width + x) * 3 + c];
}

function lumAtData(data, i) {
  return 0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2];
}

function drawRect(img, x0, y0, x1, y1, color) {
  for (let y = Math.max(0, y0); y < Math.min(img.height, y1); y++) {
    for (let x = Math.max(0, x0); x < Math.min(img.width, x1); x++) {
      setPixel(img, x, y, color[0], color[1], color[2]);
    }
  }
}

function drawCircle(img, cx, cy, radius, color) {
  const r2 = radius * radius;
  for (let y = Math.max(0, cy - radius); y <= Math.min(img.height - 1, cy + radius); y++) {
    for (let x = Math.max(0, cx - radius); x <= Math.min(img.width - 1, cx + radius); x++) {
      const dx = x - cx;
      const dy = y - cy;
      if (dx * dx + dy * dy <= r2) setPixel(img, x, y, color[0], color[1], color[2]);
    }
  }
}

function drawLine(img, x0, y0, x1, y1, color, thickness = 1) {
  const steps = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0));
  for (let s = 0; s <= steps; s++) {
    const t = steps === 0 ? 0 : s / steps;
    const x = Math.round(x0 + (x1 - x0) * t);
    const y = Math.round(y0 + (y1 - y0) * t);
    drawCircle(img, x, y, thickness, color);
  }
}

function sceneObjects() {
  const img = image();
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const gx = x / (W - 1);
      const gy = y / (H - 1);
      setPixel(img, x, y, 0.18 + 0.48 * gx, 0.24 + 0.38 * gy, 0.34 + 0.40 * (1 - gx));
    }
  }
  drawRect(img, 34, 48, 132, 142, [0.86, 0.28, 0.20]);
  drawRect(img, 145, 38, 222, 104, [0.16, 0.58, 0.88]);
  drawCircle(img, 84, 186, 43, [0.94, 0.78, 0.18]);
  drawCircle(img, 184, 174, 36, [0.20, 0.80, 0.48]);
  drawLine(img, 24, 225, 235, 28, [0.95, 0.95, 0.98], 1);
  drawLine(img, 18, 22, 240, 231, [0.08, 0.10, 0.12], 1);
  return img;
}

function sceneDocument() {
  const img = image();
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const shade = 0.92 - 0.08 * (y / H) + 0.03 * Math.sin(x / 21);
      setPixel(img, x, y, shade, shade * 0.98, shade * 0.90);
    }
  }
  drawRect(img, 26, 25, 230, 50, [0.12, 0.16, 0.22]);
  drawRect(img, 30, 70, 205, 78, [0.20, 0.20, 0.22]);
  drawRect(img, 30, 92, 226, 100, [0.20, 0.20, 0.22]);
  drawRect(img, 30, 114, 188, 122, [0.20, 0.20, 0.22]);
  drawRect(img, 30, 146, 218, 154, [0.20, 0.20, 0.22]);
  drawRect(img, 30, 168, 165, 176, [0.20, 0.20, 0.22]);
  drawCircle(img, 204, 204, 24, [0.18, 0.50, 0.92]);
  drawRect(img, 48, 198, 146, 223, [0.92, 0.36, 0.16]);
  return img;
}

function sceneTexture() {
  const img = image();
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const sx = Math.sin(x / 8);
      const sy = Math.cos(y / 11);
      const checker = ((Math.floor(x / 18) + Math.floor(y / 18)) % 2) * 0.12;
      setPixel(
        img,
        x,
        y,
        0.45 + 0.22 * sx + checker,
        0.48 + 0.18 * sy,
        0.48 + 0.18 * Math.sin((x + y) / 15) - checker,
      );
    }
  }
  drawRect(img, 55, 50, 198, 82, [0.96, 0.92, 0.22]);
  drawRect(img, 63, 142, 210, 177, [0.10, 0.68, 0.72]);
  drawLine(img, 25, 205, 228, 205, [0.98, 0.98, 0.98], 2);
  drawLine(img, 128, 20, 128, 235, [0.02, 0.02, 0.03], 1);
  return img;
}

function sceneStreetLike() {
  const img = image();
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const gy = y / (H - 1);
      setPixel(img, x, y, 0.14 + 0.18 * gy, 0.18 + 0.17 * gy, 0.25 + 0.18 * gy);
    }
  }
  drawRect(img, 18, 78, 78, 218, [0.40, 0.42, 0.46]);
  drawRect(img, 90, 45, 150, 218, [0.32, 0.34, 0.40]);
  drawRect(img, 165, 96, 236, 218, [0.38, 0.35, 0.32]);
  for (const x of [30, 52, 102, 128, 180, 208]) {
    for (const y of [96, 126, 156]) drawRect(img, x, y, x + 12, y + 15, [0.98, 0.76, 0.25]);
  }
  drawRect(img, 0, 218, 256, 256, [0.16, 0.16, 0.17]);
  drawLine(img, 20, 244, 238, 222, [0.92, 0.92, 0.82], 1);
  drawCircle(img, 214, 54, 18, [0.95, 0.86, 0.42]);
  return img;
}

function createLowLight(gt, noiseSigma = 0.012) {
  const out = image(gt.width, gt.height);
  for (let i = 0; i < gt.data.length; i += 3) {
    const r = Math.pow(gt.data[i], 1.18) * 0.28 + 0.018;
    const g = Math.pow(gt.data[i + 1], 1.22) * 0.24 + 0.012;
    const b = Math.pow(gt.data[i + 2], 1.10) * 0.34 + 0.025;
    out.data[i] = clamp01(r + randn() * noiseSigma);
    out.data[i + 1] = clamp01(g + randn() * noiseSigma);
    out.data[i + 2] = clamp01(b + randn() * noiseSigma);
  }
  return out;
}

function addGaussianNoise(img, sigma = 0.055) {
  const out = clone(img);
  for (let i = 0; i < out.data.length; i++) {
    out.data[i] = clamp01(out.data[i] + randn() * sigma);
  }
  return out;
}

function gammaEnhance(img, gamma = 0.42, gain = 1.03) {
  const out = image(img.width, img.height);
  for (let i = 0; i < img.data.length; i++) {
    out.data[i] = clamp01(Math.pow(img.data[i], gamma) * gain);
  }
  return out;
}

function luminanceArray(img) {
  const y = new Float32Array(img.width * img.height);
  for (let i = 0, p = 0; i < img.data.length; i += 3, p++) y[p] = lumAtData(img.data, i);
  return y;
}

function claheEnhance(img, tile = 32, clipFactor = 2.2) {
  const out = image(img.width, img.height);
  const y = luminanceArray(img);
  const tilesX = Math.ceil(img.width / tile);
  const tilesY = Math.ceil(img.height / tile);
  const maps = [];

  for (let ty = 0; ty < tilesY; ty++) {
    for (let tx = 0; tx < tilesX; tx++) {
      const x0 = tx * tile;
      const y0 = ty * tile;
      const x1 = Math.min(img.width, x0 + tile);
      const y1 = Math.min(img.height, y0 + tile);
      const hist = new Float64Array(256);
      let n = 0;
      for (let yy = y0; yy < y1; yy++) {
        for (let xx = x0; xx < x1; xx++) {
          hist[Math.max(0, Math.min(255, Math.round(y[yy * img.width + xx] * 255)))]++;
          n++;
        }
      }
      const clipLimit = Math.max(1, (clipFactor * n) / 256);
      let excess = 0;
      for (let k = 0; k < 256; k++) {
        if (hist[k] > clipLimit) {
          excess += hist[k] - clipLimit;
          hist[k] = clipLimit;
        }
      }
      const add = excess / 256;
      for (let k = 0; k < 256; k++) hist[k] += add;
      const map = new Float32Array(256);
      let cdf = 0;
      for (let k = 0; k < 256; k++) {
        cdf += hist[k];
        map[k] = cdf / n;
      }
      maps[ty * tilesX + tx] = map;
    }
  }

  for (let yy = 0; yy < img.height; yy++) {
    for (let xx = 0; xx < img.width; xx++) {
      const tx = Math.min(tilesX - 1, Math.floor(xx / tile));
      const ty = Math.min(tilesY - 1, Math.floor(yy / tile));
      const p = yy * img.width + xx;
      const oldY = Math.max(y[p], 1e-4);
      const bin = Math.max(0, Math.min(255, Math.round(oldY * 255)));
      const newY = maps[ty * tilesX + tx][bin];
      const scale = Math.min(5.0, newY / oldY);
      const i = p * 3;
      out.data[i] = clamp01(img.data[i] * scale);
      out.data[i + 1] = clamp01(img.data[i + 1] * scale);
      out.data[i + 2] = clamp01(img.data[i + 2] * scale);
    }
  }
  return out;
}

function medianDenoise(img, radius = 1) {
  const out = image(img.width, img.height);
  const values = [];
  for (let y = 0; y < img.height; y++) {
    for (let x = 0; x < img.width; x++) {
      for (let c = 0; c < 3; c++) {
        values.length = 0;
        for (let dy = -radius; dy <= radius; dy++) {
          for (let dx = -radius; dx <= radius; dx++) values.push(getPixel(img, x + dx, y + dy, c));
        }
        values.sort((a, b) => a - b);
        out.data[(y * img.width + x) * 3 + c] = values[Math.floor(values.length / 2)];
      }
    }
  }
  return out;
}

function denoiseThenGamma(img) {
  return gammaEnhance(medianDenoise(img, 1), 0.42, 1.03);
}

function gammaThenDenoise(img) {
  return medianDenoise(gammaEnhance(img, 0.42, 1.03), 1);
}

function denoiseThenClahe(img) {
  return claheEnhance(medianDenoise(img, 1));
}

function claheThenDenoise(img) {
  return medianDenoise(claheEnhance(img), 1);
}

function mse(a, b) {
  let e = 0;
  for (let i = 0; i < a.data.length; i++) {
    const d = a.data[i] - b.data[i];
    e += d * d;
  }
  return e / a.data.length;
}

function psnr(a, b) {
  const m = mse(a, b);
  return m <= 1e-12 ? 99 : 10 * Math.log10(1 / m);
}

function ssimGlobal(a, b) {
  const ya = luminanceArray(a);
  const yb = luminanceArray(b);
  const n = ya.length;
  let ma = 0;
  let mb = 0;
  for (let i = 0; i < n; i++) {
    ma += ya[i];
    mb += yb[i];
  }
  ma /= n;
  mb /= n;
  let va = 0;
  let vb = 0;
  let cov = 0;
  for (let i = 0; i < n; i++) {
    const da = ya[i] - ma;
    const db = yb[i] - mb;
    va += da * da;
    vb += db * db;
    cov += da * db;
  }
  va /= n - 1;
  vb /= n - 1;
  cov /= n - 1;
  const c1 = 0.01 ** 2;
  const c2 = 0.03 ** 2;
  return ((2 * ma * mb + c1) * (2 * cov + c2)) / ((ma * ma + mb * mb + c1) * (va + vb + c2));
}

function meanLuminance(img) {
  let sum = 0;
  for (let i = 0; i < img.data.length; i += 3) sum += lumAtData(img.data, i);
  return sum / (img.data.length / 3);
}

function meanAbsError(a, b) {
  let e = 0;
  for (let i = 0; i < a.data.length; i++) e += Math.abs(a.data[i] - b.data[i]);
  return e / a.data.length;
}

function edgeMagnitude(img) {
  const y = luminanceArray(img);
  let sum = 0;
  let count = 0;
  for (let yy = 1; yy < img.height - 1; yy++) {
    for (let xx = 1; xx < img.width - 1; xx++) {
      const p = yy * img.width + xx;
      const gx = y[p + 1] - y[p - 1];
      const gy = y[p + img.width] - y[p - img.width];
      sum += Math.sqrt(gx * gx + gy * gy);
      count++;
    }
  }
  return sum / count;
}

function residualImage(a, b) {
  const out = image(a.width, a.height);
  for (let i = 0; i < a.data.length; i++) out.data[i] = Math.abs(a.data[i] - b.data[i]);
  return out;
}

function linearSlope(xs, ys) {
  const n = xs.length;
  const mx = xs.reduce((sum, x) => sum + x, 0) / n;
  const my = ys.reduce((sum, y) => sum + y, 0) / n;
  let num = 0;
  let den = 0;
  for (let i = 0; i < n; i++) {
    num += (xs[i] - mx) * (ys[i] - my);
    den += (xs[i] - mx) ** 2;
  }
  return den === 0 ? 0 : num / den;
}

async function savePng(img, file) {
  const png = new PNG({ width: img.width, height: img.height });
  for (let y = 0; y < img.height; y++) {
    for (let x = 0; x < img.width; x++) {
      const pi = (y * img.width + x) * 3;
      const oi = (y * img.width + x) * 4;
      png.data[oi] = Math.round(clamp01(img.data[pi]) * 255);
      png.data[oi + 1] = Math.round(clamp01(img.data[pi + 1]) * 255);
      png.data[oi + 2] = Math.round(clamp01(img.data[pi + 2]) * 255);
      png.data[oi + 3] = 255;
    }
  }
  await fs.writeFile(file, PNG.sync.write(png));
}

function combineHorizontal(images, gap = 6, bg = [0.94, 0.96, 0.98]) {
  const width = images.reduce((sum, im) => sum + im.width, 0) + gap * (images.length - 1);
  const height = Math.max(...images.map((im) => im.height));
  const out = image(width, height);
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) setPixel(out, x, y, bg[0], bg[1], bg[2]);
  }
  let offsetX = 0;
  for (const im of images) {
    for (let y = 0; y < im.height; y++) {
      for (let x = 0; x < im.width; x++) {
        const si = (y * im.width + x) * 3;
        setPixel(out, offsetX + x, y, im.data[si], im.data[si + 1], im.data[si + 2]);
      }
    }
    offsetX += im.width + gap;
  }
  return out;
}

function csvEscape(value) {
  const s = String(value);
  return /[",\n]/.test(s) ? `"${s.replaceAll('"', '""')}"` : s;
}

function toCsv(rows, headers) {
  return [
    headers.map(csvEscape).join(","),
    ...rows.map((row) => headers.map((h) => csvEscape(row[h])).join(",")),
  ].join("\n");
}

function fmt(n, digits = 3) {
  return Number.isFinite(n) ? n.toFixed(digits) : "";
}

const scenes = [
  ["objects", sceneObjects()],
  ["document", sceneDocument()],
  ["texture", sceneTexture()],
  ["street_like", sceneStreetLike()],
];

const methods = [
  ["Low-light input", (x) => clone(x), "direct"],
  ["Gamma correction", (x) => gammaEnhance(x), "enhance"],
  ["CLAHE-like", (x) => claheEnhance(x), "enhance"],
  ["Median denoise", (x) => medianDenoise(x), "denoise"],
  ["Denoise -> Gamma", (x) => denoiseThenGamma(x), "pipeline"],
  ["Gamma -> Denoise", (x) => gammaThenDenoise(x), "pipeline"],
  ["Denoise -> CLAHE", (x) => denoiseThenClahe(x), "pipeline"],
  ["CLAHE -> Denoise", (x) => claheThenDenoise(x), "pipeline"],
];

const rows = [];
const sceneSummaries = [];

for (const [sceneName, gt] of scenes) {
  const low = createLowLight(gt);
  const noisy = addGaussianNoise(low, 0.055);
  await savePng(gt, path.join(IMAGE_DIR, `${sceneName}_00_ground_truth.png`));
  await savePng(low, path.join(IMAGE_DIR, `${sceneName}_01_low_light.png`));
  await savePng(noisy, path.join(IMAGE_DIR, `${sceneName}_02_noisy_low_light.png`));

  const panelImages = [gt, low, noisy];
  const panelLabels = ["Ground truth", "Low-light", "Noisy low-light"];

  for (const [methodName, fn, group] of methods) {
    const input = group === "direct" ? low : noisy;
    let output;
    const start = performance.now();
    for (let r = 0; r < REPEATS; r++) output = fn(input);
    const runtimeMs = (performance.now() - start) / REPEATS;
    const methodSlug = methodName
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "_")
      .replace(/^_|_$/g, "");
    await savePng(output, path.join(IMAGE_DIR, `${sceneName}_${methodSlug}.png`));
    panelImages.push(output);
    panelLabels.push(methodName);
    rows.push({
      scene: sceneName,
      method: methodName,
      input_type: group === "direct" ? "low-light" : "noisy low-light",
      psnr: psnr(output, gt),
      ssim_global: ssimGlobal(output, gt),
      mae: meanAbsError(output, gt),
      mean_luminance: meanLuminance(output),
      edge_magnitude: edgeMagnitude(output),
      runtime_ms: runtimeMs,
    });
  }

  const panel = combineHorizontal(panelImages);
  const panelPng = path.join(FIGURE_DIR, `${sceneName}_comparison_strip.png`);
  await savePng(panel, panelPng);
  const svgWidth = panel.width;
  const svgHeight = panel.height + 46;
  const itemW = W;
  const gap = 6;
  const textItems = panelLabels
    .map((label, i) => {
      const x = i * (itemW + gap) + itemW / 2;
      return `<text x="${x}" y="24" font-family="Arial, sans-serif" font-size="15" font-weight="700" text-anchor="middle" fill="#152033">${label}</text>`;
    })
    .join("\n  ");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${svgWidth}" height="${svgHeight}" viewBox="0 0 ${svgWidth} ${svgHeight}">
  <rect width="100%" height="100%" fill="#F1F5F9"/>
  ${textItems}
  <image href="${path.relative(FIGURE_DIR, panelPng).replaceAll("\\", "/")}" x="0" y="40" width="${panel.width}" height="${panel.height}"/>
</svg>
`;
  await fs.writeFile(path.join(FIGURE_DIR, `${sceneName}_comparison.svg`), svg, "utf8");
}

const headers = [
  "scene",
  "method",
  "input_type",
  "psnr",
  "ssim_global",
  "mae",
  "mean_luminance",
  "edge_magnitude",
  "runtime_ms",
];
await fs.writeFile(path.join(DATA_DIR, "basic_results.csv"), toCsv(rows, headers), "utf8");

const methodSummary = [];
for (const [methodName] of methods) {
  const items = rows.filter((r) => r.method === methodName);
  const avg = (key) => items.reduce((sum, r) => sum + r[key], 0) / items.length;
  methodSummary.push({
    method: methodName,
    input_type: items[0].input_type,
    avg_psnr: avg("psnr"),
    avg_ssim_global: avg("ssim_global"),
    avg_mae: avg("mae"),
    avg_mean_luminance: avg("mean_luminance"),
    avg_edge_magnitude: avg("edge_magnitude"),
    avg_runtime_ms: avg("runtime_ms"),
  });
}

await fs.writeFile(
  path.join(DATA_DIR, "method_summary.csv"),
  toCsv(methodSummary, [
    "method",
    "input_type",
    "avg_psnr",
    "avg_ssim_global",
    "avg_mae",
    "avg_mean_luminance",
    "avg_edge_magnitude",
    "avg_runtime_ms",
  ]),
  "utf8",
);

await fs.writeFile(
  path.join(DATA_DIR, "basic_results.json"),
  JSON.stringify({ rows, methodSummary }, null, 2),
  "utf8",
);

const tableRows = methodSummary
  .map(
    (r) =>
      `| ${r.method} | ${r.input_type} | ${fmt(r.avg_psnr, 2)} | ${fmt(r.avg_ssim_global, 3)} | ${fmt(r.avg_mae, 4)} | ${fmt(r.avg_mean_luminance, 3)} | ${fmt(r.avg_runtime_ms, 2)} |`,
  )
  .join("\n");

const bestQuality = [...methodSummary].sort((a, b) => b.avg_psnr - a.avg_psnr)[0];
const fastest = [...methodSummary].sort((a, b) => a.avg_runtime_ms - b.avg_runtime_ms)[0];
const bestPipeline = [...methodSummary]
  .filter((r) => r.method.includes("->") || r.method === "Gamma correction" || r.method === "CLAHE-like")
  .sort((a, b) => b.avg_psnr - a.avg_psnr)[0];

const summaryMd = `# Basic Experimental Results

## Scope

This is a **controlled synthetic benchmark**, not a full LOL/HVI-CIDNet experiment yet.

Because the local runtime blocks Python/OpenCV and native canvas binaries, this experiment uses a pure JavaScript implementation. Four clean reference images were generated, then converted into synthetic low-light and noisy low-light inputs. The experiment evaluates traditional baseline pipelines that can run locally:

- Low-light input
- Gamma correction
- CLAHE-like local histogram enhancement
- Median denoise
- Denoise -> Gamma
- Gamma -> Denoise

## Dataset Construction

| Item | Description |
|---|---|
| Reference images | 4 synthetic clean images: objects, document, texture, street-like |
| Low-light input | darkened reference image with mild sensor-like noise and color cast |
| Noisy input | low-light input plus Gaussian noise, sigma = 0.055 |
| Image size | 256 x 256 |

## Average Results

| Method | Input | PSNR ??| Global SSIM ??| MAE ??| Mean luminance | Runtime ms ??|
|---|---|---:|---:|---:|---:|---:|
${tableRows}

## Key Observations

- Best PSNR in this baseline experiment: **${bestQuality.method}** with average PSNR **${fmt(bestQuality.avg_psnr, 2)} dB**.
- Fastest method: **${fastest.method}** with average runtime **${fmt(fastest.avg_runtime_ms, 2)} ms/image**.
- Best enhancement/noise pipeline by PSNR among the tested non-deep methods: **${bestPipeline.method}**.
- Gamma correction improves brightness but does not remove noise.
- CLAHE-like enhancement increases local contrast, but it can over-amplify noise and local artifacts.
- Median denoising alone suppresses noise but does not solve low brightness.
- **Denoise -> Gamma** and **Gamma -> Denoise** are numerically identical here because a median filter and a monotonic gamma curve commute in this simplified setting.
- The denoise/enhance order is more visible for local histogram enhancement; compare **Denoise -> CLAHE** and **CLAHE -> Denoise**.

## Visual Comparison Figures

- [Objects comparison](figures/objects_comparison.svg)
- [Document comparison](figures/document_comparison.svg)
- [Texture comparison](figures/texture_comparison.svg)
- [Street-like comparison](figures/street_like_comparison.svg)

## Files

- Raw per-scene results: [data/basic_results.csv](data/basic_results.csv)
- Average method summary: [data/method_summary.csv](data/method_summary.csv)
- JSON results: [data/basic_results.json](data/basic_results.json)
- Generated images: [images/](images/)

## Limitation

These results are useful as **basic preliminary evidence** and presentation material. They should not be presented as final SOTA results. A stronger final experiment should add LOL dataset images and at least one deep-learning model such as HVI-CIDNet.
`;

await fs.writeFile(path.join(RESULTS, "Basic_Experiment_Results_ZH.md"), summaryMd, "utf8");

const noerMethods = [
  ["Noisy low-light input", (x) => clone(x), "input"],
  ["Gamma correction", (x) => gammaEnhance(x), "enhance"],
  ["CLAHE-like", (x) => claheEnhance(x), "enhance"],
  ["Denoise -> Gamma", (x) => denoiseThenGamma(x), "order"],
  ["Gamma -> Denoise", (x) => gammaThenDenoise(x), "order"],
  ["Denoise -> CLAHE", (x) => denoiseThenClahe(x), "order"],
  ["CLAHE -> Denoise", (x) => claheThenDenoise(x), "order"],
];
const noiseLevels = [0.0, 0.025, 0.055, 0.085, 0.115];
const noerRows = [];

for (const [sceneName, gt] of scenes) {
  const low = createLowLight(gt);
  for (const noiseSigma of noiseLevels) {
    const noisy = addGaussianNoise(low, noiseSigma);
    const inputResidualEdge = Math.max(edgeMagnitude(residualImage(noisy, gt)), 1e-6);
    for (const [methodName, fn, group] of noerMethods) {
      const t0 = performance.now();
      const output = fn(noisy);
      const runtimeMs = performance.now() - t0;
      const residual = residualImage(output, gt);
      const psnrValue = psnr(output, gt);
      const ssimValue = ssimGlobal(output, gt);
      const maeValue = meanAbsError(output, gt);
      const outputResidualEdge = edgeMagnitude(residual);
      const nai = outputResidualEdge / inputResidualEdge;
      const bre = Math.abs(meanLuminance(output) - meanLuminance(gt));
      noerRows.push({
        scene: sceneName,
        noise_sigma: noiseSigma,
        method: methodName,
        method_group: group,
        psnr: psnrValue,
        ssim_global: ssimValue,
        mae: maeValue,
        noise_amplification_index: nai,
        brightness_recovery_error: bre,
        runtime_ms: runtimeMs,
      });
    }
  }
}

await fs.writeFile(
  path.join(DATA_DIR, "noer_noise_order_results.csv"),
  toCsv(noerRows, [
    "scene",
    "noise_sigma",
    "method",
    "method_group",
    "psnr",
    "ssim_global",
    "mae",
    "noise_amplification_index",
    "brightness_recovery_error",
    "runtime_ms",
  ]),
  "utf8",
);

const noerSummary = [];
for (const [methodName] of noerMethods) {
  for (const noiseSigma of noiseLevels) {
    const items = noerRows.filter((r) => r.method === methodName && r.noise_sigma === noiseSigma);
    const avg = (key) => items.reduce((sum, r) => sum + r[key], 0) / items.length;
    noerSummary.push({
      method: methodName,
      noise_sigma: noiseSigma,
      avg_psnr: avg("psnr"),
      avg_ssim_global: avg("ssim_global"),
      avg_mae: avg("mae"),
      avg_noise_amplification_index: avg("noise_amplification_index"),
      avg_brightness_recovery_error: avg("brightness_recovery_error"),
      avg_runtime_ms: avg("runtime_ms"),
    });
  }
}

await fs.writeFile(
  path.join(DATA_DIR, "noer_method_noise_summary.csv"),
  toCsv(noerSummary, [
    "method",
    "noise_sigma",
    "avg_psnr",
    "avg_ssim_global",
    "avg_mae",
    "avg_noise_amplification_index",
    "avg_brightness_recovery_error",
    "avg_runtime_ms",
  ]),
  "utf8",
);

const robustnessRows = [];
for (const [methodName] of noerMethods) {
  const methodItems = noerSummary.filter((r) => r.method === methodName);
  const xs = methodItems.map((r) => r.noise_sigma);
  const psnrs = methodItems.map((r) => r.avg_psnr);
  const ssims = methodItems.map((r) => r.avg_ssim_global);
  const nais = methodItems.map((r) => r.avg_noise_amplification_index);
  const avg = (arr) => arr.reduce((sum, v) => sum + v, 0) / arr.length;
  robustnessRows.push({
    method: methodName,
    mean_psnr_across_noise: avg(psnrs),
    psnr_noise_slope: linearSlope(xs, psnrs),
    mean_ssim_across_noise: avg(ssims),
    ssim_noise_slope: linearSlope(xs, ssims),
    mean_noise_amplification_index: avg(nais),
  });
}

await fs.writeFile(
  path.join(DATA_DIR, "noer_robustness_summary.csv"),
  toCsv(robustnessRows, [
    "method",
    "mean_psnr_across_noise",
    "psnr_noise_slope",
    "mean_ssim_across_noise",
    "ssim_noise_slope",
    "mean_noise_amplification_index",
  ]),
  "utf8",
);

const osiRows = [];
for (const noiseSigma of noiseLevels) {
  const avgFor = (method, key) => {
    const items = noerRows.filter((r) => r.method === method && r.noise_sigma === noiseSigma);
    return items.reduce((sum, r) => sum + r[key], 0) / items.length;
  };
  const gammaA = avgFor("Denoise -> Gamma", "psnr");
  const gammaB = avgFor("Gamma -> Denoise", "psnr");
  const gammaSsimA = avgFor("Denoise -> Gamma", "ssim_global");
  const gammaSsimB = avgFor("Gamma -> Denoise", "ssim_global");
  const claheA = avgFor("Denoise -> CLAHE", "psnr");
  const claheB = avgFor("CLAHE -> Denoise", "psnr");
  const claheSsimA = avgFor("Denoise -> CLAHE", "ssim_global");
  const claheSsimB = avgFor("CLAHE -> Denoise", "ssim_global");
  osiRows.push({
    operation_pair: "Gamma/Denoise",
    noise_sigma: noiseSigma,
    order_sensitivity_psnr: Math.abs(gammaA - gammaB),
    order_sensitivity_ssim: Math.abs(gammaSsimA - gammaSsimB),
    better_order_by_psnr: gammaA >= gammaB ? "Denoise -> Gamma" : "Gamma -> Denoise",
  });
  osiRows.push({
    operation_pair: "CLAHE/Denoise",
    noise_sigma: noiseSigma,
    order_sensitivity_psnr: Math.abs(claheA - claheB),
    order_sensitivity_ssim: Math.abs(claheSsimA - claheSsimB),
    better_order_by_psnr: claheA >= claheB ? "Denoise -> CLAHE" : "CLAHE -> Denoise",
  });
}

await fs.writeFile(
  path.join(DATA_DIR, "noer_order_sensitivity.csv"),
  toCsv(osiRows, [
    "operation_pair",
    "noise_sigma",
    "order_sensitivity_psnr",
    "order_sensitivity_ssim",
    "better_order_by_psnr",
  ]),
  "utf8",
);

function makeLineChart(summaryRows, methodsToPlot, outFile, metricKey, title, yLabel) {
  const width = 900;
  const height = 520;
  const margin = { left: 72, right: 28, top: 58, bottom: 62 };
  const plotW = width - margin.left - margin.right;
  const plotH = height - margin.top - margin.bottom;
  const values = summaryRows
    .filter((r) => methodsToPlot.includes(r.method))
    .map((r) => r[metricKey]);
  const yMin = Math.floor(Math.min(...values) * 10) / 10;
  const yMax = Math.ceil(Math.max(...values) * 10) / 10;
  const xMin = Math.min(...noiseLevels);
  const xMax = Math.max(...noiseLevels);
  const color = {
    "Noisy low-light input": "#64748B",
    "Gamma correction": "#2563EB",
    "CLAHE-like": "#F59E0B",
    "Denoise -> Gamma": "#0F766E",
    "CLAHE -> Denoise": "#DC2626",
  };
  const sx = (x) => margin.left + ((x - xMin) / (xMax - xMin)) * plotW;
  const sy = (y) => margin.top + (1 - (y - yMin) / (yMax - yMin)) * plotH;
  const lines = methodsToPlot
    .map((method) => {
      const points = summaryRows
        .filter((r) => r.method === method)
        .map((r) => `${sx(r.noise_sigma).toFixed(1)},${sy(r[metricKey]).toFixed(1)}`)
        .join(" ");
      return `<polyline fill="none" stroke="${color[method] ?? "#111827"}" stroke-width="3" points="${points}" />`;
    })
    .join("\n  ");
  const dots = methodsToPlot
    .flatMap((method) =>
      summaryRows
        .filter((r) => r.method === method)
        .map(
          (r) =>
            `<circle cx="${sx(r.noise_sigma).toFixed(1)}" cy="${sy(r[metricKey]).toFixed(1)}" r="4" fill="${color[method] ?? "#111827"}" />`,
        ),
    )
    .join("\n  ");
  const legend = methodsToPlot
    .map((method, i) => {
      const x = margin.left + 8 + (i % 2) * 330;
      const y = height - 36 + Math.floor(i / 2) * 20;
      return `<rect x="${x}" y="${y - 11}" width="12" height="12" fill="${color[method] ?? "#111827"}"/><text x="${x + 18}" y="${y}" font-size="14" font-family="Arial" fill="#152033">${method}</text>`;
    })
    .join("\n  ");
  const xTicks = noiseLevels
    .map((x) => `<text x="${sx(x)}" y="${height - 50}" font-size="13" font-family="Arial" text-anchor="middle" fill="#475569">${x.toFixed(3)}</text>`)
    .join("\n  ");
  const yTicks = [yMin, (yMin + yMax) / 2, yMax]
    .map(
      (y) =>
        `<text x="${margin.left - 12}" y="${sy(y) + 5}" font-size="13" font-family="Arial" text-anchor="end" fill="#475569">${y.toFixed(1)}</text><line x1="${margin.left}" y1="${sy(y)}" x2="${width - margin.right}" y2="${sy(y)}" stroke="#E2E8F0" />`,
    )
    .join("\n  ");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
  <rect width="100%" height="100%" fill="#F8FAFC"/>
  <text x="${margin.left}" y="32" font-size="24" font-weight="700" font-family="Arial" fill="#152033">${title}</text>
  <text x="${margin.left + plotW / 2}" y="${height - 14}" font-size="15" font-family="Arial" text-anchor="middle" fill="#475569">Gaussian noise sigma</text>
  <text x="18" y="${margin.top + plotH / 2}" font-size="15" font-family="Arial" text-anchor="middle" fill="#475569" transform="rotate(-90 18 ${margin.top + plotH / 2})">${yLabel}</text>
  ${yTicks}
  <line x1="${margin.left}" y1="${margin.top}" x2="${margin.left}" y2="${margin.top + plotH}" stroke="#94A3B8"/>
  <line x1="${margin.left}" y1="${margin.top + plotH}" x2="${width - margin.right}" y2="${margin.top + plotH}" stroke="#94A3B8"/>
  ${xTicks}
  ${lines}
  ${dots}
  ${legend}
</svg>
`;
  return fs.writeFile(outFile, svg, "utf8");
}

await makeLineChart(
  noerSummary,
  ["Noisy low-light input", "Gamma correction", "CLAHE-like", "Denoise -> Gamma", "CLAHE -> Denoise"],
  path.join(INNOVATION_DIR, "noer_psnr_noise_curve.svg"),
  "avg_psnr",
  "NOER: PSNR under increasing noise",
  "Average PSNR",
);

await makeLineChart(
  noerSummary,
  ["Noisy low-light input", "Gamma correction", "CLAHE-like", "Denoise -> Gamma", "CLAHE -> Denoise"],
  path.join(INNOVATION_DIR, "noer_nai_noise_curve.svg"),
  "avg_noise_amplification_index",
  "NOER: Noise Amplification Index under increasing noise",
  "NAI, lower is better",
);

const noerTable = robustnessRows
  .map(
    (r) =>
      `| ${r.method} | ${fmt(r.mean_psnr_across_noise, 2)} | ${fmt(r.psnr_noise_slope, 2)} | ${fmt(r.mean_ssim_across_noise, 3)} | ${fmt(r.mean_noise_amplification_index, 3)} |`,
  )
  .join("\n");
const osiTable = osiRows
  .filter((r) => r.operation_pair === "CLAHE/Denoise")
  .map(
    (r) =>
      `| ${fmt(r.noise_sigma, 3)} | ${fmt(r.order_sensitivity_psnr, 2)} | ${fmt(r.order_sensitivity_ssim, 3)} | ${r.better_order_by_psnr} |`,
  )
  .join("\n");
const bestRobust = [...robustnessRows].sort((a, b) => b.mean_psnr_across_noise - a.mean_psnr_across_noise)[0];
const bestNai = [...robustnessRows].sort((a, b) => a.mean_noise_amplification_index - b.mean_noise_amplification_index)[0];

const noerMd = `# NOER Protocol Results

## Proposed Innovation

This project adds a small-paper-style experimental protocol named **NOER: Noise-Order Enhancement Robustness**.

Most basic low-light enhancement comparisons ask only whether a method improves image quality. NOER asks a more specific research question:

> Under increasing noise, how sensitive is a low-light enhancement method to the order of denoising and enhancement?

## What NOER Adds

NOER has three parts:

1. **Noise-level sweep**  
   Evaluate every method under several Gaussian noise levels instead of one fixed noisy input.

2. **Order sensitivity test**  
   Compare paired pipelines such as:
   - Denoise -> CLAHE
   - CLAHE -> Denoise

3. **Additional robustness metrics**  
   - **Noise Robustness Slope (NRS):** slope of PSNR as noise sigma increases. A less negative slope is more stable.
   - **Order Sensitivity Index (OSI):** absolute PSNR/SSIM difference between two operation orders.
   - **Noise Amplification Index (NAI):** high-frequency residual error after processing divided by high-frequency residual error of the noisy input. Lower is better; values above 1 indicate amplification.

## Noise Sweep Setup

| Setting | Value |
|---|---|
| Scenes | 4 synthetic reference images |
| Noise levels | 0.000, 0.025, 0.055, 0.085, 0.115 |
| Compared methods | Noisy input, Gamma, CLAHE-like, Denoise -> Gamma, Gamma -> Denoise, Denoise -> CLAHE, CLAHE -> Denoise |

## Robustness Summary

| Method | Mean PSNR ??| PSNR-noise slope ??| Mean SSIM ??| Mean NAI ??|
|---|---:|---:|---:|---:|
${noerTable}

## CLAHE Order Sensitivity

| Noise sigma | OSI-PSNR | OSI-SSIM | Better order |
|---:|---:|---:|---|
${osiTable}

## Key Findings

- Best mean PSNR across noise levels: **${bestRobust.method}**.
- Lowest mean Noise Amplification Index: **${bestNai.method}**.
- Gamma and median denoising are order-insensitive in this simplified setup because gamma is a monotonic point operation.
- CLAHE is order-sensitive because it is a local histogram operation. Applying denoising after CLAHE generally performed better than denoising before CLAHE in this synthetic benchmark.
- This supports the idea that evaluation should include operation-order sensitivity, not only final PSNR under one noise level.

## Figures

- [PSNR noise curve](noer_psnr_noise_curve.svg)
- [Noise amplification curve](noer_nai_noise_curve.svg)

## Files

- [NOER per-scene results](../data/noer_noise_order_results.csv)
- [NOER method/noise summary](../data/noer_method_noise_summary.csv)
- [NOER robustness summary](../data/noer_robustness_summary.csv)
- [NOER order sensitivity](../data/noer_order_sensitivity.csv)
`;

await fs.writeFile(path.join(INNOVATION_DIR, "NOER_Protocol_Results_ZH.md"), noerMd, "utf8");

console.log(
  JSON.stringify(
    {
      resultFolder: RESULTS,
      sceneCount: scenes.length,
      methodCount: methods.length,
      rows: rows.length,
      bestQuality: { method: bestQuality.method, psnr: bestQuality.avg_psnr },
      fastest: { method: fastest.method, runtime_ms: fastest.avg_runtime_ms },
      noerRows: noerRows.length,
      bestRobustNOER: {
        method: bestRobust.method,
        mean_psnr: bestRobust.mean_psnr_across_noise,
      },
    },
    null,
    2,
  ),
);

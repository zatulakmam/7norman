#!/usr/bin/env node
// scan.mjs — pemindai statis sinyal UX untuk skill 7norman.
//
// Pemakaian:
//   node scan.mjs <berkas-atau-folder> [--json]
//
// Yang dicek hanya sinyal mekanis di HTML/CSS (label, alt, nama aksesibel,
// zoom, outline, dsb.). Ini BUKAN audit lengkap: sebagian besar prinsip
// Norman baru terlihat saat UI dibaca dan dipakai. Selalu konfirmasi temuan
// secara manual sebelum memasukkannya ke laporan.

import { readFile, readdir, stat } from "node:fs/promises";
import { extname, join, relative, resolve, sep } from "node:path";

const args = process.argv.slice(2);
const asJson = args.includes("--json");
const targetArg = args.find((a) => !a.startsWith("--"));

if (!targetArg) {
  console.error("Pemakaian: node scan.mjs <berkas-atau-folder> [--json]");
  process.exit(2);
}

const target = resolve(targetArg);
const targetInfo = await stat(target).catch(() => null);
if (!targetInfo) {
  console.error(`Tidak ditemukan: ${targetArg}`);
  process.exit(2);
}

const SKIP_DIRS = new Set([
  "node_modules",
  ".git",
  "dist",
  "build",
  "coverage",
  ".next",
  ".nuxt",
  ".svelte-kit",
]);

async function collect(path) {
  const info = await stat(path);
  if (info.isFile()) return /\.(html?|css)$/i.test(path) ? [path] : [];
  const out = [];
  for (const entry of await readdir(path, { withFileTypes: true })) {
    if (entry.name.startsWith(".")) continue;
    const full = join(path, entry.name);
    if (entry.isDirectory()) {
      if (SKIP_DIRS.has(entry.name)) continue;
      out.push(...(await collect(full)));
    } else if (/\.(html?|css)$/i.test(entry.name)) {
      out.push(full);
    }
  }
  return out;
}

const files = (await collect(target)).sort();
const rel = (file) => {
  const r = targetInfo.isDirectory() ? relative(target, file) : relative(process.cwd(), file);
  return (r || relative(process.cwd(), file)).split(sep).join("/");
};

const findings = [];
const seen = new Set();

function add(file, line, principle, severity, message, hint) {
  const key = `${file}:${line}:${principle}:${message}`;
  if (seen.has(key)) return;
  seen.add(key);
  findings.push({ file: rel(file), line, principle, severity, message, hint });
}

// ---------- util umum ----------

function makeLineResolver(text) {
  const starts = [0];
  for (let i = 0; i < text.length; i++) {
    if (text.charCodeAt(i) === 10) starts.push(i + 1);
  }
  return (index) => {
    let lo = 0;
    let hi = starts.length - 1;
    while (lo < hi) {
      const mid = (lo + hi + 1) >> 1;
      if (starts[mid] <= index) lo = mid;
      else hi = mid - 1;
    }
    return lo + 1;
  };
}

function blank(text) {
  return text.replace(/[^\n]/g, " ");
}

const NAMED = {
  amp: "&",
  lt: "<",
  gt: ">",
  quot: '"',
  apos: "'",
  nbsp: " ",
  copy: "©",
  reg: "®",
  times: "×",
  hellip: "…",
  mdash: "—",
  ndash: "–",
};

function decodeEntities(value) {
  return value.replace(/&(#x?[0-9a-f]+|[a-z][a-z0-9]+);/gi, (match, entity) => {
    if (entity[0] === "#") {
      const code =
        entity[1].toLowerCase() === "x"
          ? parseInt(entity.slice(2), 16)
          : parseInt(entity.slice(1), 10);
      return Number.isFinite(code) ? String.fromCodePoint(code) : match;
    }
    return NAMED[entity.toLowerCase()] ?? match;
  });
}

function textOf(raw) {
  return decodeEntities(raw.replace(/<[^>]*>/g, " ")).replace(/\s+/g, " ").trim();
}

function parseAttrs(raw) {
  const attrs = Object.create(null);
  const re = /([^\s"'>/=]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g;
  let m;
  while ((m = re.exec(raw))) {
    const name = m[1].toLowerCase();
    if (!(name in attrs)) attrs[name] = m[2] ?? m[3] ?? m[4] ?? "";
  }
  return attrs;
}

const TAG_RE = /<([a-zA-Z][\w:-]*)((?:[^>"']|"[^"]*"|'[^']*')*)>/g;

// Kumpulkan semua tag pada HTML yang sudah disamarkan.
function* tags(masked) {
  TAG_RE.lastIndex = 0;
  let m;
  while ((m = TAG_RE.exec(masked))) {
    yield {
      tag: m[1].toLowerCase(),
      attrs: parseAttrs(m[2]),
      index: m.index,
      end: m.index + m[0].length,
      raw: m[0],
    };
  }
}

function maskHtml(source) {
  // Samarkan komentar, <script>, dan <style> tanpa mengubah posisi karakter
  // supaya nomor baris tetap akurat.
  let masked = source.replace(/<!--[\s\S]*?-->/g, blank);
  masked = masked.replace(
    /<(script|style)\b[^>]*>[\s\S]*?<\/\1\s*>/gi,
    blank,
  );
  return masked;
}

const SEVERITY_ORDER = { Kritis: 0, Tinggi: 1, Sedang: 2, Rendah: 3 };
const ACC = "Lensa Awam/Lansia";

// ---------- pemeriksaan HTML ----------

async function scanHtml(file) {
  const source = await readFile(file, "utf8");
  const lineAt = makeLineResolver(source);
  const masked = maskHtml(source);
  const all = [...tags(masked)];

  const htmlTag = all.find((t) => t.tag === "html");
  if (htmlTag && !(htmlTag.attrs.lang || "").trim()) {
    add(file, lineAt(htmlTag.index), ACC, "Rendah",
      "<html> tidak punya atribut lang",
      'Tambahkan lang="id" (atau kode bahasa yang sesuai) agar pembaca layar mengucapkan teks dengan benar.');
  }

  const titleTag = all.find((t) => t.tag === "title");
  const titleClose = titleTag ? masked.indexOf("</title", titleTag.end) : -1;
  const titleText = titleTag && titleClose !== -1 ? textOf(masked.slice(titleTag.end, titleClose)) : "";
  if (!titleText) {
    add(file, titleTag ? lineAt(titleTag.index) : 1, "Visibility", "Sedang",
      "Halaman tidak punya <title> yang deskriptif",
      "Isi <title> dengan nama halaman dan tujuan singkatnya.");
  }

  const viewport = all.find(
    (t) => t.tag === "meta" && (t.attrs.name || "").toLowerCase() === "viewport",
  );
  if (!viewport) {
    add(file, 1, ACC, "Sedang",
      "Tidak ada meta viewport",
      'Tambahkan <meta name="viewport" content="width=device-width, initial-scale=1"> agar halaman bisa di-zoom di ponsel.');
  } else {
    const content = viewport.attrs.content || "";
    const noZoom = /user-scalable\s*=\s*(no|0)\b/i.test(content);
    const maxMatch = content.match(/maximum-scale\s*=\s*([\d.]+)/i);
    const maxScale = maxMatch ? Number(maxMatch[1]) : 2;
    if (noZoom || maxScale < 2) {
      add(file, lineAt(viewport.index), ACC, "Sedang",
        "Zoom dinonaktifkan atau dibatasi di meta viewport",
        "Hapus user-scalable=no dan maximum-scale di bawah 2. Pengguna harus bisa memperbesar teks sampai 200%.");
    }
  }

  // Label yang terhubung lewat for= dan label yang membungkus kontrol.
  const labelFor = new Set();
  const labelSpans = [];
  for (const t of all) {
    if (t.tag !== "label") continue;
    const forId = (t.attrs.for || t.attrs.htmlfor || "").trim();
    if (forId) labelFor.add(forId);
    const close = masked.indexOf("</label", t.end);
    labelSpans.push([t.index, close === -1 ? t.end : close]);
  }
  const insideLabel = (index) => labelSpans.some(([a, b]) => index > a && index < b);

  const NO_LABEL_TYPES = new Set(["hidden", "submit", "button", "reset", "image"]);

  for (const t of all) {
    const { tag, attrs, index, end } = t;
    const line = lineAt(index);

    if (tag === "img" && !("alt" in attrs)) {
      add(file, line, ACC, "Sedang",
        "Gambar <img> tanpa atribut alt",
        'Tambahkan alt yang menjelaskan isi gambar, atau alt="" bila gambar murni dekoratif.');
    }

    if (tag === "a") {
      const href = (attrs.href || "").trim();
      if (!("href" in attrs) || href === "" || href === "#" || /^javascript:/i.test(href)) {
        add(file, line, "Affordance", "Sedang",
          "Tautan tidak punya tujuan yang berarti (href kosong, #, atau javascript:)",
          "Gunakan <button> untuk aksi, atau isi href dengan tujuan yang sebenarnya.");
      }
    }

    if (tag === "button" || (tag === "a" && "href" in attrs)) {
      const explicit = [attrs["aria-label"], attrs["aria-labelledby"], attrs.title].some(
        (v) => v && v.trim(),
      );
      if (!explicit) {
        const close = masked.toLowerCase().indexOf(`</${tag}`, end);
        const inner = close === -1 ? "" : masked.slice(end, close);
        const text = textOf(inner);
        const imgAlt = [...inner.matchAll(/<img\b[^>]*>/gi)].some(
          (m) => /(?:^|\s)alt\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/i.test(m[0]) &&
            m.slice(1).some((v) => v && v.trim()),
        );
        if (!text && !imgAlt) {
          add(file, line, "Affordance", "Tinggi",
            `Tombol <${tag}> tanpa nama yang bisa dibaca (teks terlihat, aria-label, atau alt)`,
            "Tambahkan teks terlihat. Untuk tombol ikon, beri aria-label yang menyebut aksinya, misalnya \"Buka menu navigasi\".");
        }
      }
    }

    if (tag === "input" || tag === "select" || tag === "textarea") {
      const type = (attrs.type || "text").toLowerCase();
      if (tag === "input" && NO_LABEL_TYPES.has(type)) continue;
      const labelled =
        [attrs["aria-label"], attrs["aria-labelledby"], attrs.title].some((v) => v && v.trim()) ||
        insideLabel(index) ||
        (attrs.id && labelFor.has(attrs.id.trim()));
      if (!labelled) {
        const who = attrs.id ? `<${tag} id="${attrs.id}">` : `<${tag}>`;
        add(file, line, ACC, "Tinggi",
          `Kontrol ${who} tanpa label yang terhubung`,
          'Tambahkan <label for="id"> yang terlihat, atau bungkus dengan <label>, atau beri aria-label.');
      }
    }

    if ((tag === "div" || tag === "span" || tag === "li" || tag === "p" || tag === "section" || tag === "td") && "onclick" in attrs) {
      add(file, line, "Affordance", "Sedang",
        `<${tag}> non-interaktif memakai onclick`,
        "Ganti dengan <button> (atau <a href> untuk navigasi). Elemen non-interaktif tidak bisa dijangkau keyboard dan tidak punya peran yang benar.");
    }

    const role = (attrs.role || "").toLowerCase();
    if (role === "button" && !["button", "input", "a"].includes(tag) && !("tabindex" in attrs)) {
      add(file, line, ACC, "Sedang",
        `<${tag} role="button"> tanpa tabindex`,
        'Ganti dengan <button>, atau tambahkan tabindex="0" dan penanganan tombol Enter/Space.');
    }

    if ((attrs["aria-hidden"] || "").toLowerCase() === "true") {
      const focusable =
        (tag === "a" && "href" in attrs) ||
        tag === "button" ||
        (tag === "input" && type !== "hidden") ||
        tag === "select" ||
        tag === "textarea";
      const escaped = "disabled" in attrs || (attrs.tabindex || "") === "-1";
      if (focusable && !escaped) {
        add(file, line, ACC, "Sedang",
          `Elemen <${tag}> bisa difokus tetapi disembunyikan dari pembaca layar (aria-hidden="true")`,
          "Hapus aria-hidden dari elemen yang bisa difokus, atau keluarkan dari urutan fokus dan nonaktifkan.");
      }
    }

    if ("tabindex" in attrs) {
      const value = parseInt(attrs.tabindex, 10);
      if (Number.isFinite(value) && value > 0) {
        add(file, line, "Consistency", "Sedang",
          `tabindex="${attrs.tabindex}" mengubah urutan fokus alami`,
          "Gunakan tabindex=\"0\" atau biarkan urutan mengikuti DOM; urutan fokus yang melompat membingungkan pengguna keyboard.");
      }
    }
  }
}

// ---------- pemeriksaan CSS ----------

const cssCache = [];

async function scanCss(file, css) {
  const lineAt = makeLineResolver(css);
  const hasFocusRule = /:focus(?:-visible|-within)?\b/.test(css);
  cssCache.push(hasFocusRule);

  const outlineRe = /outline(?:-style)?\s*:\s*(?:none|0(?:px)?)\s*(?:!important)?\s*[;}]/gi;
  let m;
  let reported = 0;
  while ((m = outlineRe.exec(css)) && reported < 3) {
    if (hasFocusRule) break;
    reported += 1;
    add(file, lineAt(m.index), "Affordance", "Sedang",
      "outline fokus dihapus tanpa aturan :focus pengganti",
      "Tambahkan gaya :focus-visible yang jelas (outline atau box-shadow), jangan hanya menghapus outline.");
  }

  const fontRe = /font-size\s*:\s*(\d+(?:\.\d+)?)px/gi;
  reported = 0;
  while ((m = fontRe.exec(css)) && reported < 3) {
    if (Number(m[1]) >= 12) continue;
    reported += 1;
    add(file, lineAt(m.index), ACC, "Rendah",
      `Ukuran font ${m[1]}px di bawah 12px`,
      "Teks di bawah 12px sulit dibaca pengguna awam/lansia. Naikkan ke ≥12px untuk teks pendukung dan ≥16px untuk badan teks.");
  }
}

// ---------- jalankan ----------

let htmlCount = 0;
let cssCount = 0;

for (const file of files) {
  try {
    if (extname(file).toLowerCase() === ".css") {
      cssCount += 1;
      await scanCss(file, await readFile(file, "utf8"));
    } else {
      htmlCount += 1;
      await scanHtml(file);
    }
  } catch (error) {
    console.error(`Gagal membaca ${rel(file)}: ${error.message}`);
  }
}

// Kalau ada aturan :focus di berkas CSS mana pun, jangan laporkan outline
// yang dihapus sebagai temuan (kemungkinan besar gaya fokus diganti).
if (cssCache.some(Boolean)) {
  for (let i = findings.length - 1; i >= 0; i--) {
    if (findings[i].message === "outline fokus dihapus tanpa aturan :focus pengganti") {
      findings.splice(i, 1);
    }
  }
}

findings.sort(
  (a, b) =>
    SEVERITY_ORDER[a.severity] - SEVERITY_ORDER[b.severity] ||
    a.file.localeCompare(b.file) ||
    a.line - b.line,
);

const bySeverity = {};
const byPrinciple = {};
for (const f of findings) {
  bySeverity[f.severity] = (bySeverity[f.severity] || 0) + 1;
  byPrinciple[f.principle] = (byPrinciple[f.principle] || 0) + 1;
}

if (asJson) {
  console.log(
    JSON.stringify(
      {
        target: targetArg,
        scanned: { html: htmlCount, css: cssCount },
        summary: { total: findings.length, bySeverity, byPrinciple },
        findings,
      },
      null,
      2,
    ),
  );
} else {
  console.log(`7norman scan — ${htmlCount} berkas HTML, ${cssCount} berkas CSS`);
  if (findings.length === 0) {
    console.log("\nTidak ada sinyal mekanis yang ditandai. Tetap periksa manual: visibility, feedback, konsistensi, mapping, dan alur nyata tidak bisa dinilai oleh pemindai.");
  } else {
    for (const f of findings) {
      console.log(`\n${f.file}:${f.line}  [${f.severity}] (${f.principle})`);
      console.log(`  ${f.message}`);
      console.log(`  → ${f.hint}`);
    }
    const summary = Object.entries(bySeverity)
      .sort((a, b) => SEVERITY_ORDER[a[0]] - SEVERITY_ORDER[b[0]])
      .map(([sev, n]) => `${sev} ${n}`)
      .join(", ");
    console.log(`\nRingkasan: ${findings.length} sinyal (${summary})`);
    console.log("Per prinsip: " + Object.entries(byPrinciple).map(([p, n]) => `${p} ${n}`).join(", "));
    console.log("\nCatatan: ini hanya sinyal mekanis. Konfirmasi di UI sebelum masuk laporan, dan tetap periksa prinsip yang tidak bisa dibaca dari kode.");
  }
}

// exportPdf.ts
//
// Openroot Systems expense receipt generator.
// Vector PDF (selectable text, crisp at any zoom) built with jsPDF + jspdf-autotable.
// Replaces the previous html2pdf/html2canvas pipeline, which rasterised a single tall
// DOM element and sliced it into pages (the cause of clipped rows and cut-off content).

import type { jsPDF } from "jspdf";
import type { CellHookData } from "jspdf-autotable";
import {
  PARENT_BUSINESS_NAME,
  PRODUCT_BRAND_NAME,
} from "../config/brandConfig";
import { BRAND_ASSETS } from "../config/brandAssets";

/* ------------------------------------------------------------------ */
/* 1. Public data contracts (unchanged)                                */
/* ------------------------------------------------------------------ */

export interface Expense {
  title: string;
  location: string;
  amount: number;
  paymentType: "single" | "multiple";
  paid_by: Record<string, number>;
  distribution: Record<string, number>;
  date: string;
  editCount: number;
  lastEditedAt: string | null;
}

export interface NetContribution {
  person: string;
  paid: number;
  should_pay: number;
  net_balance: number;
}

export interface SummaryData {
  total_expense: number;
  expenses: Expense[];
  net_contributions: NetContribution[];
  settlements_statements: string[];
  /** Saved trip name from TravelExpenseManager. */
  trip_name?: string;
}

/**
 * Kept only so existing imports keep compiling. The PDF engine no longer
 * depends on html2pdf, so there is nothing to load.
 */
export function loadHtml2PdfScript(): Promise<void> {
  return Promise.resolve();
}

/* ------------------------------------------------------------------ */
/* 2. Design tokens                                                    */
/* ------------------------------------------------------------------ */

type RGB = [number, number, number];

const INK: RGB = [17, 24, 39];
const BODY: RGB = [51, 65, 85];
const MUTED: RGB = [100, 112, 130];
const RULE: RGB = [214, 219, 227];
const SURFACE: RGB = [244, 246, 249];
const ACCENT: RGB = [67, 56, 202];
const POSITIVE: RGB = [22, 101, 52];
const NEGATIVE: RGB = [153, 27, 27];

const PAGE_W = 210;
const PAGE_H = 297;
const MARGIN_X = 16;
const CONTENT_W = PAGE_W - MARGIN_X * 2; // 178
const FIRST_PAGE_TOP = 16;
const RUNNING_TOP = 27; // content start on pages 2+, below the running header
const BOTTOM_LIMIT = PAGE_H - 22; // content must end above the footer zone

const BODY_SIZE = 8.2;
const SUB_SIZE = 7.2;
const LINE_FACTOR = 1.35;
const PT_TO_MM = 25.4 / 72;
/** Optical correction: glyph tops sit below the line box, so push text down slightly. */
const TEXT_NUDGE = 0.4;
const CELL_PAD = { top: 2.6, right: 2.2, bottom: 2.6, left: 2.2 };

const FONT_FILE_REGULAR = "/fonts/Inter-Regular.ttf";
const FONT_FILE_BOLD = "/fonts/Inter-Bold.ttf";
const CUSTOM_FONT = "Inter";

/* ------------------------------------------------------------------ */
/* 3. Resources (fonts, logo, optional canvas for non-Latin text)      */
/* ------------------------------------------------------------------ */

export interface LogoResource {
  dataUrl: string;
  format: "PNG" | "JPEG" | "WEBP";
  width: number;
  height: number;
}

interface Raster2D {
  font: string;
  fillStyle: string;
  textBaseline: string;
  measureText(text: string): { width: number };
  fillText(text: string, x: number, y: number): void;
}

export interface RasterCanvasLike {
  width: number;
  height: number;
  getContext(type: "2d"): unknown;
  toDataURL(type?: string): string;
}

export interface PdfResources {
  /** Base64 TTF, or null to fall back to built-in Helvetica. */
  regularFontBase64: string | null;
  boldFontBase64: string | null;
  logo: LogoResource | null;
  /** Creates a canvas used to render text the embedded font cannot (Bengali, Hindi, emoji ...). */
  createCanvas: (() => RasterCanvasLike) | null;
}

function arrayBufferToBase64(buf: ArrayBuffer): string {
  const bytes = new Uint8Array(buf);
  let binary = "";
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunk));
  }
  return btoa(binary);
}

async function fetchFontBase64(path: string): Promise<string | null> {
  try {
    const res = await fetch(`${window.location.origin}${path}`);
    if (!res.ok) return null;
    const buf = await res.arrayBuffer();
    // A missing file is often answered with index.html (SPA fallback) and status 200.
    // Only accept genuine TrueType data (0x00010000 or "true").
    const b = new Uint8Array(buf.slice(0, 4));
    const isTrueType =
      (b[0] === 0 && b[1] === 1 && b[2] === 0 && b[3] === 0) ||
      (b[0] === 0x74 && b[1] === 0x72 && b[2] === 0x75 && b[3] === 0x65);
    return isTrueType ? arrayBufferToBase64(buf) : null;
  } catch {
    return null;
  }
}

function blobToDataUrl(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error("Could not read image"));
    reader.readAsDataURL(blob);
  });
}

async function fetchLogo(): Promise<LogoResource | null> {
  try {
    // Expense exports have a fixed white page background, so never inherit
    // the browser theme's white-on-dark logo.
    const res = await fetch(`${window.location.origin}${BRAND_ASSETS.wordmark.dark}`);
    if (!res.ok) return null;
    const blob = await res.blob();
    const format =
      blob.type === "image/jpeg"
        ? "JPEG"
        : blob.type === "image/webp"
        ? "WEBP"
        : blob.type === "image/png"
        ? "PNG"
        : null;
    if (!format) return null; // SVG etc. are not embeddable as raster
    const dataUrl = await blobToDataUrl(blob);
    const size = await new Promise<{ w: number; h: number }>((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve({ w: img.naturalWidth, h: img.naturalHeight });
      img.onerror = () => reject(new Error("Logo decode failed"));
      img.src = dataUrl;
    });
    if (!size.w || !size.h) return null;
    return { dataUrl, format, width: size.w, height: size.h };
  } catch {
    return null;
  }
}

async function loadBrowserResources(): Promise<PdfResources> {
  const [regularFontBase64, boldFontBase64, logo] = await Promise.all([
    fetchFontBase64(FONT_FILE_REGULAR),
    fetchFontBase64(FONT_FILE_BOLD),
    fetchLogo(),
  ]);
  return {
    regularFontBase64,
    boldFontBase64,
    logo,
    createCanvas:
      typeof document !== "undefined"
        ? () => document.createElement("canvas") as RasterCanvasLike
        : null,
  };
}

/* ------------------------------------------------------------------ */
/* 4. Text engine: measuring, wrapping, drawing                        */
/* ------------------------------------------------------------------ */

const RASTER_FONT_STACK =
  '"Inter","Noto Sans","Noto Sans Bengali","Noto Sans Devanagari","Nirmala UI","Segoe UI",system-ui,sans-serif';
const PX_PER_MM = 300 / 25.4;
const PX_PER_PT = 300 / 72;
/** Where the alphabetic baseline sits below the top of a jsPDF "top"-baseline line, as a fraction of font size (mm). */
const BASELINE_RATIO = 0.8;

interface Ctx {
  doc: jsPDF;
  font: string;
  customFont: boolean;
  resources: PdfResources;
  rupee: string;
  minus: string;
  supports: (s: string) => boolean;
  rasterCtx: Raster2D | null;
  rasterCache: Map<string, { url: string; w: number; h: number; baseline: number }>;
}

const FULL_SUPPORT = /^[\u0020-\u007E\u00A0-\u017F\u2010-\u2015\u2018-\u201E\u2022\u2026\u20B9\u2212\u00D7\u2192\u00B7]*$/;
const WINANSI_SUPPORT = /^[\u0020-\u007E\u00A0-\u00FF]*$/;

function getRasterCtx(c: Ctx): Raster2D | null {
  if (c.rasterCtx) return c.rasterCtx;
  if (!c.resources.createCanvas) return null;
  const canvas = c.resources.createCanvas();
  const ctx = canvas.getContext("2d") as Raster2D | null;
  c.rasterCtx = ctx;
  return ctx;
}

/** Make a user string safe: if it needs glyphs we cannot render at all, replace them. */
function safe(c: Ctx, text: unknown): string {
  const s = text === null || text === undefined ? "" : String(text);
  if (c.supports(s) || getRasterCtx(c)) return s;
  return Array.from(s)
    .map((ch) => (c.supports(ch) ? ch : "?"))
    .join("");
}

function setFont(c: Ctx, size: number, bold: boolean): void {
  c.doc.setFont(c.font, bold ? "bold" : "normal");
  c.doc.setFontSize(size);
}

function measure(c: Ctx, text: string, size: number, bold: boolean): number {
  if (c.supports(text)) {
    setFont(c, size, bold);
    return c.doc.getTextWidth(text);
  }
  const r = getRasterCtx(c);
  if (!r) return 0;
  r.font = `${bold ? 700 : 400} ${size * PX_PER_PT}px ${RASTER_FONT_STACK}`;
  return r.measureText(text).width / PX_PER_MM;
}

function wrap(c: Ctx, text: string, maxW: number, size: number, bold: boolean): string[] {
  const out: string[] = [];
  for (const para of text.split("\n")) {
    const words = para.split(/\s+/).filter(Boolean);
    if (words.length === 0) {
      out.push("");
      continue;
    }
    let cur = "";
    for (const word of words) {
      const trial = cur ? `${cur} ${word}` : word;
      if (measure(c, trial, size, bold) <= maxW) {
        cur = trial;
        continue;
      }
      if (cur) {
        out.push(cur);
        cur = "";
      }
      let chars = Array.from(word);
      while (chars.length > 1 && measure(c, chars.join(""), size, bold) > maxW) {
        let k = chars.length - 1;
        while (k > 1 && measure(c, chars.slice(0, k).join(""), size, bold) > maxW) k--;
        out.push(chars.slice(0, k).join(""));
        chars = chars.slice(k);
      }
      cur = chars.join("");
    }
    out.push(cur);
  }
  return out;
}

function fitSingleLine(c: Ctx, text: string, maxW: number, size: number, bold: boolean): string {
  if (measure(c, text, size, bold) <= maxW) return text;
  const chars = Array.from(text);
  while (chars.length > 1 && measure(c, chars.join("") + "…", size, bold) > maxW) chars.pop();
  return chars.join("").trimEnd() + "…";
}

function setFill(c: Ctx, color: RGB): void {
  c.doc.setTextColor(color[0], color[1], color[2]);
}

/** Draw one line of text with its top edge at y. Handles complex scripts through a canvas fallback. */
function drawLine(
  c: Ctx,
  text: string,
  x: number,
  y: number,
  size: number,
  bold: boolean,
  color: RGB,
  align: "left" | "right" | "center"
): void {
  if (!text) return;
  const w = measure(c, text, size, bold);
  const ax = align === "right" ? x - w : align === "center" ? x - w / 2 : x;
  if (c.supports(text)) {
    setFont(c, size, bold);
    setFill(c, color);
    c.doc.text(text, ax, y, { baseline: "top" });
    return;
  }
  const r = getRasterCtx(c);
  if (!r) return;
  const key = `${bold ? "b" : "n"}|${size}|${color.join(",")}|${text}`;
  let entry = c.rasterCache.get(key);
  if (!entry) {
    const px = size * PX_PER_PT;
    const pad = 4;
    const canvas = c.resources.createCanvas!();
    canvas.width = Math.ceil(w * PX_PER_MM) + pad * 2;
    canvas.height = Math.ceil(px * 1.8);
    const g = canvas.getContext("2d") as Raster2D;
    g.font = `${bold ? 700 : 400} ${px}px ${RASTER_FONT_STACK}`;
    g.fillStyle = `rgb(${color[0]},${color[1]},${color[2]})`;
    g.textBaseline = "alphabetic";
    const baselinePx = px * 1.3;
    g.fillText(text, pad, baselinePx);
    entry = {
      url: canvas.toDataURL("image/png"),
      w: canvas.width / PX_PER_MM,
      h: canvas.height / PX_PER_MM,
      baseline: baselinePx / PX_PER_MM,
    };
    c.rasterCache.set(key, entry);
  }
  const padMm = 4 / PX_PER_MM;
  c.doc.addImage(
    entry.url,
    "PNG",
    ax - padMm,
    y + size * PT_TO_MM * BASELINE_RATIO - entry.baseline,
    entry.w,
    entry.h
  );
}

/** Letter-spaced caps label (static ASCII only). */
function drawCaps(
  c: Ctx,
  text: string,
  x: number,
  y: number,
  size: number,
  color: RGB,
  spacing: number,
  align: "left" | "right" = "left"
): void {
  setFont(c, size, true);
  setFill(c, color);
  const w = c.doc.getTextWidth(text) + spacing * (text.length - 1);
  const ax = align === "right" ? x - w : x;
  c.doc.text(text, ax, y, { baseline: "top", charSpace: spacing });
}

/* ------------------------------------------------------------------ */
/* 5. Cell plans (so row heights are computed from the real content)   */
/* ------------------------------------------------------------------ */

interface Block {
  text: string;
  bold?: boolean;
  size?: number;
  color?: RGB;
  align?: "left" | "right" | "center";
  /** Right-aligned text on the first line of this block (used for "name ..... amount"). */
  right?: string;
  rightBold?: boolean;
  rightColor?: RGB;
  gapAfter?: number;
}

interface PlanItem {
  text: string;
  line: number;
  /** Optional sub-column inside the cell (used for two-column distribution grids). */
  dx?: number;
  boxW?: number;
  align: "left" | "right" | "center";
  bold: boolean;
  size: number;
  color: RGB;
}

interface CellPlan {
  items: PlanItem[];
  lines: number;
}

function planCell(c: Ctx, innerW: number, blocks: Block[]): CellPlan {
  const items: PlanItem[] = [];
  let line = 0;
  for (const b of blocks) {
    const size = b.size ?? BODY_SIZE;
    const bold = Boolean(b.bold);
    const color = b.color ?? BODY;
    const align = b.align ?? "left";
    const rightW = b.right ? measure(c, b.right, size, b.rightBold ?? bold) : 0;
    const avail = b.right ? innerW - rightW - 2.5 : innerW;
    const lines = wrap(c, b.text, Math.max(avail, 8), size, bold);
    lines.forEach((t, i) => items.push({ text: t, line: line + i, align, bold, size, color }));
    if (b.right) {
      items.push({
        text: b.right,
        line,
        align: "right",
        bold: b.rightBold ?? bold,
        size,
        color: b.rightColor ?? color,
      });
    }
    line += lines.length;
  }
  return { items, lines: Math.max(1, line) };
}

/**
 * "name ...... amount" entries. Long lists flow into two sub-columns so a 10-member
 * distribution does not make every row a tower of text.
 */
function planPairs(c: Ctx, innerW: number, entries: [string, string][], allowGrid: boolean): CellPlan {
  if (!entries.length) return planCell(c, innerW, [{ text: "—", color: MUTED }]);
  const grid = allowGrid && entries.length > 1 && innerW >= 56;
  if (!grid) {
    return planCell(
      c,
      innerW,
      entries.map(([name, amt]) => ({ text: name, right: amt, color: BODY, rightColor: INK }))
    );
  }
  const gap = 7;
  const boxW = (innerW - gap) / 2;
  const size = 7.6;
  const items: PlanItem[] = [];
  let line = 0;
  for (let i = 0; i < entries.length; i += 2) {
    let rowLines = 1;
    for (let k = 0; k < 2 && i + k < entries.length; k++) {
      const [name, amt] = entries[i + k];
      const dx = k * (boxW + gap);
      const amtW = measure(c, amt, size, false);
      const lines = wrap(c, name, Math.max(boxW - amtW - 2, 8), size, false);
      lines.forEach((t, li) =>
        items.push({ text: t, line: line + li, dx, boxW, align: "left", bold: false, size, color: BODY })
      );
      items.push({ text: amt, line, dx, boxW, align: "right", bold: false, size, color: INK });
      rowLines = Math.max(rowLines, lines.length);
    }
    line += rowLines;
  }
  return { items, lines: Math.max(1, line) };
}

function stepMm(c: Ctx): number {
  return BODY_SIZE * PT_TO_MM * c.doc.getLineHeightFactor();
}

/** Free-flowing text stack (used for the header sections). Returns the y after the last line. */
function drawStack(c: Ctx, x: number, y: number, w: number, blocks: Block[]): number {
  let cy = y;
  for (const b of blocks) {
    const size = b.size ?? BODY_SIZE;
    const bold = Boolean(b.bold);
    const lines = wrap(c, b.text, w, size, bold);
    const lh = size * PT_TO_MM * 1.45;
    for (const t of lines) {
      drawLine(c, t, x, cy, size, bold, b.color ?? BODY, "left");
      cy += lh;
    }
    cy += b.gapAfter ?? 0;
  }
  return cy;
}

/* ------------------------------------------------------------------ */
/* 6. Formatting helpers                                               */
/* ------------------------------------------------------------------ */

function num(v: unknown): number {
  const n = Number(v);
  return Number.isFinite(n) ? n : 0;
}

function groupIndian(intDigits: string): string {
  if (intDigits.length <= 3) return intDigits;
  const last3 = intDigits.slice(-3);
  const rest = intDigits.slice(0, -3).replace(/\B(?=(\d{2})+(?!\d))/g, ",");
  return `${rest},${last3}`;
}

/** Same digits as toFixed(2) (existing rounding behaviour), with Indian digit grouping. */
function amountText(value: unknown): string {
  const fixed = Math.abs(num(value)).toFixed(2);
  const [int, dec] = fixed.split(".");
  return `${groupIndian(int)}.${dec}`;
}

function money(c: Ctx, value: unknown): string {
  return `${c.rupee}${amountText(value)}`;
}

function formatExpenseDate(raw: string): string {
  const trimmed = (raw ?? "").trim();
  if (!trimmed) return "";
  const d = new Date(trimmed);
  if (Number.isNaN(d.getTime())) return trimmed;
  return d.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
}

const EMOJI_RE = /[\u{1F000}-\u{1FAFF}\u2600-\u27BF\u2B00-\u2BFF\uFE0F\u200D]/gu;

function stripSymbols(s: string): string {
  return s.replace(EMOJI_RE, "").replace(/\s+/g, " ").trim();
}

interface SettlementRow {
  from: string;
  to: string;
  amount: string;
  raw: string;
  parsed: boolean;
}

function parseSettlement(statement: string): SettlementRow {
  const parts = statement.split(/➡️|➡|→/).map((p) => stripSymbols(p));
  if (parts.length === 3 && parts[0] && parts[2]) {
    const amt = parts[1].replace(/[₹,\s]/g, "");
    const n = Number(amt);
    return {
      from: parts[0],
      to: parts[2],
      amount: Number.isFinite(n) ? amountText(n) : parts[1].replace("₹", ""),
      raw: statement,
      parsed: true,
    };
  }
  return { from: "", to: "", amount: "", raw: stripSymbols(statement), parsed: false };
}

function collectMembers(summary: SummaryData): string[] {
  const seen = new Set<string>();
  const add = (n: string) => {
    const name = (n ?? "").trim();
    if (name) seen.add(name);
  };
  summary.net_contributions.forEach((m) => add(m.person));
  summary.expenses.forEach((e) => {
    Object.keys(e.paid_by || {}).forEach(add);
    Object.keys(e.distribution || {}).forEach(add);
  });
  return [...seen];
}

function buildReceiptNumber(now: Date): string {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `ORS-${y}${m}${d}-${Math.floor(Math.random() * 9000) + 1000}`;
}

/* ------------------------------------------------------------------ */
/* 7. Table builder                                                    */
/* ------------------------------------------------------------------ */

interface Column {
  header: string;
  width: number;
  align?: "left" | "right" | "center";
}

type AutoTableFn = (doc: jsPDF, options: Record<string, unknown>) => void;

function drawTable(
  c: Ctx,
  autoTable: AutoTableFn,
  startY: number,
  columns: Column[],
  rows: CellPlan[][]
): number {
  const plans = rows;
  const body = rows.map((r) => r.map(() => ({ content: " " })));

  autoTable(c.doc, {
    startY,
    margin: { top: RUNNING_TOP, bottom: PAGE_H - BOTTOM_LIMIT, left: MARGIN_X, right: MARGIN_X },
    tableWidth: CONTENT_W,
    theme: "plain",
    showHead: "everyPage",
    rowPageBreak: "avoid",
    head: [columns.map((col) => ({ content: col.header.toUpperCase(), styles: { halign: col.align ?? "left" } }))],
    body,
    columnStyles: Object.fromEntries(columns.map((col, i) => [i, { cellWidth: col.width }])),
    styles: {
      font: c.font,
      fontSize: BODY_SIZE,
      textColor: BODY,
      cellPadding: CELL_PAD,
      valign: "top",
      overflow: "linebreak",
      lineWidth: 0,
    },
    headStyles: {
      fontStyle: "bold",
      fontSize: 6.6,
      textColor: MUTED,
      cellPadding: { top: 2, right: 2.2, bottom: 2, left: 2.2 },
    },
    didParseCell: (data: CellHookData) => {
      if (data.section !== "body") return;
      const plan = plans[data.row.index]?.[data.column.index];
      if (plan) data.cell.text = Array.from({ length: plan.lines }, () => " ");
    },
    didDrawCell: (data: CellHookData) => {
      const { cell, doc } = data;
      if (data.section === "head") {
        doc.setDrawColor(INK[0], INK[1], INK[2]);
        doc.setLineWidth(0.35);
        doc.line(cell.x, cell.y + cell.height, cell.x + cell.width, cell.y + cell.height);
        return;
      }
      if (data.section !== "body") return;
      doc.setDrawColor(RULE[0], RULE[1], RULE[2]);
      doc.setLineWidth(0.15);
      doc.line(cell.x, cell.y + cell.height, cell.x + cell.width, cell.y + cell.height);

      const plan = plans[data.row.index]?.[data.column.index];
      if (!plan) return;
      const step = stepMm(c);
      const left = cell.x + CELL_PAD.left;
      const right = cell.x + cell.width - CELL_PAD.right;
      const centre = cell.x + cell.width / 2;
      const top = cell.y + CELL_PAD.top;
      for (const it of plan.items) {
        const px =
          it.boxW !== undefined
            ? it.align === "right"
              ? left + (it.dx ?? 0) + it.boxW
              : left + (it.dx ?? 0)
            : it.align === "right"
            ? right
            : it.align === "center"
            ? centre
            : left;
        drawLine(c, it.text, px, top + TEXT_NUDGE + it.line * step, it.size, it.bold, it.color, it.align);
      }
    },
  });

  const last = (c.doc as unknown as { lastAutoTable?: { finalY: number } }).lastAutoTable;
  return last ? last.finalY : startY;
}

/* ------------------------------------------------------------------ */
/* 8. Page furniture                                                   */
/* ------------------------------------------------------------------ */

function drawLogo(c: Ctx, x: number, y: number, box: number): void {
  const logo = c.resources.logo;
  if (!logo) return;
  const ratio = logo.width / logo.height;
  const w = ratio >= 1 ? box : box * ratio;
  const h = ratio >= 1 ? box / ratio : box;
  try {
    c.doc.addImage(logo.dataUrl, logo.format, x + (box - w) / 2, y + (box - h) / 2, w, h);
  } catch {
    /* an unreadable logo must never block the receipt */
  }
}

function drawSectionHeading(c: Ctx, y: number, title: string, meta: string): number {
  drawCaps(c, title, MARGIN_X, y, 7.6, INK, 0.7);
  if (meta) drawLine(c, meta, MARGIN_X + CONTENT_W, y + 0.2, 7.4, false, MUTED, "right");
  return y + 5.2;
}

function ensureSpace(c: Ctx, y: number, needed: number): number {
  if (y + needed <= BOTTOM_LIMIT) return y;
  c.doc.addPage();
  return RUNNING_TOP;
}

function drawFirstPageHeader(c: Ctx, receiptNo: string, dateStr: string): number {
  const top = FIRST_PAGE_TOP;
  drawLogo(c, MARGIN_X, top, 13);
  const textX = c.resources.logo ? MARGIN_X + 16.5 : MARGIN_X;
  drawLine(c, PRODUCT_BRAND_NAME, textX, top + 0.4, 17, true, INK, "left");
  drawLine(c, "Travel Expense Manager", textX, top + 8.4, 8.2, false, MUTED, "left");
  drawCaps(c, "EXPENSE RECEIPT", MARGIN_X + CONTENT_W, top + 2.2, 11, INK, 1.1, "right");

  const ruleY = top + 17;
  c.doc.setDrawColor(INK[0], INK[1], INK[2]);
  c.doc.setLineWidth(0.7);
  c.doc.line(MARGIN_X, ruleY, MARGIN_X + CONTENT_W, ruleY);

  // Metadata strip
  const metaY = ruleY + 4.5;
  const cellW = CONTENT_W / 3;
  const meta: [string, string][] = [
    ["RECEIPT NUMBER", receiptNo],
    ["RECEIPT DATE", dateStr],
    ["CURRENCY", `INR (${c.rupee.trim()})`],
  ];
  meta.forEach(([label, value], i) => {
    const x = MARGIN_X + i * cellW;
    drawCaps(c, label, x, metaY, 6.4, MUTED, 0.6);
    drawLine(c, value, x, metaY + 4.2, 9.4, true, INK, "left");
  });
  const metaEnd = metaY + 11.5;
  c.doc.setDrawColor(RULE[0], RULE[1], RULE[2]);
  c.doc.setLineWidth(0.2);
  c.doc.line(MARGIN_X, metaEnd, MARGIN_X + CONTENT_W, metaEnd);
  return metaEnd + 6;
}

function drawInfoColumns(c: Ctx, y: number, members: string[], tripName: string): number {
  const gutter = 8;
  const colW = (CONTENT_W - gutter * 2) / 3;
  const colX = (i: number) => MARGIN_X + i * (colW + gutter);

  const heads = ["TECH PLATFORM", "MEMBER DETAILS", "TRIP DETAILS"];
  heads.forEach((h, i) => {
    drawCaps(c, h, colX(i), y, 6.8, ACCENT, 0.7);
    c.doc.setDrawColor(RULE[0], RULE[1], RULE[2]);
    c.doc.setLineWidth(0.2);
    c.doc.line(colX(i), y + 4.2, colX(i) + colW, y + 4.2);
  });
  const bodyY = y + 7;

  const e1 = drawStack(c, colX(0), bodyY, colW, [
    { text: `${PRODUCT_BRAND_NAME} by ${PARENT_BUSINESS_NAME}`, bold: true, size: 8.8, color: INK, gapAfter: 0.8 },
    { text: "Travel Expense Manager", size: 8.2 },
    { text: "Kolkata, India", size: 8.2 },
  ]);

  const memberLabel = `${members.length} ${members.length === 1 ? "member" : "members"}`;
  const e2 = drawStack(c, colX(1), bodyY, colW, [
    { text: "Trip Group", bold: true, size: 8.8, color: INK },
    { text: memberLabel, size: 8, color: MUTED, gapAfter: 1.2 },
    { text: members.length ? members.join(", ") : "—", size: 8.2 },
  ]);

  const hasName = tripName.length > 0;
  const e3 = drawStack(c, colX(2), bodyY, colW, [
    { text: "Trip Name", size: 7.2, color: MUTED, gapAfter: 0.6 },
    hasName
      ? { text: tripName, bold: true, size: 11.5, color: INK }
      : { text: "Not specified", size: 9, color: MUTED },
  ]);

  return Math.max(e1, e2, e3) + 4;
}

function drawTotalPanel(c: Ctx, y: number, total: number): number {
  const h = 22;
  c.doc.setFillColor(SURFACE[0], SURFACE[1], SURFACE[2]);
  c.doc.rect(MARGIN_X, y, CONTENT_W, h, "F");
  c.doc.setFillColor(INK[0], INK[1], INK[2]);
  c.doc.rect(MARGIN_X, y, 1.3, h, "F");
  drawCaps(c, "TOTAL EXPENSES", MARGIN_X + 7, y + 5, 7, MUTED, 0.9);
  drawLine(c, money(c, total), MARGIN_X + 7, y + 10.2, 22, true, INK, "left");
  return y + h + 9;
}

function drawRunningHeaders(c: Ctx, tripName: string, receiptNo: string): void {
  const total = c.doc.getNumberOfPages();
  for (let p = 1; p <= total; p++) {
    c.doc.setPage(p);

    if (p > 1) {
      drawLogo(c, MARGIN_X, 11, 7);
      const tx = c.resources.logo ? MARGIN_X + 9.5 : MARGIN_X;
      drawLine(c, PRODUCT_BRAND_NAME, tx, 11.2, 10, true, INK, "left");
      drawLine(c, "Travel Expense Manager", tx, 15.8, 6.8, false, MUTED, "left");
      drawCaps(c, "EXPENSE RECEIPT", MARGIN_X + CONTENT_W, 11.2, 7.2, INK, 0.8, "right");
      const sub = fitSingleLine(c, tripName ? `${tripName}  ·  ${receiptNo}` : receiptNo, 90, 7, false);
      drawLine(c, sub, MARGIN_X + CONTENT_W, 15.8, 7, false, MUTED, "right");
      c.doc.setDrawColor(INK[0], INK[1], INK[2]);
      c.doc.setLineWidth(0.4);
      c.doc.line(MARGIN_X, 20.5, MARGIN_X + CONTENT_W, 20.5);
    }

    const fy = PAGE_H - 14;
    c.doc.setDrawColor(RULE[0], RULE[1], RULE[2]);
    c.doc.setLineWidth(0.2);
    c.doc.line(MARGIN_X, fy, MARGIN_X + CONTENT_W, fy);
    drawLine(
      c,
      `${PRODUCT_BRAND_NAME} Travel Expense Manager  ·  ${PARENT_BUSINESS_NAME}  ·  Computer-generated, no signature required`,
      MARGIN_X,
      fy + 3,
      6.8,
      false,
      MUTED,
      "left"
    );
    drawLine(c, `${receiptNo}  ·  Page ${p} of ${total}`, MARGIN_X + CONTENT_W, fy + 3, 6.8, false, MUTED, "right");
  }
}

/* ------------------------------------------------------------------ */
/* 9. Document assembly                                                */
/* ------------------------------------------------------------------ */

export interface BuildOptions {
  now?: Date;
  receiptNumber?: string;
}

export async function buildExpensePdf(
  summary: SummaryData,
  resources: PdfResources,
  options: BuildOptions = {}
): Promise<jsPDF> {
  const [{ jsPDF: JsPDF }, autoTableModule] = await Promise.all([
    import("jspdf"),
    import("jspdf-autotable"),
  ]);
  const autoTable = autoTableModule.default as unknown as AutoTableFn;

  const doc = new JsPDF({ unit: "mm", format: "a4", orientation: "portrait", compress: true });
  doc.setLineHeightFactor(LINE_FACTOR);

  let customFont = false;
  let fontName = "helvetica";
  if (resources.regularFontBase64 && resources.boldFontBase64) {
    try {
      doc.addFileToVFS("Inter-Regular.ttf", resources.regularFontBase64);
      doc.addFont("Inter-Regular.ttf", CUSTOM_FONT, "normal");
      doc.addFileToVFS("Inter-Bold.ttf", resources.boldFontBase64);
      doc.addFont("Inter-Bold.ttf", CUSTOM_FONT, "bold");
      // jsPDF reports a bad font through its event bus instead of throwing, so verify it works.
      for (const style of ["normal", "bold"] as const) {
        doc.setFont(CUSTOM_FONT, style);
        doc.setFontSize(10);
        const w = doc.getTextWidth("\u20B9Ab1");
        if (!Number.isFinite(w) || w <= 0) throw new Error("Embedded font is unusable");
      }
      customFont = true;
      fontName = CUSTOM_FONT;
    } catch {
      customFont = false;
      fontName = "helvetica";
    }
  }
  doc.setFont(fontName, "normal");

  const c: Ctx = {
    doc,
    font: fontName,
    customFont,
    resources,
    rupee: customFont ? "₹" : "Rs. ",
    minus: customFont ? "−" : "-",
    supports: (s: string) => (customFont ? FULL_SUPPORT : WINANSI_SUPPORT).test(s),
    rasterCtx: null,
    rasterCache: new Map(),
  };

  doc.setProperties({
    title: "Expense Receipt",
    subject: "Travel expense settlement",
    author: PARENT_BUSINESS_NAME,
    creator: `${PRODUCT_BRAND_NAME} Travel Expense Manager`,
  });

  const now = options.now ?? new Date();
  const receiptNo = options.receiptNumber ?? buildReceiptNumber(now);
  const dateStr = now.toLocaleDateString("en-IN", { day: "2-digit", month: "long", year: "numeric" });
  const tripName = safe(c, (summary.trip_name ?? "").trim());
  const members = collectMembers(summary).map((m) => safe(c, m));

  const cur = customFont ? "₹" : "Rs.";

  // ---- Page 1 header, information, total ----
  let y = drawFirstPageHeader(c, receiptNo, dateStr);
  y = drawInfoColumns(c, y, members, tripName);
  y = drawTotalPanel(c, y, num(summary.total_expense));

  // ---- Expense line items ----
  y = ensureSpace(c, y, 46);
  y = drawSectionHeading(
    c,
    y,
    "EXPENSE LINE ITEMS",
    `${summary.expenses.length} ${summary.expenses.length === 1 ? "item" : "items"}`
  );

  const expCols: Column[] = [
    { header: "#", width: 8, align: "center" },
    { header: "Description", width: 42 },
    { header: "Paid by", width: 38 },
    { header: "Split / Distribution", width: 66 },
    { header: `Amount (${cur})`, width: 24, align: "right" },
  ];
  const inner = (i: number) => expCols[i].width - CELL_PAD.left - CELL_PAD.right;

  const pairEntries = (rec: Record<string, number> | undefined): [string, string][] =>
    Object.entries(rec || {}).map(([name, v]) => [safe(c, name), money(c, v)]);

  const expRows: CellPlan[][] = summary.expenses.map((exp, idx) => {
    const sub: string[] = [];
    if (exp.location && exp.location.trim()) sub.push(safe(c, exp.location.trim()));
    const when = formatExpenseDate(exp.date);
    if (when) sub.push(safe(c, when));
    const descBlocks: Block[] = [{ text: safe(c, exp.title) || "Untitled expense", bold: true, color: INK }];
    if (sub.length) descBlocks.push({ text: sub.join("  ·  "), size: SUB_SIZE, color: MUTED });
    if (num(exp.editCount) > 0) descBlocks.push({ text: `Edited ${num(exp.editCount)}×`, size: SUB_SIZE, color: MUTED });
    return [
      planCell(c, inner(0), [{ text: String(idx + 1), color: MUTED, align: "center" }]),
      planCell(c, inner(1), descBlocks),
      planPairs(c, inner(2), pairEntries(exp.paid_by), false),
      planPairs(c, inner(3), pairEntries(exp.distribution), true),
      planCell(c, inner(4), [{ text: money(c, exp.amount), bold: true, color: INK, align: "right" }]),
    ];
  });
  y = drawTable(c, autoTable, y, expCols, expRows) + 9;

  // ---- Net contributions ----
  y = ensureSpace(c, y, 46);
  y = drawSectionHeading(
    c,
    y,
    "NET CONTRIBUTIONS",
    `${summary.net_contributions.length} ${summary.net_contributions.length === 1 ? "member" : "members"}`
  );
  const netCols: Column[] = [
    { header: "Member", width: 64 },
    { header: `Total paid (${cur})`, width: 36, align: "right" },
    { header: `Should pay (${cur})`, width: 36, align: "right" },
    { header: "Net balance", width: 42, align: "right" },
  ];
  const netInner = (i: number) => netCols[i].width - CELL_PAD.left - CELL_PAD.right;
  const netRows: CellPlan[][] = summary.net_contributions.map((u) => {
    // Round to paise first so a leftover such as -0.004 reads as +0.00, never "-0.00".
    const rounded = Math.round(num(u.net_balance) * 100) / 100;
    const positive = rounded >= 0;
    const status = rounded > 0 ? "to receive" : rounded < 0 ? "to pay" : "settled";
    return [
      planCell(c, netInner(0), [{ text: safe(c, u.person), bold: true, color: INK }]),
      planCell(c, netInner(1), [{ text: money(c, u.paid), align: "right" }]),
      planCell(c, netInner(2), [{ text: money(c, u.should_pay), align: "right" }]),
      planCell(c, netInner(3), [
        {
          text: `${positive ? "+" : c.minus}${money(c, Math.abs(rounded))}`,
          bold: true,
          align: "right",
          color: positive ? POSITIVE : NEGATIVE,
        },
        { text: status, size: SUB_SIZE, align: "right", color: MUTED },
      ]),
    ];
  });
  y = drawTable(c, autoTable, y, netCols, netRows) + 3.5;
  y = ensureSpace(c, y, 8);
  drawLine(
    c,
    "+ paid more than their share and will receive money.    − paid less than their share and owes money.",
    MARGIN_X,
    y,
    7,
    false,
    MUTED,
    "left"
  );
  y += 11;

  // ---- Settlement instructions ----
  const isAllSettled =
    summary.settlements_statements.length === 0 ||
    /^all settled/i.test(stripSymbols(summary.settlements_statements[0] ?? ""));

  y = ensureSpace(c, y, isAllSettled ? 36 : 56);
  y = drawSectionHeading(
    c,
    y,
    "SETTLEMENT INSTRUCTIONS",
    isAllSettled
      ? "Settled"
      : `${summary.settlements_statements.length} ${summary.settlements_statements.length === 1 ? "transfer" : "transfers"}`
  );

  if (!isAllSettled) {
    const instr = wrap(
      c,
      "Each member listed under From should transfer the stated amount to the member listed under To. Once every transfer is made, all balances are zero.",
      CONTENT_W,
      7.8,
      false
    );
    y = drawStack(c, MARGIN_X, y + 0.8, CONTENT_W, [{ text: instr.join(" "), size: 7.8, color: BODY }]) + 3;
  }

  if (isAllSettled) {
    const h = 15;
    doc.setFillColor(SURFACE[0], SURFACE[1], SURFACE[2]);
    doc.setDrawColor(RULE[0], RULE[1], RULE[2]);
    doc.setLineWidth(0.2);
    doc.rect(MARGIN_X, y, CONTENT_W, h, "FD");
    drawLine(c, "All settled", MARGIN_X + 5, y + 3.2, 10, true, INK, "left");
    drawLine(c, "No transfers are needed. Every member's balance is zero.", MARGIN_X + 5, y + 8.6, 8, false, BODY, "left");
    y += h;
  } else {
    const setCols: Column[] = [
      { header: "From (owes)", width: 64 },
      { header: "To (receives)", width: 64 },
      { header: `Transfer amount (${cur})`, width: 50, align: "right" },
    ];
    const setInner = (i: number) => setCols[i].width - CELL_PAD.left - CELL_PAD.right;
    const setRows: CellPlan[][] = summary.settlements_statements.map((s) => {
      const r = parseSettlement(s);
      if (!r.parsed) {
        return [
          planCell(c, setInner(0), [{ text: safe(c, r.raw), color: INK }]),
          planCell(c, setInner(1), [{ text: "—", color: MUTED }]),
          planCell(c, setInner(2), [{ text: "—", color: MUTED, align: "right" }]),
        ];
      }
      return [
        planCell(c, setInner(0), [{ text: safe(c, r.from), bold: true, color: INK }]),
        planCell(c, setInner(1), [{ text: safe(c, r.to), bold: true, color: INK }]),
        planCell(c, setInner(2), [{ text: `${c.rupee}${r.amount}`, bold: true, color: INK, align: "right" }]),
      ];
    });
    y = drawTable(c, autoTable, y, setCols, setRows);
  }

  drawRunningHeaders(c, tripName, receiptNo);
  return doc;
}

/* ------------------------------------------------------------------ */
/* 10. Download trigger                                                */
/* ------------------------------------------------------------------ */

export async function downloadExpensePdf(summary: SummaryData | null): Promise<void> {
  if (!summary || !summary.expenses.length) {
    throw new Error("No summary data to export.");
  }

  const resources = await loadBrowserResources();
  const doc = await buildExpensePdf(summary, resources);

  const today = new Date();
  const day = String(today.getDate()).padStart(2, "0");
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const year = today.getFullYear();
  const safeTripFileName =
    (summary.trip_name || "Trip")
      .trim()
      .replace(/[^a-z0-9]+/gi, "-")
      .replace(/^-+|-+$/g, "") || "Trip";

  doc.save(`${safeTripFileName}-Expense-${day}-${month}-${year}.pdf`);
}

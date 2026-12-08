import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const MAX_CHARS = 280;

interface ShortsFormulaSpec {
  readonly hook: string;
  readonly caption: string;
  readonly map: string;
  readonly tools: string;
  readonly series: string;
}

const FORMULA_V2: ShortsFormulaSpec = {
  hook: 'HOOK 0-2s:06:00 alarm+wallet 0->48t,"My AI farmed testnet,1 bug"(loop:what)',
  caption: "CAP:1-word Anton 80px mid y62%,#FF0 nums/verbs=eye-lock",
  map: "MAP:2-15s 02:00 tx/03:30 swap/05:00 mint;15s rehook:RPC-12t;24-30s +36t+Q->0s",
  tools: "TOOL:Flux 9:16,11Labs 1.15x,Whisper,CapCut 1.5s -14LUFS",
  series: "LOCK:H/C,Q=Ep2",
};

function renderFormula(spec: ShortsFormulaSpec): string {
  return [spec.hook, spec.caption, spec.map, spec.tools, spec.series].join("\n");
}

function validateFormula(text: string): void {
  const trimmed = text.trim();
  if (trimmed.length === 0) {
    throw new Error("Rendered entry is empty.");
  }
  const codePoints = Array.from(text).length;
  const bytes = Buffer.byteLength(text, "utf8");
  if (codePoints > MAX_CHARS || bytes > MAX_CHARS) {
    throw new Error(
      `Rendered entry exceeds ${MAX_CHARS}-char limit (codePoints=${codePoints}, bytes=${bytes}).`,
    );
  }
}

function main(): void {
  process.umask(0o022);
  const outputPath = process.argv[2] ?? "/output/entry.txt";
  const entry = renderFormula(FORMULA_V2);
  validateFormula(entry);

  const dir = dirname(outputPath);
  mkdirSync(dir, { recursive: true, mode: 0o755 });
  writeFileSync(outputPath, entry, { encoding: "utf8", mode: 0o644 });
  chmodSync(outputPath, 0o644);
}

main();

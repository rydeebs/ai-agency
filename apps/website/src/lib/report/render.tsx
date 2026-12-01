import { existsSync } from "node:fs";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { Font, renderToBuffer } from "@react-pdf/renderer";
import { AssessmentReport } from "./AssessmentReport";
import type { ReportModel } from "./model";
import { fonts } from "./theme";

/*
 * Fonts and the logo are read from disk at render time. `next.config.ts`
 * lists them in `outputFileTracingIncludes` so they ship with the serverless
 * function on Vercel. The fonts are the OFL-licensed static Latin cuts from
 * Fontsource 5.3.0 (licenses in fonts/OFL-*.txt).
 */
/**
 * The server's working directory is the app folder on Vercel and under
 * `npm run dev`, but the monorepo root when started as `next dev apps/website`.
 */
function resolveAppRoot(): string {
  const candidates = [process.cwd(), path.join(process.cwd(), "apps/website")];
  return candidates.find((dir) => existsSync(path.join(dir, "src/lib/report/fonts"))) ?? process.cwd();
}

const appRoot = resolveAppRoot();
const fontDir = path.join(appRoot, "src/lib/report/fonts");
const logoPath = path.join(appRoot, "public/images/logo.png");

let fontsRegistered = false;

function registerFonts() {
  if (fontsRegistered) return;
  Font.register({
    family: fonts.body,
    fonts: [
      { src: path.join(fontDir, "dm-sans-latin-400-normal.woff"), fontWeight: 400 },
      { src: path.join(fontDir, "dm-sans-latin-500-normal.woff"), fontWeight: 500 },
      { src: path.join(fontDir, "dm-sans-latin-700-normal.woff"), fontWeight: 700 },
    ],
  });
  Font.register({
    family: fonts.heading,
    fonts: [
      { src: path.join(fontDir, "darker-grotesque-latin-500-normal.woff"), fontWeight: 500 },
      { src: path.join(fontDir, "darker-grotesque-latin-600-normal.woff"), fontWeight: 600 },
      { src: path.join(fontDir, "darker-grotesque-latin-700-normal.woff"), fontWeight: 700 },
    ],
  });
  // Keep words whole; hyphenated line breaks read poorly in short report copy.
  Font.registerHyphenationCallback((word) => [word]);
  fontsRegistered = true;
}

let logoCache: Buffer | null = null;

async function loadLogo(): Promise<Buffer> {
  logoCache ??= await readFile(logoPath);
  return logoCache;
}

/** Renders the branded assessment report to a PDF buffer (Node runtime only). */
export async function renderAssessmentReport(model: ReportModel): Promise<Buffer> {
  registerFonts();
  const logo = await loadLogo();
  return renderToBuffer(<AssessmentReport model={model} logoSrc={logo} />);
}

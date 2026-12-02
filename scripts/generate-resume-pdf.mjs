import { chromium } from "@playwright/test";

const baseUrl = process.env.RESUME_BASE_URL || "http://127.0.0.1:3100";
const output = process.env.RESUME_OUTPUT || "public/furqan-khan-resume.pdf";

const browser = await chromium.launch({
  channel: process.env.CI ? undefined : "chrome",
});
const page = await browser.newPage();
await page.goto(`${baseUrl}/resume`, { waitUntil: "networkidle" });
await page.pdf({
  path: output,
  format: "A4",
  printBackground: true,
  preferCSSPageSize: true,
});
await browser.close();
console.log(`Resume PDF written to ${output}`);

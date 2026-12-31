import { existsSync, readFileSync, statSync } from "node:fs";
import { resolve } from "node:path";
import vm from "node:vm";

const root = resolve(import.meta.dirname, "..");
const resumeFiles = [
  "Mohith_Dharshan_J_Resume.pdf",
  "Mohith_Dharshan_J_AI_ML_Resume.pdf",
  "Mohith_Dharshan_J_Data_Analyst_Resume.pdf",
  "Mohith_Dharshan_J_AI_Cloud_Resume.pdf"
];

const requiredFiles = [
  "index.html",
  "styles.css",
  "js/app.js",
  "js/favicon.js",
  "js/projects.js",
  "assets/mohith-dharshan.jpg",
  "assets/mohith-dharshan-portrait.jpg",
  "assets/mohith-dharshan-j-real.jpg",
  "assets/mohith-dharshan-footer.webp",
  ...resumeFiles.map((file) => `assets/resumes/${file}`),
  "assets/highlights/odoo-finalist.jpg",
  "assets/highlights/pitchathon-team.jpg",
  "assets/highlights/unihealth-dashboard.jpg",
  "assets/highlights/ace-execution-team.jpg",
  "assets/highlights/extendquality-dashboard.jpg",
  "favicon.ico",
  "assets/favicon.ico",
  "assets/favicon.svg",
  "assets/gyro-m-32.png",
  "assets/gyro-m-48.png",
  "assets/gyro-m-96.png",
  "assets/gyro-m-180.png",
  "assets/gyro-m-192.png",
  "assets/gyro-m-512.png",
  "assets/gyro-m-512.webp",
  "assets/brand-icon.svg",
  "assets/brand-icon-32.png",
  "assets/brand-icon-48.png",
  "assets/brand-icon-96.png",
  "assets/brand-icon-180.png",
  "assets/brand-icon-192.png",
  "assets/brand-icon-512.png",
  "assets/favicon-32x32.png",
  "assets/favicon-48x48.png",
  "assets/favicon-96x96.png",
  "assets/apple-touch-icon.png",
  "assets/icon-192.png",
  "assets/icon-512.png",
  ".github/workflows/validate.yml",
  ".github/PULL_REQUEST_TEMPLATE.md",
  "CONTRIBUTING.md",
  "robots.txt",
  "sitemap.xml",
  "site.webmanifest",
  "vercel.json"
];

for (const file of requiredFiles) {
  if (!existsSync(resolve(root, file))) throw new Error(`Missing required file: ${file}`);
}

const html = readFileSync(resolve(root, "index.html"), "utf8");
const siteUrl = "https://mohith-dharshan-j-cse-eec.vercel.app/";

for (const seoSignal of [
  `<link rel="canonical" href="${siteUrl}"`,
  `<meta property="og:url" content="${siteUrl}"`,
  '<meta name="google-site-verification" content="B1vrEx-tC8__P3UqJXEx9usX6kOC0nRRVg9Y_mPchRY"',
  '<meta name="google-site-verification" content="1wOwWMGb11pSV5VvJvB2BC2x-yhjbnpLuXXy0Se8NE4"',
  '<meta name="msvalidate.01" content="BFDD076C3594E75D59FA93513F3E4862"',
  '<meta name="msvalidate.01" content="F5C4FDE0971F6198BCE98A99D4C4A8A2"',
  'type="application/ld+json"',
  '"alternateName": "Mohith Dharshan"',
  '"@type": "ProfilePage"',
  '<title>Mohith Dharshan | AI &amp; ML Enthusiast &amp; Full-Stack Developer</title>',
  '"jobTitle": "AI & ML Enthusiast & Full-Stack Developer"',
  '"SRM Easwari Engineering College"',
  'class="data-quote"',
  'assets/mohith-dharshan-j-real.jpg',
  '"primaryImageOfPage"',
  '"dateModified": "2027-01-01T01:28:00+05:30"',
  'Best Student Builder Nominee',
  '1,036',
  '38-day streak',
  'heatmap-live.svg',
  'urn:li:activity:7541220768140025856',
  '"award"',
  'assets/gyro-m-96.png',
  'assets/gyro-m-180.png',
  'href="/favicon.ico"',
  'data-dynamic-favicon'
]) {
  if (!html.includes(seoSignal)) throw new Error(`Missing SEO signal: ${seoSignal}`);
}

const robots = readFileSync(resolve(root, "robots.txt"), "utf8");
if (!robots.includes(`Sitemap: ${siteUrl}sitemap.xml`)) {
  throw new Error("robots.txt does not advertise the canonical sitemap");
}

const sitemap = readFileSync(resolve(root, "sitemap.xml"), "utf8");
if (!sitemap.includes(`<loc>${siteUrl}</loc>`) || !sitemap.includes("<lastmod>2027-01-01</lastmod>") || !sitemap.includes("mohith-dharshan-j-real.jpg")) {
  throw new Error("sitemap.xml does not contain the canonical portfolio URL or primary portrait image");
}
for (const id of ["main", "work", "deployments", "academics", "highlights", "repositories", "about", "contact", "project-dialog"]) {
  if (!html.includes(`id="${id}"`)) throw new Error(`Missing required page landmark: ${id}`);
}

for (const highlight of ["Odoo Hackathon 2026", "Pitchathon 2026", "CMR Hackfest 3.0", "Execution Team member", "Vision to Venture"]) {
  if (!html.toLowerCase().includes(highlight.toLowerCase())) throw new Error(`Missing verified highlight: ${highlight}`);
}

for (const score of ["8.53", "9.16", "8.85"]) {
  if (!html.includes(score)) throw new Error(`Missing academic score: ${score}`);
}

if (!html.includes('href="tel:+917845122655"')) {
  throw new Error("Missing clickable contact phone number");
}

if (!html.includes('class="theme-toggle"') || !html.includes('mohith-portfolio-theme')) {
  throw new Error("Responsive light/dark theme controls are missing");
}

if (!html.includes('class="repo-scroll"') || !html.includes('aria-label="Scrollable repository list"')) {
  throw new Error("Accessible fixed-height repository scrolling is missing");
}
if (!html.includes('class="back-to-top"') || !html.includes('aria-label="Back to the top of the website"')) {
  throw new Error("Accessible back-to-top control is missing");
}

for (const obsolete of ["assets/Mohith_Dharshan_Resume.pdf", "assets/Mohith_Dharshan_Resume_Original.pdf"]) {
  if (existsSync(resolve(root, obsolete)) || html.includes(obsolete)) {
    throw new Error(`Obsolete resume asset/link still present: ${obsolete}`);
  }
}

for (const resume of resumeFiles) {
  const resumeHref = `assets/resumes/${resume}`;
  if (!html.includes(`href="${resumeHref}" target="_blank"`)) {
    throw new Error(`Missing view action for ${resume}`);
  }
  if (!html.includes(`href="${resumeHref}" download=`)) {
    throw new Error(`Missing download action for ${resume}`);
  }
  const abs = resolve(root, resumeHref);
  const bytes = readFileSync(abs);
  if (statSync(abs).size < 10_000 || bytes.subarray(0, 5).toString("ascii") !== "%PDF-") {
    throw new Error(`Invalid or truncated PDF file: ${resumeHref}`);
  }
}

const context = { window: {} };
vm.createContext(context);
vm.runInContext(readFileSync(resolve(root, "js/projects.js"), "utf8"), context);
const { featured, deployments, repositories } = context.window.PORTFOLIO_DATA;

if (featured.length !== 13) throw new Error(`Expected 13 featured projects, found ${featured.length}`);
if (deployments.length !== 16) throw new Error(`Expected 16 live deployments, found ${deployments.length}`);
if (repositories.length !== 35) throw new Error(`Expected 35 project repository records, found ${repositories.length}`);

if (deployments.some((item) => item.url.includes("people-pay360-l4d1") || item.url.includes("college-ext-users") || item.url.includes("chatgpt.site"))) {
  throw new Error("Dead or gated deployment URL found in deployments list");
}

for (const requiredUrl of [
  "https://onduty-cse.vercel.app",
  "https://medipath-clinic-portal.vercel.app",
  "https://medipath-patient-portal.vercel.app",
  "https://medipath-pharmacy-portal.vercel.app",
  "https://medipath-admin-portal.vercel.app",
  "https://rr-auction-analyzer.vercel.app",
  "https://ai-layer-seven.vercel.app",
  "https://mohith2912.github.io/ARTERIMS/",
  "https://unihealth-omega.vercel.app",
  "https://beyond-syllabus-learn.vercel.app",
  "https://urban-furniture-web.vercel.app",
  "https://urban-furniture-api.vercel.app/api/health",
  "https://people-pay360-mu.vercel.app",
  "https://voe-signal-studio.vercel.app",
  "https://voe-web-gilt.vercel.app",
  "https://mohith-dharshan-j-cse-eec.vercel.app/"
]) {
  if (!deployments.some((item) => item.url === requiredUrl)) {
    throw new Error(`Missing verified live deployment: ${requiredUrl}`);
  }
}

for (const name of ["LEAKX-Mobile-app", "Medipath", "unihealth", "ARTERIMS", "AI-Layer"]) {
  if (!repositories.some((repo) => repo.name === name)) {
    throw new Error(`Missing recent public repository: ${name}`);
  }
}

for (const id of ["medipath", "arterims", "layer", "superr-selector", "onduty-cse", "nodue-clearance"]) {
  if (!featured.some((project) => project.id === id)) {
    throw new Error(`Missing featured project: ${id}`);
  }
}

const superrSelector = featured.find((project) => project.id === "superr-selector");
if (superrSelector.live !== "https://rr-auction-analyzer.vercel.app/" || superrSelector.sourceLabel !== "View LinkedIn project post") {
  throw new Error("SupeRR Selector must link its public demo and LinkedIn project post");
}

for (const activityId of ["7536790007546757121", "7514647270911447041", "7527659930317705216"]) {
  if (!html.includes(`urn:li:activity:${activityId}`)) {
    throw new Error(`Missing recent LinkedIn activity: ${activityId}`);
  }
}

for (const role of ["LeetCode Ambassador", "Web &amp; App Developer Intern"]) {
  if (!html.includes(role)) throw new Error(`Missing current LinkedIn role: ${role}`);
}
if (!html.includes("<dt>13</dt><dd>Featured systems</dd>") || !html.includes("<dt>16</dt><dd>Live deployments</dd>")) {
  throw new Error("Portfolio hero stats counts are out of sync");
}

if (repositories.some((repo) => repo.name === "Mohith2912")) {
  throw new Error("GitHub profile README must remain separate from the project repository atlas");
}

const expectedLiveProjects = new Map([
  ["college-ext", "https://beyond-syllabus-learn.vercel.app"],
  ["onduty-cse", "https://onduty-cse.vercel.app"],
  ["voe", "https://voe-web-gilt.vercel.app"],
  ["urban-furniture", "https://urban-furniture-web.vercel.app"],
  ["peoplepay360", "https://people-pay360-mu.vercel.app"],
  ["arterims", "https://mohith2912.github.io/ARTERIMS/"],
  ["medipath", "https://medipath-clinic-portal.vercel.app"],
  ["unihealth", "https://unihealth-omega.vercel.app"],
  ["layer", "https://ai-layer-seven.vercel.app"]
]);

for (const [id, expectedUrl] of expectedLiveProjects) {
  const project = featured.find((item) => item.id === id);
  if (!project) throw new Error(`Missing featured project: ${id}`);
  if (project.live !== expectedUrl) throw new Error(`Unexpected live URL for ${id}: ${project.live}`);
}

const appSource = readFileSync(resolve(root, "js/app.js"), "utf8");
if (!appSource.includes('systemTheme.addEventListener("change"') || !appSource.includes("applyTheme(nextTheme, true)")) {
  throw new Error("Theme switching must follow the system and persist a manual choice");
}
if (!appSource.includes('data-live-project="${project.id}"')) {
  throw new Error("Live project links are missing their navigation marker");
}
if (!appSource.includes('renderDeployments()') || !appSource.includes('data-deployment="${item.url}"')) {
  throw new Error("Live deployments renderer is missing");
}
if (!appSource.includes('backToTop.addEventListener("click"') || !appSource.includes("updateBackToTop()")) {
  throw new Error("Back-to-top behavior is missing");
}
const newTabLiveLinks = appSource.match(/href="\$\{project\.live\}"[^>]*target="_blank"[^>]*rel="noopener noreferrer"/g) ?? [];
if (newTabLiveLinks.length !== 2) {
  throw new Error("Both featured-card and case-study live links must open safely in a new tab");
}

const duplicateRepos = repositories.filter((repo, index) => repositories.findIndex((item) => item.name === repo.name) !== index);
if (duplicateRepos.length) throw new Error(`Duplicate repository entries: ${duplicateRepos.map((repo) => repo.name).join(", ")}`);

console.log(`Validated ${featured.length} case studies, ${deployments.length} live deployments, ${repositories.length} repositories, ${resumeFiles.length} PDF resumes, and ${requiredFiles.length} required files.`);

const pptxgen = require("pptxgenjs");
const { applyTheme } = require("C:/Users/USER/.claude/skills/synced/e56bae73-2b27-4eed-945b-bc22fa151c95_2100646e-fd88-4d4c-95b2-093b821d1b6d/pptx/scripts/apply_theme.js");

const M = "../media/";
const THEME = {
  name: "SiteFirst",
  headFontFace: "Cambria",
  bodyFontFace: "Calibri",
  colors: {
    dk1: "14201D", lt1: "FFFFFF", dk2: "0B2A26", lt2: "EEF5F3",
    accent1: "0F766E", accent2: "14B8A6", accent3: "F59E0B", accent4: "B91C1C",
    accent5: "5B6B66", accent6: "99F6E4", hlink: "0F766E", folHlink: "0B2A26",
  },
};

(async () => {
  const pres = new pptxgen();
  pres.layout = "LAYOUT_16x9"; // 10 x 5.625
  pres.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace };
  pres.title = "SiteFirst";
  pres.author = "Olarinre Blessing";
  const C = pres.SchemeColor;

  pres.defineSlideMaster({
    title: "DARK",
    background: { color: C.text2 },
    objects: [
      { placeholder: { options: { name: "title", type: "title", x: 0.6, y: 1.5, w: 8.8, h: 1.6, fontSize: 32, bold: true, color: C.background1, valign: "bottom" }, text: "" } },
      { placeholder: { options: { name: "body", type: "body", x: 0.6, y: 3.2, w: 8.8, h: 1.2, fontSize: 18, color: C.accent6, valign: "top" }, text: "" } },
    ],
  });
  pres.defineSlideMaster({
    title: "CONTENT",
    background: { color: C.background1 },
    objects: [
      { placeholder: { options: { name: "title", type: "title", x: 0.5, y: 0.3, w: 9.0, h: 0.75, fontSize: 26, bold: true, color: C.text1, valign: "middle" }, text: "" } },
      { text: { text: "SiteFirst · Beyond Tomorrow Summit · Future of Work", options: { x: 0.5, y: 5.22, w: 7, h: 0.3, fontSize: 10, color: C.accent5, isTextBox: true } } },
    ],
    slideNumber: { x: 9.0, y: 5.22, w: 0.5, h: 0.3, fontSize: 10, color: C.accent5 },
  });

  const card = (s, x, y, w, h, fill) => s.addShape(pres.shapes.ROUNDED_RECTANGLE, {
    x, y, w, h, rectRadius: 0.12, fill: { color: fill || C.background2 }, line: { color: fill || C.background2 },
  });

  // 1 Title
  pres.addSection({ title: "Intro" });
  let s = pres.addSlide({ masterName: "DARK", sectionTitle: "Intro" });
  s.addText("SiteFirst", { x: 0.6, y: 0.6, w: 4, h: 0.5, fontSize: 18, bold: true, color: C.accent2, isTextBox: true, margin: 0 });
  s.addText("An AI agent that builds small businesses a better website, before anyone asks", { placeholder: "title" });
  s.addText("Olarinre Blessing · Nigeria · Future of Work track · sitefirst-ai.pages.dev", { placeholder: "body" });
  s.addNotes("Hi, I'm Olarinre Blessing from Nigeria. SiteFirst is an AI agent that finds small businesses with no website or a weak one, audits them, builds each one a better website and offers it to the owner.");

  // 2 Problem
  pres.addSection({ title: "Problem" });
  s = pres.addSlide({ masterName: "CONTENT", sectionTitle: "Problem" });
  s.addText("Great local businesses are invisible online", { placeholder: "title" });
  const probs = [
    ["No website at all", "Many live only on a Google Maps listing, a phone number and a social page."],
    ["A website that loses customers", "Not secure, tiny on phones, no tap to call, no way to book, a 2016 footer."],
    ["Invisible to AI search", "No business data that Google or ChatGPT can read, so assistants cannot recommend them."],
  ];
  probs.forEach(([h, b], i) => {
    const x = 0.5 + i * 3.05;
    card(s, x, 1.35, 2.85, 2.9);
    s.addText(String(i + 1), { x: x + 0.25, y: 1.55, w: 0.55, h: 0.55, shape: pres.shapes.OVAL, fill: { color: C.accent1 }, color: C.background1, fontSize: 16, bold: true, align: "center", valign: "middle", isTextBox: true });
    s.addText(h, { x: x + 0.25, y: 2.25, w: 2.4, h: 0.7, fontSize: 17, bold: true, color: C.text1, isTextBox: true, margin: 0, valign: "top" });
    s.addText(b, { x: x + 0.25, y: 2.95, w: 2.4, h: 1.2, fontSize: 14, color: C.accent5, isTextBox: true, margin: 0, valign: "top" });
  });
  s.addText("Owners are busy running the business. Agencies are too expensive and slow for them.", { x: 0.5, y: 4.45, w: 9, h: 0.5, fontSize: 15, italic: true, color: C.accent1, isTextBox: true, margin: 0 });
  s.addNotes("The problem: many good local businesses have no website, or one that quietly loses customers, and almost none are ready for AI search. The owners are busy, and agencies cost too much.");

  // 3 Solution pipeline
  pres.addSection({ title: "Solution" });
  s = pres.addSlide({ masterName: "CONTENT", sectionTitle: "Solution" });
  s.addText("SiteFirst does an agency's work every day", { placeholder: "title" });
  const steps = [
    ["Find", "Google Places by niche and city"],
    ["Audit", "HTTPS, mobile, tap to call, booking, schema"],
    ["Build", "LLM copy from real facts, JSON-LD, llms.txt"],
    ["Publish", "Cloudflare Pages preview per business"],
    ["Reach out", "Personal email with the fixes and a fair price"],
    ["Follow up", "Reads replies, offers times, respects no"],
  ];
  steps.forEach(([h, b], i) => {
    const col = i % 3, row = Math.floor(i / 3);
    const x = 0.5 + col * 3.05, y = 1.3 + row * 1.85;
    card(s, x, y, 2.85, 1.6);
    s.addText(`${i + 1}`, { x: x + 0.2, y: y + 0.22, w: 0.5, h: 0.5, shape: pres.shapes.OVAL, fill: { color: i < 3 ? C.accent1 : C.accent2 }, color: C.background1, fontSize: 14, bold: true, align: "center", valign: "middle", isTextBox: true });
    s.addText(h, { x: x + 0.85, y: y + 0.22, w: 1.85, h: 0.5, fontSize: 18, bold: true, color: C.text1, isTextBox: true, margin: 0, valign: "middle" });
    s.addText(b, { x: x + 0.2, y: y + 0.85, w: 2.5, h: 0.65, fontSize: 14, color: C.accent5, isTextBox: true, margin: 0, valign: "top" });
  });
  s.addNotes("Six steps. Find businesses on Google Places, audit their website, build a better one from their own facts and reviews, publish a preview, write a personal email, and follow up on replies. It runs every day on a small server.");

  // 4 Demo before / after
  s = pres.addSlide({ masterName: "CONTENT", sectionTitle: "Solution" });
  s.addText("Demo: Bright Smile Dental, Akure (fictional)", { placeholder: "title" });
  s.addImage({ path: M + "before.png", x: 0.5, y: 1.25, w: 4.35, h: 2.72, altText: "The old website: dated design, no mobile layout" });
  s.addImage({ path: M + "after.png", x: 5.15, y: 1.25, w: 4.35, h: 2.72, altText: "The website SiteFirst built: modern, tap to call, reviews" });
  s.addText("Before: audit score 34/100", { x: 0.5, y: 4.05, w: 4.35, h: 0.4, fontSize: 15, bold: true, color: C.accent4, isTextBox: true, margin: 0 });
  s.addText("After: the website SiteFirst built", { x: 5.15, y: 4.05, w: 4.35, h: 0.4, fontSize: 15, bold: true, color: C.accent1, isTextBox: true, margin: 0 });
  s.addText("Real audit engine and real builder; the business itself is invented so no real business is exposed.", { x: 0.5, y: 4.55, w: 9, h: 0.5, fontSize: 12, color: C.accent5, isTextBox: true, margin: 0 });
  s.addNotes("Here is a full run on a fictional clinic. The real audit engine scored the old site 34 out of 100. The real builder produced the new site on the right: mobile first, tap to call, reviews, hours, and structured data.");

  // 5 Audit findings
  s = pres.addSlide({ masterName: "CONTENT", sectionTitle: "Solution" });
  s.addText("What the audit found, and the fix", { placeholder: "title" });
  const finds = [
    ["No business data for Google and ChatGPT", "LocalBusiness JSON-LD + llms.txt"],
    ["Not set up for phones", "Mobile first layout"],
    ["Almost no text for AI assistants to quote", "Clear service pages in plain words"],
    ["No search description", "Written meta description"],
    ["Calls wait until the next working day", "Chat assistant that answers any hour"],
  ];
  finds.forEach(([a, b], i) => {
    const y = 1.25 + i * 0.75;
    card(s, 0.5, y, 9.0, 0.62, i % 2 ? C.background1 : C.background2);
    s.addText(a, { x: 0.75, y, w: 4.9, h: 0.62, fontSize: 15, color: C.text1, isTextBox: true, margin: 0, valign: "middle" });
    s.addText(b, { x: 5.8, y, w: 3.5, h: 0.62, fontSize: 15, bold: true, color: C.accent1, isTextBox: true, margin: 0, valign: "middle" });
  });
  s.addNotes("These are the actual findings from the audit engine, each paired with the fix the new site includes. The same findings go into the owner's email, in plain language.");

  // 6 Results
  pres.addSection({ title: "Results" });
  s = pres.addSlide({ masterName: "CONTENT", sectionTitle: "Results" });
  s.addText("Running in production since 24 December 2026", { placeholder: "title" });
  const stats = [["1,243", "businesses checked"], ["58", "websites built"], ["3", "countries: UK, NZ, Nigeria"], ["17", "owners emailed so far"]];
  stats.forEach(([n, l], i) => {
    const x = 0.5 + i * 2.3;
    card(s, x, 1.4, 2.1, 2.2);
    s.addText(n, { x: x + 0.15, y: 1.6, w: 1.8, h: 1.0, fontSize: 44, bold: true, color: C.accent1, isTextBox: true, margin: 0, align: "left", valign: "middle" });
    s.addText(l, { x: x + 0.15, y: 2.65, w: 1.8, h: 0.8, fontSize: 14, color: C.accent5, isTextBox: true, margin: 0, valign: "top" });
  });
  s.addText("One developer, one 512 MB server, one daily run. Each step has a time limit, so a single slow website never stops the run.", { x: 0.5, y: 3.95, w: 9, h: 0.8, fontSize: 15, color: C.text1, isTextBox: true, margin: 0 });
  s.addNotes("These numbers come straight from the production database. Since the 24th of December it has checked over twelve hundred businesses and built 58 websites, plus 15 AI receptionist demos, across three countries.");

  // 7 Architecture
  s = pres.addSlide({ masterName: "CONTENT", sectionTitle: "Results" });
  s.addText("Architecture", { placeholder: "title" });
  const boxes = [
    [0.5, 1.4, "Google Places API", "find + details"],
    [2.9, 1.4, "Python pipeline", "systemd timer, DigitalOcean"],
    [5.3, 1.4, "Groq LLMs", "copy + reply reading"],
    [7.7, 1.4, "PostgreSQL", "Supabase"],
    [0.5, 3.2, "Audit engine", "safe fetch: 25 s, 2 MB caps"],
    [2.9, 3.2, "Site builder", "HTML, JSON-LD, llms.txt"],
    [5.3, 3.2, "Cloudflare Pages", "one preview per business"],
    [7.7, 3.2, "Email + IMAP", "HTTPS relay, opt out"],
  ];
  boxes.forEach(([x, y, h, b]) => {
    card(s, x, y, 1.8, 1.35, C.background2);
    s.addText(h, { x: x + 0.12, y: y + 0.15, w: 1.56, h: 0.55, fontSize: 14, bold: true, color: C.text1, isTextBox: true, margin: 0, valign: "top" });
    s.addText(b, { x: x + 0.12, y: y + 0.7, w: 1.56, h: 0.6, fontSize: 11, color: C.accent5, isTextBox: true, margin: 0, valign: "top" });
  });
  s.addText("Phone dashboard (Cloudflare Pages) shows every site and email; the owner can skip any of them.", { x: 0.5, y: 4.7, w: 9, h: 0.4, fontSize: 13, italic: true, color: C.accent1, isTextBox: true, margin: 0 });
  s.addNotes("The pipeline is Python on a DigitalOcean server, with Postgres for state, Groq models for writing and for reading replies, Cloudflare Pages for hosting every preview, and an HTTPS email relay. A phone dashboard lets me see and stop anything.");

  // 8 Responsible
  s = pres.addSlide({ masterName: "CONTENT", sectionTitle: "Results" });
  s.addText("Built to be trusted", { placeholder: "title" });
  const resp = [
    ["Facts only", "Copy comes from the business's own listing and reviews. The model never invents prices or claims."],
    ["A person in the loop", "Every site and email is visible on a phone dashboard and can be stopped before it goes out."],
    ["Email law per country", "Opt out in every email; UK only registered companies; no US emails without a postal address."],
    ["Never stuck", "Per business time limits and memory caps keep the daily run healthy."],
  ];
  resp.forEach(([h, b], i) => {
    const col = i % 2, row = Math.floor(i / 2);
    const x = 0.5 + col * 4.6, y = 1.3 + row * 1.85;
    card(s, x, y, 4.4, 1.65);
    s.addText(h, { x: x + 0.25, y: y + 0.2, w: 3.9, h: 0.45, fontSize: 17, bold: true, color: C.accent1, isTextBox: true, margin: 0 });
    s.addText(b, { x: x + 0.25, y: y + 0.7, w: 3.9, h: 0.85, fontSize: 14, color: C.text1, isTextBox: true, margin: 0, valign: "top" });
  });
  s.addNotes("I designed it to be trusted: facts only, a person can stop anything, email rules followed per country, and hard limits so it never gets stuck.");

  // 9 Business + future
  pres.addSection({ title: "Next" });
  s = pres.addSlide({ masterName: "CONTENT", sectionTitle: "Next" });
  s.addText("Business model and what comes next", { placeholder: "title" });
  card(s, 0.5, 1.3, 4.4, 3.5);
  s.addText("Local prices", { x: 0.75, y: 1.45, w: 4, h: 0.45, fontSize: 18, bold: true, color: C.text1, isTextBox: true, margin: 0 });
  s.addText([
    { text: "Website: ₦75,000 in Nigeria, £79 in the UK", options: { bullet: true, breakLine: true } },
    { text: "Care plan: monthly SEO and AI visibility", options: { bullet: true, breakLine: true } },
    { text: "AI receptionist add on: answers calls and messages", options: { bullet: true } },
  ], { x: 0.75, y: 2.0, w: 4.0, h: 2.6, fontSize: 15, color: C.text1, isTextBox: true, margin: 0, valign: "top", paraSpaceAfter: 8 });
  card(s, 5.1, 1.3, 4.4, 3.5, C.text2);
  s.addText("Next", { x: 5.35, y: 1.45, w: 4, h: 0.45, fontSize: 18, bold: true, color: C.accent6, isTextBox: true, margin: 0 });
  s.addText([
    { text: "WhatsApp channel for markets that live on it", options: { bullet: true, breakLine: true } },
    { text: "More languages and countries", options: { bullet: true, breakLine: true } },
    { text: "Self serve: owners claim and edit their site", options: { bullet: true } },
  ], { x: 5.35, y: 2.0, w: 4.0, h: 2.6, fontSize: 15, color: C.background1, isTextBox: true, margin: 0, valign: "top", paraSpaceAfter: 8 });
  s.addNotes("Pricing is local and fair. Next I want WhatsApp outreach for markets like Nigeria, more languages, and a self serve flow where owners claim and edit their site.");

  // 10 Close
  s = pres.addSlide({ masterName: "DARK", sectionTitle: "Next" });
  s.addText("Every small business deserves to be found", { placeholder: "title" });
  s.addText("Demo: sitefirst-ai.pages.dev   ·   Olarinre Blessing, Nigeria", { placeholder: "body" });
  s.addNotes("Thank you. You can try the demo at sitefirst-ai.pages.dev.");

  await pres.writeFile({ fileName: "SiteFirst - Beyond Tomorrow Summit.pptx" });
  await applyTheme("SiteFirst - Beyond Tomorrow Summit.pptx", THEME);
  console.log("written");
})();

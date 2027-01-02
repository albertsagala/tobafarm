import fs from "node:fs";
import path from "node:path";

const date = new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Jakarta" });
const queuePath = path.join("social-media", "queue", `${date}.json`);
const statePath = path.join("social-media", "published.json");

function summary(message) {
  const line = `- ${message}\n`;
  if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, line);
  console.log(message);
}

if (!fs.existsSync(queuePath)) {
  summary(`No content queued for ${date}; nothing was published.`);
  process.exit(0);
}

const item = JSON.parse(fs.readFileSync(queuePath, "utf8"));
if (item.approved !== true) {
  summary(`Content for ${date} is not approved; publication skipped.`);
  process.exit(0);
}
if (!item.caption || !item.image) throw new Error("Approved content must include caption and image.");
const imagePath = path.resolve(item.image);
if (!fs.existsSync(imagePath)) throw new Error(`Image file not found: ${item.image}`);

const state = fs.existsSync(statePath) ? JSON.parse(fs.readFileSync(statePath, "utf8")) : {};
if (state[date]?.id) {
  summary(`A Facebook post is already recorded for ${date} (${state[date].id}); duplicate skipped.`);
  process.exit(0);
}

const pageId = process.env.META_PAGE_ID;
const token = process.env.META_PAGE_ACCESS_TOKEN;
const version = process.env.META_GRAPH_API_VERSION;
if (!pageId || !token || !version) throw new Error("Missing META_PAGE_ID, META_PAGE_ACCESS_TOKEN, or META_GRAPH_API_VERSION.");

const form = new FormData();
form.set("caption", item.caption);
form.set("access_token", token);
form.set("source", new Blob([fs.readFileSync(imagePath)], { type: "image/jpeg" }), path.basename(imagePath));

const response = await fetch(`https://graph.facebook.com/${version}/${pageId}/photos`, {
  method: "POST",
  body: form
});
const payload = await response.json();
if (!response.ok || payload.error || !payload.id) {
  const message = payload.error?.message ?? `Meta API returned HTTP ${response.status}`;
  throw new Error(`Facebook publication failed: ${message}`);
}

state[date] = { id: payload.id, published_at: new Date().toISOString(), title: item.title ?? "" };
fs.mkdirSync(path.dirname(statePath), { recursive: true });
fs.writeFileSync(statePath, JSON.stringify(state, null, 2) + "\n");
summary(`Published Facebook Page photo for ${date}; post ID: ${payload.id}`);

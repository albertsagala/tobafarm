import fs from "node:fs";
import path from "node:path";

const timezone = "Asia/Jakarta";
const now = new Date();
const parts = new Intl.DateTimeFormat("en-CA", {
  timeZone: timezone, year: "numeric", month: "2-digit", day: "2-digit"
}).formatToParts(now);
const dateParts = Object.fromEntries(parts.map(({ type, value }) => [type, value]));
const todayInJakarta = dateParts.year + "-" + dateParts.month + "-" + dateParts.day;
const date = process.env.TOBAFARM_DATE || todayInJakarta;
if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(Date.parse(date + "T12:00:00+07:00"))) {
  throw new Error("Invalid TOBAFARM_DATE: " + date + "; expected YYYY-MM-DD.");
}
const weekday = new Intl.DateTimeFormat("en-US", { timeZone: timezone, weekday: "long" })
  .format(new Date(date + "T12:00:00+07:00")).toLowerCase();

const topics = JSON.parse(fs.readFileSync("social-media/weekly-topics.json", "utf8"));
const config = JSON.parse(fs.readFileSync("social-media/config.json", "utf8"));
const topic = topics.weekly_pillars.find((item) => item.day === weekday);

function log(message) {
  console.log(message);
  if (process.env.GITHUB_STEP_SUMMARY) {
    fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, "- " + message + "\n");
  }
}

if (!config.schedule.days.includes(weekday) || !topic) {
  log("No weekday editorial topic for " + date + " (" + weekday + "); skipped.");
  process.exit(0);
}

const outputDir = path.join("social-media", "drafts");
const outputPath = path.join(outputDir, date + ".json");
if (fs.existsSync(outputPath)) {
  log("Draft already exists for " + date + "; duplicate generation skipped.");
  process.exit(0);
}

const isReel = topic.format === "reel";
const englishPoints = topic.key_points.map((point) => "• " + point).join("\n");
const indonesianPoints = topic.key_points_id.map((point) => "• " + point).join("\n");

const caption = isReel
  ? "🌱 " + topic.topic + "\n\nIn this short explainer, we look at how " + topic.angle_id.toLowerCase() + ". The goal is simple: make technology understandable and useful for better farm decisions.\n\nWhat would you like to monitor or improve on your farm? Share your thoughts below.\n\n🇮🇩 " + topic.topic_id + "\n\nDalam video singkat ini, kita membahas " + topic.angle_id.toLowerCase() + ". Tujuannya sederhana: membuat teknologi lebih mudah dipahami dan bermanfaat untuk mendukung keputusan pertanian.\n\nApa yang ingin Anda pantau atau tingkatkan di lahan pertanian Anda? Mari berdiskusi.\n\n#TobaFarm #SmartFarming #AgriculturalIoT #AgTech"
  : "🌱 " + topic.topic + "\n\nAgriculture becomes more resilient when decisions are supported by reliable observations, relevant information and practical experience.\n\nKey ideas:\n" + englishPoints + "\n\n🇮🇩 " + topic.topic_id + "\n\nPertanian menjadi lebih tangguh ketika keputusan didukung oleh pengamatan yang andal, informasi yang relevan, dan pengalaman praktis.\n\nHal penting:\n" + indonesianPoints + "\n\nWhat is your experience? Let us discuss.\n\n#TobaFarm #SmartFarming #AgTech #FutureAgriculture";

const storyboard = isReel ? topic.key_points.map((point, index) => ({
  scene: index + 1,
  voiceover_en: point,
  subtitle_id: topic.key_points_id[index],
  suggested_visual: topic.visual_brief
})) : [];

const draft = {
  date: date,
  timezone: timezone,
  scheduled_local_time: config.schedule.local_time,
  weekday: weekday,
  pillar: topic.category,
  format: topic.format,
  title: topic.topic,
  title_id: topic.topic_id,
  destination: "personal-facebook-profile",
  language: "en-id",
  caption: caption,
  post_brief: isReel ? null : {
    canvas: "1080x1350",
    headline: topic.topic,
    headline_id: topic.topic_id,
    visual_direction: topic.visual_brief,
    key_points: topic.key_points,
    key_points_id: topic.key_points_id
  },
  reel_brief: isReel ? {
    canvas: "1080x1920",
    aspect_ratio: "9:16",
    target_duration_seconds: 30,
    narration_language: "English",
    subtitle_language: "Indonesian",
    opening_hook: topic.topic,
    opening_hook_id: topic.topic_id,
    scenes: storyboard,
    closing_cta: "Follow TobaFarm for practical smart agriculture insights."
  } : null,
  research: {
    status: "source-verification-required",
    research_questions: [
      "What primary or institutional source supports the main ideas in \"" + topic.topic + "\"?",
      "Are any technical statements dependent on device model, location, crop, or local regulation?",
      "Are any examples being presented as measured TobaFarm results? If so, verify them against project records."
    ],
    sources: [],
    key_points_for_review: topic.key_points
  },
  visual_brief: topic.visual_brief,
  approval_required: true,
  approved: false,
  publication_status: "draft",
  generated_by: "tobafarm-template-generator",
  notes: "Template-based editorial draft. No live web research, AI inference, media rendering, or Facebook publication has been performed."
};

fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(outputPath, JSON.stringify(draft, null, 2) + "\n");
log("Created " + topic.format.toUpperCase() + " draft for " + date + ": " + outputPath);

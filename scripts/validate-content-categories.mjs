import fs from "node:fs";
import path from "node:path";
import { getPostCategorySignals } from "../lib/content-category.mjs";

const CONTENT_ROOT = path.join(process.cwd(), "content");

const categories = ["algorithm", "troubleshooting", "paper", "opensource"];
const locales = [
  { locale: "ko", root: CONTENT_ROOT },
  { locale: "en", root: path.join(CONTENT_ROOT, "en") },
];

const errors = [];
const counts = {};

function readFrontmatterScalar(raw, key) {
  const match = raw.match(/^---\s*\r?\n([\s\S]*?)\r?\n---/);
  if (!match) return null;
  const line = match[1].split(/\r?\n/).find((item) => item.startsWith(key + ":"));
  if (!line) return "";
  const value = line.slice(key.length + 1).trim();
  if (
    (value.startsWith('"') && value.endsWith('"')) ||
    (value.startsWith("'") && value.endsWith("'"))
  ) {
    return value.slice(1, -1);
  }
  return value;
}

for (const item of locales) {
  const locale = item.locale;
  const root = item.root;
  counts[locale] = {};

  for (const category of categories) {
    const directory = path.join(root, category);
    if (!fs.existsSync(directory)) {
      counts[locale][category] = 0;
      continue;
    }

    const files = fs.readdirSync(directory)
      .filter((file) => /\.mdx?$/.test(file))
      .sort();

    counts[locale][category] = files.length;

    for (const file of files) {
      const raw = fs.readFileSync(path.join(directory, file), "utf8");
      const titleValue = readFrontmatterScalar(raw, "title");
      const tagValue = readFrontmatterScalar(raw, "tag");

      if (titleValue === null || tagValue === null) {
        errors.push("[" + locale + "] " + category + "/" + file + ": YAML frontmatter 또는 title/tag가 없습니다.");
        continue;
      }

      const title = titleValue || file;
      const { titleCategory: fromTitle, tagCategory: fromTag } = getPostCategorySignals({
        title,
        tag: tagValue,
      });

      if (fromTitle && fromTag && fromTitle !== fromTag) {
        errors.push(
          "[" + locale + "] " + category + "/" + file +
          ": 제목 분류는 " + fromTitle + ", tag 분류는 " + fromTag + "로 서로 다릅니다."
        );
        continue;
      }

      const detected = fromTitle || fromTag;
      if (detected && detected !== category) {
        errors.push(
          "[" + locale + "] " + category + "/" + file +
          ": " + detected + " 글이 " + category + " 폴더에 있습니다. " +
          "content/" + (locale === "en" ? "en/" : "") + detected + "/ 로 이동하세요."
        );
      }
    }
  }
}

console.log("Content category inventory:");
for (const locale of Object.keys(counts)) {
  const values = counts[locale];
  const summary = Object.entries(values).map(([key, value]) => key + "=" + value).join(", ");
  console.log("- " + locale + ": " + summary);
}

if (errors.length > 0) {
  console.error("\nFound " + errors.length + " category mismatch(es):");
  for (const error of errors) console.error("- " + error);
  process.exitCode = 1;
} else {
  console.log("All category titles, tags, and directories are consistent.");
}

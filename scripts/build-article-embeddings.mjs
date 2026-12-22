import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';

const ROOT = process.cwd();
const CONTENT_ROOT = path.join(ROOT, 'content');
const OUTPUT = path.join(ROOT, 'content-index', 'article-embeddings.json');
const MODEL_ID = 'Xenova/multilingual-e5-small';
const MODEL_REVISION = '761b726';
const CATEGORIES = ['algorithm', 'troubleshooting', 'paper', 'opensource'];
const LOCALES = ['ko', 'en'];

function listFiles(directory) {
  if (!fs.existsSync(directory)) return [];
  return fs.readdirSync(directory)
    .filter((file) => /\.mdx?$/.test(file))
    .sort()
    .map((file) => path.join(directory, file));
}

function articleText(file, locale, category) {
  const raw = fs.readFileSync(file, 'utf8');
  const { data, content } = matter(raw);
  if (data.draft === true || String(data.status || '').toLowerCase() === 'draft') return null;
  const slug = path.basename(file).replace(/\.mdx?$/, '');
  const cleanBody = content
    .replace(/\{\/\*[\s\S]*?\*\/\}/g, ' ')
    .replace(/`{3}[\s\S]*?`{3}/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/<[^>]+>/g, ' ')
    .replace(/`([^\`]+)`/g, '$1')
    .replace(/https?:\/\/\S+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  const topics = Array.isArray(data.topics)
    ? data.topics
    : Array.isArray(data.topicTags)
      ? data.topicTags
      : [];
  const fields = [
    data.title,
    data.summary,
    data.tag,
    data.difficulty,
    topics.join(' '),
    cleanBody.slice(0, 4800),
  ].filter(Boolean);
  return {
    id: `${locale}/${category}/${slug}`,
    text: `passage: ${fields.join('. ')}`,
    metadata: {
      locale,
      category,
      slug,
      title: String(data.title || slug),
      summary: String(data.summary || ''),
      publishedAt: String(data.publishedAt || ''),
      difficulty: String(data.difficulty || ''),
      topics,
      tag: String(data.tag || ''),
    },
  };
}

async function main() {
  const { env, pipeline } = await import('@huggingface/transformers');
  env.cacheDir = path.join(ROOT, '.cache', 'huggingface');
  env.allowRemoteModels = true;

  const documents = [];
  for (const locale of LOCALES) {
    for (const category of CATEGORIES) {
      const directory = locale === 'ko'
        ? path.join(CONTENT_ROOT, category)
        : path.join(CONTENT_ROOT, 'en', category);
      for (const file of listFiles(directory)) {
        const document = articleText(file, locale, category);
        if (document && document.text.trim().length > 24) documents.push(document);
      }
    }
  }

  if (!documents.length) throw new Error('No article documents were found.');
  console.log(`Generating embeddings for ${documents.length} articles with ${MODEL_ID}@${MODEL_REVISION}`);

  const extractor = await pipeline('feature-extraction', MODEL_ID, {
    dtype: 'q8',
    revision: MODEL_REVISION,
  });

  const embeddings = {};
  for (let index = 0; index < documents.length; index += 1) {
    const document = documents[index];
    const output = await extractor(document.text, {
      pooling: 'mean',
      normalize: true,
    });
    const vector = Array.from(output.data);
    if (!vector.length || vector.some((value) => !Number.isFinite(value))) {
      throw new Error(`Invalid embedding returned for ${document.id}`);
    }
    embeddings[document.id] = {
      vector,
      metadata: document.metadata,
    };
    if ((index + 1) % 20 === 0 || index === documents.length - 1) {
      console.log(`Embedded ${index + 1}/${documents.length}`);
    }
  }

  fs.mkdirSync(path.dirname(OUTPUT), { recursive: true });
  fs.writeFileSync(OUTPUT, JSON.stringify({
    schemaVersion: 1,
    model: MODEL_ID,
    revision: MODEL_REVISION,
    dimensions: Object.values(embeddings)[0].vector.length,
    generatedAt: new Date().toISOString(),
    embeddings,
  }) + '\n');
  console.log(`Wrote ${Object.keys(embeddings).length} vectors to ${path.relative(ROOT, OUTPUT)}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});

function toPythonLiteral(value) {
  if (value === null) return "None";
  if (value === true) return "True";
  if (value === false) return "False";
  if (typeof value === "number" && Number.isFinite(value)) return String(value);
  if (typeof value === "string") return JSON.stringify(value);
  if (Array.isArray(value)) {
    const items = value.map(toPythonLiteral);
    return items.every(Boolean) ? "[" + items.join(", ") + "]" : null;
  }
  if (value && typeof value === "object") {
    // LeetCode node descriptors need constructors; do not emit misleading literals.
    if (Object.hasOwn(value, "__type__")) return null;
    const entries = Object.entries(value).map(([key, item]) => {
      const pythonValue = toPythonLiteral(item);
      return pythonValue === null ? null : JSON.stringify(key) + ": " + pythonValue;
    });
    return entries.every(Boolean) ? "{" + entries.join(", ") + "}" : null;
  }
  return null;
}

function parseManifest(content) {
  const matches = [...content.matchAll(/\{\/\*\s*ALGORITHM_TESTS\b([\s\S]*?)\*\/\}/g)];
  if (matches.length !== 1) return null;
  const body = matches[0][1];
  const start = body.indexOf("{");
  if (start < 0) return null;
  let depth = 0;
  let quoted = false;
  let escaped = false;
  let end = -1;
  for (let i = start; i < body.length; i += 1) {
    const char = body[i];
    if (quoted) {
      if (escaped) escaped = false;
      else if (char === "\\") escaped = true;
      else if (char === '"') quoted = false;
      continue;
    }
    if (char === '"') quoted = true;
    else if (char === "{") depth += 1;
    else if (char === "}") {
      depth -= 1;
      if (depth === 0) {
        end = i + 1;
        break;
      }
    }
  }
  if (end < 0) return null;
  try {
    return JSON.parse(body.slice(start, end));
  } catch {
    return null;
  }
}

function getSections(content) {
  const headings = [...content.matchAll(/^##\s+(.+)\s*$/gm)];
  return headings.map((heading, index) => {
    const start = heading.index + heading[0].length;
    const end = headings[index + 1]?.index ?? content.length;
    return { name: heading[1].trim(), content: content.slice(start, end) };
  });
}

function pythonBlocks(sectionContent) {
  const blocks = [];
  const pattern = /```\s*(python|python3|py)\s*\r?\n([\s\S]*?)```/gi;
  for (const match of sectionContent.matchAll(pattern)) {
    blocks.push(match[2].trimEnd());
  }
  return blocks;
}

function buildExampleCalls(entrypoint, cases) {
  const match = /^(?:Solution\.)?([A-Za-z][A-Za-z0-9_]*)$/.exec(entrypoint || "");
  if (!match) return null;
  const isMethod = entrypoint.startsWith("Solution.");
  const name = match[1];
  const lines = ["", "", "# Example inputs from this article's test cases"];
  const selectedCases = (cases || []).slice(0, 4);
  if (!selectedCases.length) return null;

  for (const [index, testCase] of selectedCases.entries()) {
    const args = toPythonLiteral(testCase.args || []);
    const kwargs = toPythonLiteral(testCase.kwargs || {});
    if (args === null || kwargs === null) return null;
    const call = isMethod
      ? "Solution()." + name + "(*" + args + ", **" + kwargs + ")"
      : name + "(*" + args + ", **" + kwargs + ")";
    lines.push("print(" + JSON.stringify("Example " + (index + 1) + ":") + ", " + call + ")");
  }
  return lines.join("\n");
}

/**
 * Builds runnable defaults for Python blocks referenced by ALGORITHM_TESTS.
 * The block order follows the validator: Python blocks per named section.
 */
export function getAlgorithmRunnableBlocks(content) {
  const manifest = parseManifest(content);
  if (!manifest || !Array.isArray(manifest.solutions)) return [];
  const sections = getSections(content);
  const sectionBlocks = new Map();
  let globalPythonIndex = 0;

  for (const section of sections) {
    const blocks = pythonBlocks(section.content);
    sectionBlocks.set(section.name, { blocks, offset: globalPythonIndex });
    globalPythonIndex += blocks.length;
  }

  const runners = [];
  for (const solution of manifest.solutions) {
    const section = sectionBlocks.get(solution.section);
    if (!section || !Number.isInteger(solution.block_index)) continue;
    const source = section.blocks[solution.block_index];
    if (!source) continue;
    const exampleCalls = buildExampleCalls(solution.entrypoint, solution.cases);
    runners.push({
      pythonBlockIndex: section.offset + solution.block_index,
      initialCode: exampleCalls ? source + exampleCalls : source,
      hasExampleInput: Boolean(exampleCalls),
    });
  }
  return runners.sort((a, b) => a.pythonBlockIndex - b.pythonBlockIndex);
}

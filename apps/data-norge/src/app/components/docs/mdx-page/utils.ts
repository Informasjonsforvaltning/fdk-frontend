import { marked, type Token } from "marked";

const stripFrontmatter = (str: string) => str.replace(/^---[\s\S]*?---\s*/, "");

export type MdxHeadlineObject = {
  level: number;
  text: string;
};

export type MdxHeadlineObjectNode = MdxHeadlineObject & {
  children?: MdxHeadlineObjectNode[];
};

/**
 * Extracts the visible text from a heading token, skipping inline HTML/JSX such as <Tag>.
 * @param {Object} token - The heading token.
 * @returns {string} - The extracted text.
 */
const extractHeadingText = (token: { tokens?: Token[] }): string =>
  (token.tokens ?? [])
    .filter((child) => child.type !== "html")
    .map((child) => ("text" in child && typeof child.text === "string" ? child.text : ""))
    .join("");

/**
 * Converts a flat array of headlines into a nested structure.
 * @param {Array} headlines - The flat array of headlines.
 * @returns {Array} - A nested array of headlines.
 */
const buildNestedHeadlines = function (headlines: MdxHeadlineObject[]) {
  const stack: any[] = [];
  const nestedHeadlines: any[] = [];

  headlines.forEach((headline) => {
    const { level, text } = headline;
    const node = { level, text, children: [] };

    // Maintain the stack to build a nested structure
    while (stack.length && stack[stack.length - 1].level >= level) {
      stack.pop();
    }

    if (stack.length === 0) {
      nestedHeadlines.push(node);
    } else {
      stack[stack.length - 1].children.push(node);
    }

    stack.push(node);
  });

  return nestedHeadlines;
};

/**
 * Extracts headlines from markdown and returns a nested structure.
 * @param {string} markdown - The raw markdown source.
 * @returns {Array} - A nested array of headlines with their levels.
 */
const extractHeadlines = function (markdown: string) {
  const markdownWithoutFrontmatter = stripFrontmatter(markdown);
  const tokens = marked.lexer(markdownWithoutFrontmatter);
  const headlines: { level: number; text: string }[] = [];

  tokens.forEach((token) => {
    if (token.type === "heading") {
      const text = extractHeadingText(token);
      headlines.push({ level: token.depth, text });
    }
  });

  return buildNestedHeadlines(headlines);
};

export { extractHeadlines };

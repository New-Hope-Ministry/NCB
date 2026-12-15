import fs from "node:fs/promises";

function createTrieNode() {
     return {
          children: new Map(),
          failure: null,
          matchedWords: [],
     };
}

function buildAutomaton(words) {
     const root = createTrieNode();

     // Insert each word or phrase into the trie using lowercase keys
     for (const word of words) {
          let current = root;
          for (const char of word.toLowerCase()) {
               if (!current.children.has(char)) {
                    current.children.set(char, createTrieNode());
               }
               current = current.children.get(char);
          }
          current.matchedWords.push(word);
     }

     // Link fallback nodes so partial matches can jump instead of restarting
     const queue = [];
     for (const child of root.children.values()) {
          child.failure = root;
          queue.push(child);
     }

     while (queue.length > 0) {
          const node = queue.shift();

          for (const [char, child] of node.children.entries()) {
               let fallback = node.failure;
               while (fallback && !fallback.children.has(char)) {
                    fallback = fallback.failure;
               }

               child.failure = fallback ? fallback.children.get(char) : root;
               child.matchedWords.push(...child.failure.matchedWords);
               queue.push(child);
          }
     }

     return root;
}

function findCandidateMatches(text, root, alreadyTagged) {
     const lowerText = text.toLowerCase();
     const matches = [];
     let node = root;

     for (let index = 0; index < lowerText.length; index++) {
          const char = lowerText[index];
          while (node && !node.children.has(char)) {
               node = node.failure;
          }
          node = node ? node.children.get(char) : root;

          for (const word of node.matchedWords) {
               if (alreadyTagged.has(word)) continue;

               const start = index - word.length + 1;
               const isPhrase = word.includes(" ");
               if (isPhrase || hasWordBoundary(lowerText, word.toLowerCase(), start, index)) {
                    matches.push({ word, start, end: index + 1 });
                    alreadyTagged.add(word);
               }
          }
     }

     return matches;
}

// Check boundaries directly by character index instead of building a RegExp per match
function isWordChar(char) {
     return char !== undefined && /[a-z0-9_]/i.test(char);
}

function hasWordBoundary(text, word, start, end) {
     const beforeOk = !isWordChar(text[start - 1]);
     const afterOk = !isWordChar(text[end]);
     const exactMatch = text.slice(start, end) === word;
     return exactMatch && beforeOk && afterOk;
}

function insertTags(text, matches) {
     // Sort descending by start position so earlier indexes do not shift
     const sortedMatches = [...matches].sort((a, b) => b.start - a.start);
     let output = text;

     for (const { word, start, end } of sortedMatches) {
          const before = output.slice(0, start);
          const target = output.slice(start, end);
          const after = output.slice(end);
          output = `${before}[TAG:${word}]${target}${after}`;
     }

     return output;
}

function createTextTagger(words) {
     const longestFirst = [...words].sort(
          (a, b) => b.trim().split(/\s+/).length - a.trim().split(/\s+/).length
     );
     const root = buildAutomaton(longestFirst);
     const alreadyTagged = new Set();

     return function tagText(text) {
          const matches = findCandidateMatches(text, root, alreadyTagged);
          return insertTags(text, matches);
     };
}

function tagRecord(record, tagText) {
     if (typeof record === "string") {
          return tagText(record);
     }
     if (record && typeof record === "object" && typeof record.text === "string") {
          return { ...record, text: tagText(record.text) };
     }
     return record;
}

async function main() {
     const [wordsJson, recordsJson] = await Promise.all([
          fs.readFile("words.json", "utf-8"),
          fs.readFile("records.json", "utf-8"),
     ]);

     const words = JSON.parse(wordsJson);
     const records = JSON.parse(recordsJson);
     const tagText = createTextTagger(words);

     const taggedRecords = records.map((record) => tagRecord(record, tagText));
     await fs.writeFile(
          "tagged_records.json",
          JSON.stringify(taggedRecords, null, 2),
          "utf-8"
     );
};

main().catch((error) => {
     console.error("Failed to tag records:", error);
     process.exitCode = 1;
});
const fs = require('fs');
let minn = false;
const versions = [
     {
          "ar": "AKJ",
          "id": 1,
          "t": "American King James Version"
     },
     {
          "ar": "ASV",
          "id": 2,
          "t": "American Standard Version"
     },
     {
          "ar": "AKV",
          "id": 3,
          "t": "Authorized King James Version"
     },
     {
          "ar": "BSB",
          "id": 4,
          "t": "Berean Standard Bible"
     },
     {
          "ar": "DRB",
          "id": 5,
          "t": "Douay-Rheims Bible"
     },
     {
          "ar": "ERV",
          "id": 6,
          "t": "English Revised Version"
     },
     {
          "ar": "KJV",
          "id": 7,
          "t": "King James Version"
     },
     {
          "ar": "TWF",
          "id": 9,
          "t": "Twenty-First Century Version"
     }
];

function deleteAllBrackets(rawVerses, ver) {

     // Remove bracketed tags containing letters followed by digits
     const regex = /\[[a-zA-Z]+\d+\]/g;
     rawVerses = rawVerses.replace(regex, '');
     console.log(`${ver} Brackets Deleted!`);
     return rawVerses;
};

function minifyJson(rawVerses, ver) {

     let jsonData = JSON.parse(rawVerses);
     var minFilePath = `data\\${ver}\\${ver}Verses.json`;
     fs.writeFileSync(minFilePath, JSON.stringify(jsonData));

     const definitionPath = './data/ZMETA/Def.json';
     const definitionMinPath = './data/ZMETA/Def.json';
     let definitionData = fs.readFileSync(definitionPath, 'utf8');
     jsonData = JSON.parse(definitionData);
     fs.writeFileSync(definitionMinPath, JSON.stringify(jsonData));

     const referencePath = './data/ZMETA/Ref.json';
     const referenceMinPath = './data/ZMETA/Ref.json';
     let referenceData = fs.readFileSync(referencePath, 'utf8');
     jsonData = JSON.parse(referenceData);
     fs.writeFileSync(referenceMinPath, JSON.stringify(jsonData));

     console.log(`${ver} All Files Minified!`);
     console.log('...');
};

function minifyVerses(rawVerses, ver) {

     let jsonData = JSON.parse(rawVerses);
     var minFilePath = `data\\${ver}\\${ver}Verses.json`;
     fs.writeFileSync(minFilePath, JSON.stringify(jsonData));
     console.log(`${ver} Files Minified!`);
     console.log('...');
};

function saveDeleted(rawVerses, ver) {

     let jsonData = JSON.parse(rawVerses);
     var minFilePath = `data\\${ver}\\${ver}Verses.json`;
     fs.writeFileSync(minFilePath, JSON.stringify(jsonData, null, 4), 'utf8');
     console.log(`${ver} Files saved!`);
     console.log('...');
};

function setDictionaryA(rawVerses, ver = '') {
     const letter = 'dd';
     const stripTagRegex = new RegExp(`\\[${letter}\\d+\\]`, 'g');
     const wordPath = './data/ZMETA/DWord.json';
     const jsonData = JSON.parse(fs.readFileSync(wordPath, 'utf8'));

     const wordRegex = /^[\p{L}]+$/u;
     const normalizeWord = (str) => str.toLowerCase();

     // Trie node: { next: Map<string, Node>, wordId?: number | string }
     const trieRoot = { next: new Map() };

     for (const item of jsonData) {
          const rawWord = item?.Word;
          if (typeof rawWord !== 'string') continue;

          // Split on whitespace; require every part to be a pure Unicode word
          const parts = rawWord.trim().split(/\s+/).filter(Boolean);
          if (parts.length === 0 || !parts.every((part) => wordRegex.test(part))) {
               continue;
          };

          let node = trieRoot;
          for (const part of parts) {
               const key = normalizeWord(part);
               if (!node.next.has(key)) {
                    node.next.set(key, { next: new Map() });
               };
               node = node.next.get(key);
          };

          // Preserve first WordID seen for this phrase
          if (node.wordId === undefined) {
               node.wordId = item.WordID;
          };
     };

     const records = JSON.parse(rawVerses);

     // Precompile regexes once outside the record loop
     const tokenScanner = new RegExp(
          `\\[[^\\]]*\\]|[\\p{L}]+(?:\\[${letter}\\d+\\])?|[^\\p{L}\\[]+`,
          'gu'
     );
     const duplicateTagRegex = new RegExp(
          `(?<![\\p{L}\\p{N}_-])([\\p{L}]+(?:\\s+[\\p{L}]+)*)\\[(${letter}\\d+)\\]([^\\p{L}\\p{N}\\s]*)`,
          'gu'
     );
     const wordTokenRegex = new RegExp(
          `[\\p{L}]+(?:\\s+[\\p{L}]+)*(?:\\[${letter}\\d+\\])?`,
          'gu'
     );

     const groupAsteriskWords = new Map();
     let changedWordsCount = 0;

     function tagVerseWithTrie(text) {
          if (trieRoot.next.size === 0) return text;

          // Collect segments: words, whitespace separators, and existing [...] tags
          const segments = text.match(tokenScanner);
          if (!segments) return text;

          // Map each word-segment index to its next word-segment index (skipping pure whitespace)
          const nextWordIndex = new Array(segments.length).fill(-1);
          let lastWordIdx = -1;
          for (let i = segments.length - 1; i >= 0; i--) {
               const seg = segments[i];
               if (/^[\p{L}]+$/u.test(seg)) {
                    nextWordIndex[i] = lastWordIdx;
                    lastWordIdx = i;
               };
          };

          const output = [];
          let i = 0;

          while (i < segments.length) {
               const seg = segments[i];

               // Existing bracketed tag or non-word punctuation/whitespace
               if (seg.startsWith('[') || !/^[\p{L}]+$/u.test(seg)) {
                    output.push(seg);
                    i++;
                    continue;
               };

               // Check boundary before first word of candidate phrase
               const prevSeg = i > 0 ? segments[i - 1] : '';
               const hasInvalidPrevBoundary = /[\p{L}\p{N}_-]$/.test(prevSeg);

               let node = trieRoot;
               let currIdx = i;
               let bestMatchEndWordIdx = -1;
               let bestWordId;

               while (currIdx !== -1) {
                    const key = normalizeWord(segments[currIdx]);
                    node = node.next.get(key);
                    if (!node) break;

                    // Check boundary after current candidate word
                    const nextSeg = currIdx + 1 < segments.length ? segments[currIdx + 1] : '';
                    const nextAfterSpace =
                         /^\s+$/.test(nextSeg) && currIdx + 2 < segments.length
                              ? segments[currIdx + 2]
                              : '';
                    const isFollowedByApostropheLetter =
                         nextSeg === "'" && /^[\p{L}]/u.test(nextAfterSpace);
                    const hasInvalidNextBoundary =
                         /^[\p{L}\p{N}_-]/.test(nextSeg) || isFollowedByApostropheLetter;

                    if (
                         node.wordId !== undefined &&
                         !hasInvalidPrevBoundary &&
                         !hasInvalidNextBoundary
                    ) {
                         bestMatchEndWordIdx = currIdx;
                         bestWordId = node.wordId;
                    };

                    currIdx = nextWordIndex[currIdx];
               };

               if (bestMatchEndWordIdx !== -1) {
                    // Emit everything from start word i through bestMatchEndWordIdx, then attach tag
                    for (let k = i; k <= bestMatchEndWordIdx; k++) {
                         output.push(segments[k]);
                    };
                    output.push(`[${letter}${bestWordId}]`);
                    i = bestMatchEndWordIdx + 1;
               } else {
                    output.push(seg);
                    i++;
               };
          };

          return output.join('');
     };

     for (const record of records) {
          if (typeof record.vt !== 'string') continue;

          const originalVt = record.vt;
          const strippedVt = originalVt.replace(stripTagRegex, '');
          const taggedVt = tagVerseWithTrie(strippedVt);

          const groupKey = `${record.bkd}-${record.cn}-${record.vn}`;
          let seenWords = groupAsteriskWords.get(groupKey);
          if (!seenWords) {
               seenWords = new Set();
               groupAsteriskWords.set(groupKey, seenWords);
          };

          duplicateTagRegex.lastIndex = 0;
          const finalVt = taggedVt.replace(
               duplicateTagRegex,
               (match, phrase, _tag, punctuation) => {
                    const key = phrase.replace(/\s+/g, ' ').toLowerCase();
                    if (seenWords.has(key)) {
                         return `${phrase}${punctuation}`;
                    };
                    seenWords.add(key);
                    return match;
               }
          );

          record.vt = finalVt;

          // Preserve exact word-change counting semantics
          wordTokenRegex.lastIndex = 0;
          duplicateTagRegex.lastIndex = 0;
          const beforeTokens = originalVt.match(wordTokenRegex) ?? [];
          const afterTokens = finalVt.match(wordTokenRegex) ?? [];
          const maxLen = Math.max(beforeTokens.length, afterTokens.length);

          for (let idx = 0; idx < maxLen; idx++) {
               if (beforeTokens[idx] !== afterTokens[idx]) {
                    changedWordsCount++;
               };
          };
     };

     console.log(`${ver} Dictionary completed! Words changed: ${changedWordsCount}`);
     return JSON.stringify(records, null, 2);
};

function setReference(rawVerses, ver) {

     const letter = 'rr';
     const regex = new RegExp(`\\[${letter}\\d+\\]`, 'g');
     rawVerses = rawVerses.replace(regex, '');

     const referencePath = './data/ZMETA/VRef.json';
     const referenceFile = fs.readFileSync(referencePath, 'utf8');
     const jsonData = JSON.parse(referenceFile);
     const records = JSON.parse(rawVerses);
     for (const item of jsonData) {

          let i = records.findIndex(rec => rec.vid === item.vid);
          const record = records[i].vt;
          records[i].vt = `${record}[${letter}${item.rid}]`;
     };
     //verseData = JSON.stringify(records, null, 2);
     console.log(`${ver} Reference completed! Verses Referenced: ${jsonData.length}`);
     return JSON.stringify(records, null, 2);
};

function xecute(ver) {

     let versePath = `data\\${ver}\\${ver}Verses.json`;
     let verseData = fs.readFileSync(versePath, 'utf8');

     let rawVerses = deleteAllBrackets(verseData, ver);
     rawVerses = setReference(rawVerses, ver);
     rawVerses = setDictionary(rawVerses, ver);
     //saveDeleted(rawVerses, ver);  // run only to save unminified files
     if (minn) { minifyVerses(rawVerses, ver); } else { minifyJson(rawVerses, ver); minn = true; };
};

console.log('Process Started..........!');
for (const item of versions) { xecute(item.ar); };
//xecute('TWF');

console.log('ALL Finished and Complete!');
console.log('**************************');
console.log('**************************');

function setDictionary(rawVerses, ver = '') {
     const letter = 'dd';
     const stripTagRegex = new RegExp(`\\[${letter}\\d+\\]`, 'g');
     const wordPath = './data/ZMETA/DWord.json';
     const jsonData = JSON.parse(fs.readFileSync(wordPath, 'utf8'));

     const wordRegex = /^[\p{L}]+$/u;
     const normalizeWord = (str) => str.toLowerCase();

     // Trie node: { next: Map<string, Node>, wordId?: number | string }
     const trieRoot = { next: new Map() };

     for (const item of jsonData) {
          const rawWord = item?.Word;
          if (typeof rawWord !== 'string') continue;

          // Split on whitespace; require every part to be a pure Unicode word
          const parts = rawWord.trim().split(/\s+/).filter(Boolean);
          if (parts.length === 0 || !parts.every((part) => wordRegex.test(part))) {
               continue;
          }

          let node = trieRoot;
          for (const part of parts) {
               const key = normalizeWord(part);
               if (!node.next.has(key)) {
                    node.next.set(key, { next: new Map() });
               }
               node = node.next.get(key);
          }

          // Preserve first WordID seen for this phrase
          if (node.wordId === undefined) {
               node.wordId = item.WordID;
          }
     }

     const records = JSON.parse(rawVerses);

     // Precompile regexes once outside the record loop
     const tokenScanner = new RegExp(
          `\\[[^\\]]*\\]|[\\p{L}]+(?:\\[${letter}\\d+\\])?|[^\\p{L}\\[]+`,
          'gu'
     );
     const taggedPhraseRegex = new RegExp(
          `(?<![\\p{L}\\p{N}_-])([\\p{L}]+(?:\\s+[\\p{L}]+)*)\\[(${letter}\\d+)\\]([^\\p{L}\\p{N}\\s]*)`,
          'gu'
     );
     const wordTokenRegex = new RegExp(
          `[\\p{L}]+(?:\\s+[\\p{L}]+)*(?:\\[${letter}\\d+\\])?`,
          'gu'
     );

     let changedWordsCount = 0;

     function isApostropheSegment(seg) {
          return /^['’]+$/u.test(seg);
     }

     function tagVerseWithTrie(text) {
          if (trieRoot.next.size === 0) return text;

          const segments = text.match(tokenScanner);
          if (!segments) return text;

          // Map each word-segment index to its next word-segment index
          const nextWordIndex = new Array(segments.length).fill(-1);
          let lastWordIdx = -1;
          for (let i = segments.length - 1; i >= 0; i--) {
               if (/^[\p{L}]+$/u.test(segments[i])) {
                    nextWordIndex[i] = lastWordIdx;
                    lastWordIdx = i;
               }
          }

          const output = [];
          let i = 0;

          while (i < segments.length) {
               const seg = segments[i];

               if (seg.startsWith('[') || !/^[\p{L}]+$/u.test(seg)) {
                    output.push(seg);
                    i++;
                    continue;
               }

               const prevSeg = i > 0 ? segments[i - 1] : '';
               const hasInvalidPrevBoundary = /[\p{L}\p{N}_-]$/.test(prevSeg);

               let node = trieRoot;
               let currIdx = i;
               let bestMatchEndWordIdx = -1;
               let bestWordId;

               while (currIdx !== -1) {
                    const key = normalizeWord(segments[currIdx]);
                    node = node.next.get(key);
                    if (!node) break;

                    // Skip if immediately followed by an apostrophe (straight or curly)
                    const nextSeg = currIdx + 1 < segments.length ? segments[currIdx + 1] : '';
                    const isFollowedByApostrophe = isApostropheSegment(nextSeg);
                    const hasInvalidNextBoundary =
                         /^[\p{L}\p{N}_-]/.test(nextSeg) || isFollowedByApostrophe;

                    if (
                         node.wordId !== undefined &&
                         !hasInvalidPrevBoundary &&
                         !hasInvalidNextBoundary
                    ) {
                         bestMatchEndWordIdx = currIdx;
                         bestWordId = node.wordId;
                    }

                    currIdx = nextWordIndex[currIdx];
               }

               if (bestMatchEndWordIdx !== -1) {
                    for (let k = i; k <= bestMatchEndWordIdx; k++) {
                         output.push(segments[k]);
                    }
                    output.push(`[${letter}${bestWordId}]`);
                    i = bestMatchEndWordIdx + 1;
               } else {
                    output.push(seg);
                    i++;
               }
          }

          return output.join('');
     }

     for (const record of records) {
          if (typeof record.vt !== 'string') continue;

          const originalVt = record.vt;
          const strippedVt = originalVt.replace(stripTagRegex, '');
          const taggedVt = tagVerseWithTrie(strippedVt);

          // Deduplicate strictly within this individual record.vt
          const seenInRecord = new Set();
          taggedPhraseRegex.lastIndex = 0;
          const finalVt = taggedVt.replace(
               taggedPhraseRegex,
               (match, phrase, _tag, punctuation) => {
                    const key = phrase.replace(/\s+/g, ' ').toLowerCase();
                    if (seenInRecord.has(key)) {
                         return `${phrase}${punctuation}`;
                    }
                    seenInRecord.add(key);
                    return match;
               }
          );

          record.vt = finalVt;

          // Preserve word-change counting semantics
          wordTokenRegex.lastIndex = 0;
          const beforeTokens = originalVt.match(wordTokenRegex) ?? [];
          const afterTokens = finalVt.match(wordTokenRegex) ?? [];
          const maxLen = Math.max(beforeTokens.length, afterTokens.length);

          for (let idx = 0; idx < maxLen; idx++) {
               if (beforeTokens[idx] !== afterTokens[idx]) {
                    changedWordsCount++;
               }
          }
     }

     console.log(`${ver} Dictionary completed! Words changed: ${changedWordsCount}`);
     return JSON.stringify(records, null, 2);
}


function setDictionaryB(rawVerses, ver = '') {
     const letter = 'dd';
     const stripTagRegex = new RegExp(`\\[${letter}\\d+\\]`, 'g');
     const wordPath = './data/ZMETA/DWord.json';
     const jsonData = JSON.parse(fs.readFileSync(wordPath, 'utf8'));

     const wordRegex = /^[\p{L}]+$/u;
     const normalizeWord = (str) => str.toLowerCase();

     // Trie node: { next: Map<string, Node>, wordId?: number | string }
     const trieRoot = { next: new Map() };

     for (const item of jsonData) {
          const rawWord = item?.Word;
          if (typeof rawWord !== 'string') continue;

          // Split on whitespace; require every part to be a pure Unicode word
          const parts = rawWord.trim().split(/\s+/).filter(Boolean);
          if (parts.length === 0 || !parts.every((part) => wordRegex.test(part))) {
               continue;
          }

          let node = trieRoot;
          for (const part of parts) {
               const key = normalizeWord(part);
               if (!node.next.has(key)) {
                    node.next.set(key, { next: new Map() });
               }
               node = node.next.get(key);
          }

          // Preserve first WordID seen for this phrase
          if (node.wordId === undefined) {
               node.wordId = item.WordID;
          }
     }

     const records = JSON.parse(rawVerses);

     // Precompile regexes once outside the record loop
     const tokenScanner = new RegExp(
          `\\[[^\\]]*\\]|[\\p{L}]+(?:\\[${letter}\\d+\\])?|[^\\p{L}\\[]+`,
          'gu'
     );
     const duplicateTagRegex = new RegExp(
          `(?<![\\p{L}\\p{N}_-])([\\p{L}]+(?:\\s+[\\p{L}]+)*)\\[(${letter}\\d+)\\]([^\\p{L}\\p{N}\\s]*)`,
          'gu'
     );
     const wordTokenRegex = new RegExp(
          `[\\p{L}]+(?:\\s+[\\p{L}]+)*(?:\\[${letter}\\d+\\])?`,
          'gu'
     );

     let changedWordsCount = 0;

     function tagVerseWithTrie(text, seenPhrases) {
          if (trieRoot.next.size === 0) return text;

          // Collect segments: words, whitespace/punctuation separators, and existing [...] tags
          const segments = text.match(tokenScanner);
          if (!segments) return text;

          // Map each word-segment index to the next word-segment index ONLY when separated purely by whitespace
          const nextWordIndex = new Array(segments.length).fill(-1);
          for (let i = 0; i < segments.length; i++) {
               if (!wordRegex.test(segments[i])) continue;
               if (
                    i + 2 < segments.length &&
                    /^\s+$/u.test(segments[i + 1]) &&
                    wordRegex.test(segments[i + 2])
               ) {
                    nextWordIndex[i] = i + 2;
               }
          }

          const output = [];
          let i = 0;

          while (i < segments.length) {
               const seg = segments[i];

               // Existing bracketed tag or non-word punctuation/whitespace
               if (seg.startsWith('[') || !wordRegex.test(seg)) {
                    output.push(seg);
                    i++;
                    continue;
               }

               // Reject if immediately preceded by a letter, number, underscore, hyphen, or punctuation
               const prevSeg = i > 0 ? segments[i - 1] : '';
               const hasInvalidPrevBoundary = /[\p{L}\p{N}_-]$|\p{P}$/u.test(prevSeg);

               let node = trieRoot;
               let currIdx = i;
               let bestMatchEndWordIdx = -1;
               let bestWordId;
               let bestPhraseKey = '';

               while (currIdx !== -1) {
                    const key = normalizeWord(segments[currIdx]);
                    node = node.next.get(key);
                    if (!node) break;

                    // Reject if immediately followed by any letter, number, underscore, hyphen, or punctuation
                    const nextSeg = currIdx + 1 < segments.length ? segments[currIdx + 1] : '';
                    const hasInvalidNextBoundary = /^[\p{L}\p{N}_-]|^\p{P}/u.test(nextSeg);

                    const phraseKey = segments
                         .slice(i, currIdx + 1)
                         .filter((s) => wordRegex.test(s))
                         .map(normalizeWord)
                         .join(' ');

                    if (
                         node.wordId !== undefined &&
                         !hasInvalidPrevBoundary &&
                         !hasInvalidNextBoundary &&
                         !seenPhrases.has(phraseKey)
                    ) {
                         bestMatchEndWordIdx = currIdx;
                         bestWordId = node.wordId;
                         bestPhraseKey = phraseKey;
                    }

                    currIdx = nextWordIndex[currIdx];
               }

               if (bestMatchEndWordIdx !== -1) {
                    seenPhrases.add(bestPhraseKey);
                    for (let k = i; k <= bestMatchEndWordIdx; k++) {
                         output.push(segments[k]);
                    }
                    output.push(`[${letter}${bestWordId}]`);
                    i = bestMatchEndWordIdx + 1;
               } else {
                    output.push(seg);
                    i++;
               }
          }

          return output.join('');
     }

     for (const record of records) {
          if (typeof record.vt !== 'string') continue;

          const originalVt = record.vt;
          const strippedVt = originalVt.replace(stripTagRegex, '');
          const seenPhrases = new Set();
          const taggedVt = tagVerseWithTrie(strippedVt, seenPhrases);

          // Safety pass: guarantee no duplicate tag for the same phrase within this record.vt
          const seenFinalPhrases = new Set();
          duplicateTagRegex.lastIndex = 0;
          const finalVt = taggedVt.replace(
               duplicateTagRegex,
               (match, phrase, _tag, punctuation) => {
                    const key = phrase.replace(/\s+/g, ' ').toLowerCase();
                    if (seenFinalPhrases.has(key)) {
                         return `${phrase}${punctuation}`;
                    }
                    seenFinalPhrases.add(key);
                    return match;
               }
          );

          record.vt = finalVt;

          // Preserve exact word-change counting semantics
          wordTokenRegex.lastIndex = 0;
          duplicateTagRegex.lastIndex = 0;
          const beforeTokens = originalVt.match(wordTokenRegex) ?? [];
          const afterTokens = finalVt.match(wordTokenRegex) ?? [];
          const maxLen = Math.max(beforeTokens.length, afterTokens.length);

          for (let idx = 0; idx < maxLen; idx++) {
               if (beforeTokens[idx] !== afterTokens[idx]) {
                    changedWordsCount++;
               }
          }
     }

     console.log(`${ver} Dictionary completed! Words changed: ${changedWordsCount}`);
     return JSON.stringify(records, null, 2);
}
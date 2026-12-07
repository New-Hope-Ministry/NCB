function setDictionary() {

     const letter = 'dd';
     const regex = new RegExp(`\\[${letter}\\d+\\]`, 'g');
     verseData = verseData.replace(regex, '');
     const wordPath = './data/ZMETA/DWord.json';
     const wordFile = fs.readFileSync(wordPath, 'utf8');
     const jsonData = JSON.parse(wordFile);

     const singleWordOnly = /^[a-zA-ZÀ-ÿ]+$/;
     const escapeRegex = (str) => str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

     // Map lowercase single words to their WordID (skipping multi-word, bracketed, or punctuated entries)
     const wordIdByLower = new Map();
     for (const item of jsonData) {
          const targetWord = item?.Word;
          if (typeof targetWord !== 'string' || !singleWordOnly.test(targetWord)) {
               continue;
          }
          const key = targetWord.toLowerCase();
          if (!wordIdByLower.has(key)) {
               wordIdByLower.set(key, item.WordID);
          };
     };

     function tagVerseOnce(verseData, letter, wordMap) {
          if (wordMap.size === 0) return verseData;

          // Longest-first reduces prefix collisions when one word starts another
          const alternation = Array.from(wordMap.keys())
               .sort((a, b) => b.length - a.length)
               .map(escapeRegex)
               .join('|');
          console.log(alternation);
          // Branch 1: existing [...] span (matched and kept as-is)
          // Branch 2: single word outside [...] not followed by 'suffix or an existing [...]
          const singlePassRegex = new RegExp(
               `\\[[^\\]]*\\]|(?<![\\w-])(?:${alternation})(?!'[a-zA-ZÀ-ÿ])(?![\\w-])(?:\\[[^\\]]*\\])?`, 'gi'
          );

          return verseData.replace(singlePassRegex, (match) => {
               // Existing [...] span or already-tagged word[...]: keep unchanged
               if (match.startsWith('[') || match.endsWith(']')) {
                    return match;
               }
               const wordId = wordMap.get(match.toLowerCase());
               return wordId !== undefined ? `${match}[${letter}${wordId}]` : match;
          });
     }

     verseData = tagVerseOnce(verseData, letter, wordIdByLower);

     const records = JSON.parse(verseData);
     // Map to track seen asterisk words for each unique combination of bkd, cn, and vn
     const groupAsteriskWords = new Map();

     records.forEach(record => {
          // Create a composite key for the matching criteria
          //const groupKey = `${record.bkd}-${record.cn}`;
          const groupKey = `${record.bkd}-${record.cn}-${record.vn}`;

          // Initialize a tracking Set for this group if it doesn't exist
          if (!groupAsteriskWords.has(groupKey)) {
               groupAsteriskWords.set(groupKey, new Set());
          };

          const seenWords = groupAsteriskWords.get(groupKey);
          const regex = new RegExp(`\\b([a-zA-ZÀ-ÿ]+)\\[([${letter}\\d]*${letter}[${letter}\\d]*)\\]([^\\w\\s]*)`, 'g');
          record.vt = record.vt.replace(regex, (match, word, bracketContent, punctuation) => {
               const lowerWord = word.toLowerCase();
               if (seenWords.has(lowerWord)) {
                    return word + punctuation;
               } else {
                    seenWords.add(lowerWord);
                    return match;
               };
          });
     });

     console.log(`${abr} Dictionary completed!`);
};


//In setDictionary() the Dword.json file contains records where the Word field contains more than one word and the regex functionality is not matching all the item.Word fields that have more than one word and it needs to include the records with multiple words in the Word field.
function setDictionary(rawVerses, ver = '') {
     const letter = 'dd';
     const stripTagRegex = new RegExp(`\\[${letter}\\d+\\]`, 'g');
     const wordPath = './data/ZMETA/DWord.json';
     const jsonData = JSON.parse(fs.readFileSync(wordPath, 'utf8'));

     const singleWordOnly = /^[\p{L}]+$/u;
     const escapeRegex = (str) => str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

     // Map lowercase single words to their first WordID
     const wordIdByLower = new Map();
     for (const item of jsonData) {
          const targetWord = item?.Word;
          if (typeof targetWord !== 'string' || !singleWordOnly.test(targetWord)) { continue; };
          const key = targetWord.toLowerCase();
          if (!wordIdByLower.has(key)) { wordIdByLower.set(key, item.WordID); };
     };

     function buildTagRegex(wordMap) {
          if (wordMap.size === 0) return null;

          // Longest-first avoids shorter words matching prefixes of longer words
          const alternation = Array.from(wordMap.keys())
               .sort((a, b) => b.length - a.length)
               .map(escapeRegex)
               .join('|');

          return new RegExp(
               `\\[[^\\]]*\\]|(?<![\\p{L}\\p{N}_-])(?:${alternation})(?!'\\p{L})(?![\\p{L}\\p{N}_-])(?:\\[[^\\]]*\\])?`,
               'giu'
          );
     };

     const tagRegex = buildTagRegex(wordIdByLower);
     const records = JSON.parse(rawVerses);

     // Track first occurrence of each tagged word per bkd-cn-vn group
     const groupAsteriskWords = new Map();
     const duplicateTagRegex = new RegExp(
          `(?<![\\p{L}\\p{N}_])([\\p{L}]+)\\[(${letter}\\d+)\\]([^\\p{L}\\p{N}\\s]*)`,
          'gu'
     );

     // Match a word optionally followed immediately by a [dd123] tag
     const wordTokenRegex = new RegExp(`[\\p{L}]+(?:\\[${letter}\\d+\\])?`, 'gu');

     let changedWordsCount = 0;

     for (const record of records) {
          if (typeof record.vt !== 'string') continue;

          const originalVt = record.vt;

          // Strip prior tags only from verse text, then apply new tags
          let verseText = originalVt.replace(stripTagRegex, '');

          if (tagRegex) {
               verseText = verseText.replace(tagRegex, (match) => {
                    if (match.startsWith('[') || match.endsWith(']')) { return match; };
                    const wordId = wordIdByLower.get(match.toLowerCase());
                    return wordId !== undefined ? `${match}[${letter}${wordId}]` : match;
               });
          };

          const groupKey = `${record.bkd}-${record.cn}-${record.vn}`;
          if (!groupAsteriskWords.has(groupKey)) {
               groupAsteriskWords.set(groupKey, new Set());
          };
          const seenWords = groupAsteriskWords.get(groupKey);

          duplicateTagRegex.lastIndex = 0;
          const finalVt = verseText.replace(duplicateTagRegex, (match, word, _tag, punctuation) => {
               const lowerWord = word.toLowerCase();
               if (seenWords.has(lowerWord)) { return `${word}${punctuation}`; };
               seenWords.add(lowerWord);
               return match;
          });

          record.vt = finalVt;

          // Count word tokens whose final text differs from the original verse text
          const beforeTokens = originalVt.match(wordTokenRegex) ?? [];
          const afterTokens = finalVt.match(wordTokenRegex) ?? [];
          const maxLen = Math.max(beforeTokens.length, afterTokens.length);

          for (let i = 0; i < maxLen; i++) {
               if (beforeTokens[i] !== afterTokens[i]) { changedWordsCount++; };
          };
     };

     console.log(`${ver} Dictionary completed! Words changed: ${changedWordsCount}`);
     return JSON.stringify(records, null, 2);
};

//I need to make sure that each record.vt field only the first instance of any matched word or multiple words is tagged without duplicates in each record.vt field. It also has to skip any matches that are followed by an apostrophe but include words that are followed by regular punctuation.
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
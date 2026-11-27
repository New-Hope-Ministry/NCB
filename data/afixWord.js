const fs = require('fs');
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

let abr = '';
let minn = false;
let versePath = '';
let verseData = null;

function setDictionary() {

     const letter = 'dd';
     const regex = new RegExp(`\\[${letter}\\d+\\]`, 'g');
     verseData = verseData.replace(regex, '');
     const wordPath = './data/ZMETA/DWord.json';
     const wordFile = fs.readFileSync(wordPath, 'utf8');
     const jsonData = JSON.parse(wordFile);

     /*
     for (const item of jsonData) {
          const targetWord = item.Word;
          // Matches the base word only if it is NOT followed by an apostrophe and a suffix
          const regex = new RegExp(`(?<![\\w-])BaseWord(?!'[a-zA-ZÀ-ÿ])(?![\\w-])`.replace('BaseWord', targetWord), 'gi');
          verseData = verseData.replace(regex, (match) => `${match}[${letter}${item.WordID}]`);
     };*/
/*
const singleWordOnly = /^[a-zA-ZÀ-ÿ]+$/;
for (const item of jsonData) {
  const targetWord = item.Word;
  if (!singleWordOnly.test(targetWord)) continue;

  const escapedWord = targetWord.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  // Matches the base word only if it is NOT followed by an apostrophe and a suffix
  const regex = new RegExp(
    `(?<![\\w-])${escapedWord}(?!'[a-zA-ZÀ-ÿ])(?![\\w-])`,
    'gi'
  );

  verseData = verseData.replace(regex, (match) => `${match}[${letter}${item.WordID}]`);
}*/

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

  // Branch 1: existing [...] span (matched and kept as-is)
  // Branch 2: single word outside [...] not followed by 'suffix or an existing [...]
  const singlePassRegex = new RegExp(
    `\\[[^\\]]*\\]|(?<![\\w-])(?:${alternation})(?!'[a-zA-ZÀ-ÿ])(?![\\w-])(?:\\[[^\\]]*\\])?`,
    'gi'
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
     /*if (abr === 'AKV') {
          const nestedBracketRegex = /\[([^\[\]]+)\[([^\[\]]+)\]\]/g;
          verseData = verseData.replace(nestedBracketRegex, '[$1][$2]');
     };*/
     console.log(`${abr} Dictionary completed!`);
};

function setReference() {

     const letter = 'rr';
     const regex = new RegExp(`\\[${letter}\\d+\\]`, 'g');
     verseData = verseData.replace(regex, '');

     const referencePath = './data/ZMETA/VRef.json';
     const referenceFile = fs.readFileSync(referencePath, 'utf8');
     const jsonData = JSON.parse(referenceFile);
     const records = JSON.parse(verseData);
     for (const item of jsonData) {

          let i = records.findIndex(rec => rec.vid === item.vid);
          const record = records[i].vt;
          records[i].vt = `${record}[${letter}${item.rid}]`;
     };
     verseData = JSON.stringify(records, null, 2)
     console.log(`${abr} Reference completed!`);
};

function deleteAllBrackets() {

     //This deletes any letter prefix
     const regex = /\[[a-zA-ZÀ-ÿ]+\d+\]/g;
     verseData = verseData.replace(regex, '');
     console.log(`${abr} Brackets Deleted!`);
};

function minifyJson() {

     let jsonData = JSON.parse(verseData);
     var minFilePath = `data\\${abr}\\${abr}Verses.json`;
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

     console.log(`${abr} All Files Minified!`);
     console.log('...');
};

function minifyVerses() {

     let jsonData = JSON.parse(verseData);
     var minFilePath = `data\\${abr}\\${abr}Verses.json`;
     fs.writeFileSync(minFilePath, JSON.stringify(jsonData));
     console.log(`${abr} Files Minified!`);
     console.log('...');
};

function run(ver) {

     abr = ver;
     versePath = `data\\${abr}\\${abr}Verses.json`;
     verseData = fs.readFileSync(versePath, 'utf8');

     deleteAllBrackets();
     setReference();
     setDictionary();
     if (minn) { minifyVerses(); } else { minifyJson(); minn = true; };
};

console.log('Started..................!');
for (const item of versions) { run(item.ar); };
//run('AKV');

console.log('ALL Finished and Complete!');
console.log('**************************');
console.log('**************************');
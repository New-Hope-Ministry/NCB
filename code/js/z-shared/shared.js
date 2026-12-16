/*******************************/
// Golbal Variables
const dateEdited = '12-15-2026';
const copyrighted = '2018-2026';
const goHome = 'https://thearkbible.com';
const isLive = false;

var localVoices = [];
var verses = [];
var definitions = null;
var references = null;

// Default Value Definitions!
//? The default values are used when resetting the Ark to its initial state
/*The default activeVersionID is 'id-version8', which is the Twenty-First Century Version.
The default activeBookID is 'id-book1', which is Genesis.
The default activeChapterID is 'id-chapter1', which is the first chapter from the book of the activeBookID.
The default setTheme is '0', which is the light theme.
The default activeFontSize is 1.06*/
// End of Default Value Definitions!

// Keep the defaults here!
const defaultBookID = `id-book1`;
const defaultChapterID = `id-chapter1`;
const defaultDayID = `id-day1`;
const defaultFontSize = 1.06;
const defaultHighVersion = 8;
const defaultVersionID = `id-version${defaultHighVersion}`; // Version Defaults: KJV = 8, TWF = 11
const defaultCompVrsnID = `id-versionA1`; // Compare Version Defaults: AKJ = 1, TWF = 11
// End of Keep the defaults here!

var bookSort = false;
var boxesLoaded = false;
var boxesAreOpen = false;
var citationsOn = 1;
var citationsOpen = true;
var dictionaryOn = 1;
var fetchPrefix = '';
var inst = null;
var isTWF = true;
var pageTitle = null;
var paragraphLayoutDefault = 0;
var redLetterDefault = 0;
var referencesOn = 1;
var rotateTheme = true;
var savedLocal = false;
var setRedLetter = 0;
var setTheme = '0';

var activeBookID = null;
var activeChapterID = null;
var activeFontSizeCount = 0;
var activeFontSize = defaultFontSize;
var activeVersionID = null;
var activeCompVrsnID = null;

var pastSelectedBookID = null;
var pastSelectedChapterID = null;
var pastSelectedCompVrsnID = null;
var pastSelectedDayID = null;
var pastSelectedVerseID = null;
var pastSelectedVersionID = null;

var selectedVerseID = null;
var selectedVerseNumberID = null;

const oldBooks = [
     {
          "c": 50,
          "id": 1,
          "t": "Genesis"
     },
     {
          "c": 40,
          "id": 2,
          "t": "Exodus"
     },
     {
          "c": 27,
          "id": 3,
          "t": "Leviticus"
     },
     {
          "c": 36,
          "id": 4,
          "t": "Numbers"
     },
     {
          "c": 34,
          "id": 5,
          "t": "Deuteronomy"
     },
     {
          "c": 24,
          "id": 6,
          "t": "Joshua"
     },
     {
          "c": 21,
          "id": 7,
          "t": "Judges"
     },
     {
          "c": 4,
          "id": 8,
          "t": "Ruth"
     },
     {
          "c": 31,
          "id": 9,
          "t": "1 Samuel"
     },
     {
          "c": 24,
          "id": 10,
          "t": "2 Samuel"
     },
     {
          "c": 22,
          "id": 11,
          "t": "1 Kings"
     },
     {
          "c": 25,
          "id": 12,
          "t": "2 Kings"
     },
     {
          "c": 29,
          "id": 13,
          "t": "1 Chronicles"
     },
     {
          "c": 36,
          "id": 14,
          "t": "2 Chronicles"
     },
     {
          "c": 10,
          "id": 15,
          "t": "Ezra"
     },
     {
          "c": 13,
          "id": 16,
          "t": "Nehemiah"
     },
     {
          "c": 10,
          "id": 17,
          "t": "Esther"
     },
     {
          "c": 42,
          "id": 18,
          "t": "Job"
     },
     {
          "c": 150,
          "id": 19,
          "t": "Psalms"
     },
     {
          "c": 31,
          "id": 20,
          "t": "Proverbs"
     },
     {
          "c": 12,
          "id": 21,
          "t": "Ecclesiastes"
     },
     {
          "c": 8,
          "id": 22,
          "t": "Song of Solomon"
     },
     {
          "c": 66,
          "id": 23,
          "t": "Isaiah"
     },
     {
          "c": 52,
          "id": 24,
          "t": "Jeremiah"
     },
     {
          "c": 5,
          "id": 25,
          "t": "Lamentations"
     },
     {
          "c": 48,
          "id": 26,
          "t": "Ezekiel"
     },
     {
          "c": 12,
          "id": 27,
          "t": "Daniel"
     },
     {
          "c": 14,
          "id": 28,
          "t": "Hosea"
     },
     {
          "c": 3,
          "id": 29,
          "t": "Joel"
     },
     {
          "c": 9,
          "id": 30,
          "t": "Amos"
     },
     {
          "c": 1,
          "id": 31,
          "t": "Obadiah"
     },
     {
          "c": 4,
          "id": 32,
          "t": "Jonah"
     },
     {
          "c": 7,
          "id": 33,
          "t": "Micah"
     },
     {
          "c": 3,
          "id": 34,
          "t": "Nahum"
     },
     {
          "c": 3,
          "id": 35,
          "t": "Habakkuk"
     },
     {
          "c": 3,
          "id": 36,
          "t": "Zephaniah"
     },
     {
          "c": 2,
          "id": 37,
          "t": "Haggai"
     },
     {
          "c": 14,
          "id": 38,
          "t": "Zechariah"
     },
     {
          "c": 4,
          "id": 39,
          "t": "Malachi"
     }
];
const newBooks = [
     {
          "c": 28,
          "id": 40,
          "t": "Matthew"
     },
     {
          "c": 16,
          "id": 41,
          "t": "Mark"
     },
     {
          "c": 24,
          "id": 42,
          "t": "Luke"
     },
     {
          "c": 21,
          "id": 43,
          "t": "John"
     },
     {
          "c": 28,
          "id": 44,
          "t": "Acts"
     },
     {
          "c": 16,
          "id": 45,
          "t": "Romans"
     },
     {
          "c": 16,
          "id": 46,
          "t": "1 Corinthians"
     },
     {
          "c": 13,
          "id": 47,
          "t": "2 Corinthians"
     },
     {
          "c": 6,
          "id": 48,
          "t": "Galatians"
     },
     {
          "c": 6,
          "id": 49,
          "t": "Ephesians"
     },
     {
          "c": 4,
          "id": 50,
          "t": "Philippians"
     },
     {
          "c": 4,
          "id": 51,
          "t": "Colossians"
     },
     {
          "c": 5,
          "id": 52,
          "t": "1 Thessalonians"
     },
     {
          "c": 3,
          "id": 53,
          "t": "2 Thessalonians"
     },
     {
          "c": 6,
          "id": 54,
          "t": "1 Timothy"
     },
     {
          "c": 4,
          "id": 55,
          "t": "2 Timothy"
     },
     {
          "c": 3,
          "id": 56,
          "t": "Titus"
     },
     {
          "c": 1,
          "id": 57,
          "t": "Philemon"
     },
     {
          "c": 13,
          "id": 58,
          "t": "Hebrews"
     },
     {
          "c": 5,
          "id": 59,
          "t": "James"
     },
     {
          "c": 5,
          "id": 60,
          "t": "1 Peter"
     },
     {
          "c": 3,
          "id": 61,
          "t": "2 Peter"
     },
     {
          "c": 5,
          "id": 62,
          "t": "1 John"
     },
     {
          "c": 1,
          "id": 63,
          "t": "2 John"
     },
     {
          "c": 1,
          "id": 64,
          "t": "3 John"
     },
     {
          "c": 1,
          "id": 65,
          "t": "Jude"
     },
     {
          "c": 22,
          "id": 66,
          "t": "Revelation"
     }
];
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
        "id": 8,
        "t": "Twenty-First Century Version"
    }
];

// Shared Functions
function aClick(ahref) {
     if (isLive) { ahref = ahref.replace(".html", ""); };
     window.location.href = ahref;
};
function bClick(ahref) { window.location.href = ahref; };
function cClick(ahref) {
     if (isLive) { ahref = ahref.replace("index.html", goHome); };
     window.location.href = ahref;
};

async function lastChapter(e = null) {

     // Navigates the page to the previous chapter
     stopBubbles(e);
     if (!boxesLoaded) { await loadBoxes(); };
     let bkd = Number(activeBookID.slice("id-book".length));
     let cn = Number(activeChapterID.slice("id-chapter".length)) - 1;

     let loadChpts = false;
     if (cn < 1) {
          cn = 1;
          bkd--;
          if (bkd < 1) { bkd = 1; };
          let books = await getBooksVolume(bkd);
          let i = books.findIndex(rec => rec.id === bkd);
          cn = books[i].c;
          loadChpts = true;
     };
     nextLast(bkd, cn, loadChpts);
     return true;
};

async function nextChapter(e = null) {

     // Navigates the page to the next chapter
     stopBubbles(e);
     if (!boxesLoaded) { await loadBoxes(); };
     let bkd = Number(activeBookID.slice("id-book".length));
     let cn = Number(activeChapterID.slice("id-chapter".length)) + 1;
     let books = await getBooksVolume(bkd);
     let i = books.findIndex(rec => rec.id === bkd);
     chs = books[i].c;

     let loadChpts = false;
     if (cn > chs) {
          bkd++;
          cn = 1;
          if (bkd > 66) { bkd = 66; };
          loadChpts = true;
     };
     nextLast(bkd, cn, loadChpts);
     return true;
};

async function nextLast(bkd, cn, loadChpts) {

     // Called by lastChapter() and nextChapter() to change the chapter
     activeBookID = `id-book${bkd}`;
     activeChapterID = `id-chapter${cn}`;
     closeBoxes();
     if (loadChpts) { loadChapters(changeChapter) };
     getChapter();
     unHighlight();
     removeQueryParam('vh');
     selected(activeBookID, 'id-books');
     selected(activeChapterID, 'id-chapters');
     setQuerystring('bkd', bkd);
     setQuerystring('cn', cn);
     // getMenus is in shared.js, but it calls setMenu in the apps.js
     getMenus();
     document.getElementById('id-pageContainer').scrollTo({ top: 0, behavior: "instant" });
};

function changeBook(e = null) {

     // Change the active Bible book
     stopBubbles(e);
     if (e) { activeBookID = e.target.id; };
     let bkd = Number(activeBookID.slice("id-book".length));
     nextLast(bkd, 1, true);
};

function changeChapter(e = null) {

     // Change the active Bible chapter
     stopBubbles(e);
     if (e) { activeChapterID = e.target.id; };
     let bkd = Number(activeBookID.slice("id-book".length));
     let cn = Number(activeChapterID.slice("id-chapter".length));
     nextLast(bkd, cn, false);
};

async function changeVersion(e = null) {

     // Change the active Bible version
     stopBubbles(e);
     closeBoxes();

     let rec = false;
     rec = await getVersion(e);

     let activeVersion = Number(activeVersionID.slice("id-version".length));
     selected(activeVersionID, 'id-versions');
     setQuerystring('verid', activeVersion);
     unHighlight();

     /// getMenus is in shared.js, but it calls setMenu in the apps.js files
     if (rec) { rec = false; await getMenus(); };
     if (rec) { div.remove(); };
     return true;
};

async function checkID(id) {

     // Used by openBoxes() to check if the element id matches a Menu Button.
     const menuIDs = [
          'id-MenuBtn1',
          'id-MenuBtn2',
          'id-MenuBtn3',
          'id-MenuBtn4'
     ];
     if (menuIDs.includes(id)) { return false; } else { closeBoxes(); return true; };

     /*
     // Used by openBoxes() to check for exempt element ids.
     const exactIDs = [
          'id-appLinks',
          'id-appTitle',
          'id-banner',
          'id-glossary',
          'id-glossary1',
          'id-GodLovesYou',
          'id-page',
          'id-pageContainer',
          ''
     ];

     const partialIDs = [
          'id-p',
          'id-pA',
          'line',
          'id-versNumber'
     ];

     if (
          exactIDs.includes(id) ||
          partialIDs.some(part => id.includes(part))
     ) { closeBoxes(); return true; };
     return false;
     */
};

async function resetCitations(e = null) {

     stopBubbles(e);
     let ck = document.getElementById('id-dctBox');
     ck.classList.add('cs-ckdBox');
     ck.checked = true;
     dictionaryOn = 1;
     localStorage.removeItem("dictionary");

     ck = document.getElementById('id-refBox');
     ck.classList.add('cs-ckdBox');
     ck.checked = true;
     referencesOn = 1;
     localStorage.removeItem("references");
     citationsOn = 1;
     closeModal();
     getChapter();
     document.getElementById('id-pageContainer').scrollTo({ top: 0, behavior: "instant" });
};

async function saveCitations(e = null) {

     stopBubbles(e);
     let ck = document.getElementById('id-dctBox');
     localStorage.removeItem("dictionary");
     citationsOn = 0;
     dictionaryOn = 0;
     if (ck.checked) {
          dictionaryOn = 1;
          citationsOn = 1;
     };

     ck = document.getElementById('id-refBox');
     localStorage.removeItem("references");
     referencesOn = 0;
     if (ck.checked) {
          referencesOn = 1;
          citationsOn = 1;
     };
     localStorage.setItem("dictionary", dictionaryOn);
     localStorage.setItem("references", referencesOn);
     closeModal();
     getChapter();
     document.getElementById('id-pageContainer').scrollTo({ top: 0, behavior: "instant" });
};

function checkboxChecked(e = null) {

     let id;
     if (e) { e.stopPropagation(); id = e.target.id; };
     let aBox = document.getElementById(id);

     if (!aBox.checked) {
          aBox.classList.remove('cs-ckdBox');
          aBox.checked = false;
     } else {
          aBox.classList.add('cs-ckdBox');
          aBox.checked = true;
     };
};

async function openCitations(e = null) {

     let modal = document.getElementById('id-modal')
     let cit = await getModal('id-citation');

     if (citationsOpen) {

          let sp = document.createElement('span');
          sp.id = 'id-citationTitle';
          sp.textContent = 'Citations:';
          cit.appendChild(sp);

          let lbl = document.createElement('label');
          lbl.id = 'id-dctLbl';
          let ck = document.createElement('input');
          ck.addEventListener("change", checkboxChecked);
          ck.id = 'id-dctBox';
          ck.type = 'checkbox';
          lbl.appendChild(ck);
          lbl.appendChild(document.createTextNode(' Enable Dictionary'));
          sp = document.createElement('span');
          sp.classList.add('cs-citationLink');
          sp.textContent = '[d]';
          lbl.appendChild(sp);
          cit.appendChild(lbl);
          if (dictionaryOn) { ck.checked = true; ck.classList.add('cs-ckdBox');  };

          let br = document.createElement('br');
          cit.appendChild(br);

          lbl = document.createElement('label');
          lbl.id = 'id-refLbl';
          ck = document.createElement('input');
          ck.addEventListener("change", checkboxChecked);
          ck.id = 'id-refBox';
          ck.type = 'checkbox';
          lbl.appendChild(ck);
          lbl.appendChild(document.createTextNode(' Enable References'));
          sp = document.createElement('span');
          sp.classList.add('cs-citationLink');
          sp.textContent = '[r]';
          lbl.appendChild(sp);
          cit.appendChild(lbl);
          if (referencesOn) { ck.checked = true; ck.classList.add('cs-ckdBox'); };

          br = document.createElement('br');
          cit.appendChild(br);
          br = document.createElement('br');
          cit.appendChild(br);

          let btn = document.createElement('button');
          btn.id = 'id-citationBtn';
          btn.textContent = 'Save';
          btn.addEventListener("click", saveCitations);
          cit.appendChild(btn);

          btn = document.createElement('button');
          btn.id = 'id-citationBtn1';
          btn.textContent = 'Reset';
          btn.addEventListener("click", resetCitations);
          cit.appendChild(btn);

          modal.style.display = 'block';
          citationsOpen = false;
          //localStorage.setItem("citation", 0);
     } else {
          modal.style.display = 'none';
          citationsOpen = true;
          //localStorage.setItem("citation", 1);
     };
};


function closeModal() {
     document.getElementById('id-modal').style.display = 'none';
     citationsOpen = true;
};

function darkTheme() {
     let theme = document.documentElement;
     theme.style.setProperty('--headerImg', 'url("../../../images/headers/brcrystal.webp")');
     theme.style.setProperty('--aLinkColor', '#9bc1f8');
     theme.style.setProperty('--aLinkDarkColor', '#79affa');
     theme.style.setProperty('--blackText', '#dcdde4');
     theme.style.setProperty('--blueVerse', '#9bc1f8');
     theme.style.setProperty('--bodyBackground', '#3d3636');
     theme.style.setProperty('--cs-edited', '#969595ff');
     theme.style.setProperty('--darkGray', '#242323')
     theme.style.setProperty('--gradientDark', '#1a0303');
     theme.style.setProperty('--gradientLight', '#5d656e');
     theme.style.setProperty('--greenEmphasis', '#34b334');
     theme.style.setProperty('--italicEmphasis', '#f1f2f9');

     theme.style.setProperty('--lighterMaroonEmphasis', '#fa4d4d');
     theme.style.setProperty('--mainBackground', '#473e3e');
     theme.style.setProperty('--navyEmphasis', '#709cdf');
     theme.style.setProperty('--redEmphasis', '#fe1212');
     theme.style.setProperty('--searchResults', '#fa4d4d');
     theme.style.setProperty('--verseNumber', '#20c1c4');
     theme.style.setProperty('--whiteText', '#dcdde4');
};

const delay = (ms) => new Promise(res => setTimeout(res, ms));

async function fetchFile(file) {

     // Fetch non verse json files from the server

     let loader = document.getElementById("id-loader");
     loader.style.display = 'block';
     let url = `${fetchPrefix}data/ZMETA/${file}`;

     try {
          const res = await fetch(url);
          if (!res.ok) { if (loader) { loader.style.display = 'none'; }; throw new Error(res.status); };
          let file = await res.json();
          if (loader) { loader.style.display = 'none'; };
          return file;
     } catch (error) {
          switch (error.message) {
               case '500':
                    err = 'Network fetch error: 500A!';
                    break;
               case '503':
                    err = 'No internet connection error: 503A!';
                    break;
          };
          alert(error.message);
     };
     return false;
};

async function fetchVerses(idx) {

     // Fetch the Verses.json file from the server, based on which version it is
     let loader = document.getElementById("id-loader");
     loader.style.display = 'block';
     let url = `${fetchPrefix}data/${versions[idx].ar}/${versions[idx].ar}Verses.json`;
     try {
          const res = await fetch(url);
          if (!res.ok) { if (loader) { loader.style.display = 'none'; }; throw new Error(res.status); };
          let versesFetched = await res.json();
          if (versions[idx].ar === 'TWF') { isTWF = true } else { isTWF = false };
          if (loader) { loader.style.display = 'none'; };
          return versesFetched;
     } catch (error) {
          switch (error.message) {
               case '500':
                    err = 'Network fetch error: 500A!';
                    break;
               case '503':
                    err = 'No internet connection error: 503A!';
                    break;
          };
          alert(error.message);
     };
     return false;
};

function findVerse(e = null) {

     // Finds and highlights a verse on the page
     stopBubbles(e);
     closeBoxes();
     let id;
     if (e) { id = e.target.id; };
     let save = Number(id.slice("id-verse".length));
     verseHighlight(id);
     setQuerystring('vh', save);
     selected(id, 'id-verses');
};

function getBookChapterCount() {

     // Get the number of chapters for each book from the books array based on old or new testament
     let books = [];
     let id = Number(activeBookID.slice("id-book".length));
     if (id < 40) {
          books = oldBooks;
     } else { books = newBooks; };
     let idx = books.findIndex(rec => rec.id === id);
     return books[idx].c;
};

function getBookTitle(id) {

     // Get the title of the book from the books array based on old or new testament
     let books = [];
     if (id < 40) {
          books = oldBooks;
     } else { books = newBooks; };
     let idx = books.findIndex(rec => rec.id === id);
     return books[idx].t;
};

function getBooksVolume(id) {

     // Return an array of books based on whether it is old or new testament
     let books = [];
     if (id < 40) {
          books = oldBooks;
     } else { books = newBooks; };
     return books;
};

async function getChapter(A1 = '', AA = '', verses1 = null) {

     // Scoped Helper functions:
          function addLink(text, alph) {

               let str = text;
               let lnk = '';
               let regex = '';
               switch (alph) {
                    case "dd":
                         regex = /dd(\d+)/g;
                         lnk = `onclick="getDefinition(event)" class="cs-citationLink">[d]</a>`;
                         break;
                    case "rr":
                         regex = /rr(\d+)/g;
                         lnk = `onclick="getReference(event)" class="cs-citationLink">[r]</a>`;
                         break;
               };
               //const regex = /d(\d+)/g; // Note the 'g' (global) flag
               const num = [...str.matchAll(regex)].map(match => Number(match[1]));
               const x = Number(num.length);
               let i = 0;
               //console.log(str);
               while (i<x) {
                    let alnk = `<a id="${num[i]}" ${lnk}`;
                    let repl = `[${alph}${num[i]}]`;
                    str = str.replace(repl, alnk)
                    i++;
               };
               return str;
          };

          function renderVerseSpan(AA, abr, v) {
               //  Render a single verse span
               const sp = document.createElement('span');
               sp.id = `id-vers${AA}${v.vn}`;

               const num = document.createElement('span');
               num.id = `id-versNum${AA}${v.vn}`;
               num.classList.add("cs-verseNumber");
               num.textContent = `${v.vn} `;
               sp.appendChild(num);

               const text = document.createElement('span');
               text.id = `id-avers${AA}${v.vn}`;

               let vt = v.vt;
               let citationBtn = document.getElementById('id-citationSettings');
               if (citationsOn) {

                    if (vt.includes("[dd")) {
                         if (dictionaryOn) { vt = addLink(vt, 'dd'); }
                         else { //let text = vt.replace(/\[[a-zA-Z]\d+\]/g, '');
                              let txt = vt.replace(/\[dd\d*\]/g, '');
                              vt = txt;
                         };
                    };

                    if (vt.includes("[rr")) {
                         if (referencesOn) { vt = addLink(vt, 'rr');
                         } else { //let text = vt.replace(/\[[a-zA-Z]\d+\]/g, '');
                              let txt = vt.replace(/\[rr\d*\]/g, '');
                              vt = txt;
                         };
                    };

               } else {
                    let txt = vt.replace(/\[[a-zA-Z][a-zA-Z]\d+\]/g, '');
                    vt = txt;
               };
               if (citationBtn) { citationBtn.style.display = 'block'; };

               let rndr = v.jq === 1 ? JesusQuote(vt) : vt;
               if (abr === 'AKV') {
                    rndr = rndr.replace(/\[(?![a-z]{2}\d+)(?![a-z]\])([^\]]+)\]/gi, '<i class="cs-italic" >$1</i>');
               };
               text.innerHTML = rndr;
               sp.appendChild(text);
               return sp;
          };

          function JesusQuote(aVerse) {
               // Change the color the verses of the quotes of Jesus span
               switch (redLetterDefault) {
                    case 0:
                         //aVerse = aVerse.replaceAll('`', '');
                         //aVerse = aVerse.replaceAll('´', '');
                         aVerse = aVerse.replace(/[`´]/g, '');
                         break;
                    case 1:
                         //aVerse = aVerse.replaceAll('`', '<span class="cs-jqRed">');
                         //aVerse = aVerse.replaceAll('´', '</span>');
                         aVerse = aVerse.replace(/[`´]/g, m => m === '`' ? '<span class="cs-jqRed">' : '</span>' );
                         break;
                    case 2:
                         //aVerse = aVerse.replaceAll('`', '<span class="cs-jqBlue">');
                         //aVerse = aVerse.replaceAll('´', '</span>');
                         aVerse = aVerse.replace(/[`´]/g, m => m === '`' ? '<span class="cs-jqBlue">' : '</span>' );
                         break;
               };
               return aVerse;
          };
     // End of Scoped Helper functions:

     const wrkVerses = A1 === '' ? verses : verses1;
     const activeBook = Number(activeBookID.slice("id-book".length));
     const activeChapter = Number(activeChapterID.slice("id-chapter".length));

     // Find first verse of this chapter
     //let i = wrkVerses.findIndex(v => v.bkd === activeBook && v.cn === activeChapter);
     let i = chapterIDX[activeBook]?.[activeChapter] ?? -1;
     if (i === -1) return false;

     // Prepare page
     removeElements(`id-page${A1}`);
     const page = document.getElementById(`id-page${A1}`);
     const h2 = document.createElement('h2');
     h2.textContent = `${getBookTitle(activeBook)} ${activeChapter}`;
     document.getElementById('id-navTitle').textContent = h2.textContent;

     let title = document.getElementById('id-title');
     let ogTitle = document.getElementById('id-ogTitle');
     if (title) {
          if (!pageTitle) { pageTitle = title.textContent; };
          const newTitle = `${pageTitle} - ${h2.textContent}`;
          title.textContent = newTitle;
          document.title = newTitle;
          if (ogTitle) { ogTitle.setAttribute('content', newTitle); };
     };

     if (isTWF) {
          const sp2 = document.createElement('span');
          sp2.classList.add('cs-edited');
          sp2.textContent = ` TWF - Last Edited: ${dateEdited}`;
          h2.appendChild(sp2);
     }

     page.appendChild(h2);

     let verseCount = 0;
     const x = wrkVerses.length;

     let verid;
     if(A1 === '') { verid = Number(activeVersionID.slice('id-version'.length));
          } else { verid = Number(activeCompVrsnID.slice('id-versionA'.length)); };
     let abr = getVersionsABR(verid);

     // Main loop: iterate through verses in this chapter
     while (i < x && wrkVerses[i].bkd === activeBook && wrkVerses[i].cn === activeChapter) {

          const p = document.createElement('p');
          p.id = `id-p${wrkVerses[i].vid}`;
          const pn = wrkVerses[i].pn;
          let newParagraph = false;

          if (pn > 0 && paragraphLayoutDefault) {
               // Paragraph mode
               while (i < x && wrkVerses[i].bkd === activeBook && wrkVerses[i].cn === activeChapter && wrkVerses[i].pn === pn) {

                    const v = wrkVerses[i];
                    if (newParagraph) {
                         const pad = document.createElement('span');
                         pad.classList.add("cs-versePadding");
                         p.appendChild(pad);
                    }
                    newParagraph = true;
                    let sp = renderVerseSpan(AA, abr, v);
                    sp.classList.add("cs-verseText");
                    p.appendChild(sp);
                    i++;
                    verseCount++;
               };
          } else {
               // Single-verse mode
               const v = wrkVerses[i];
               p.classList.add("cs-singleVerse");
               p.appendChild(renderVerseSpan(AA, abr, v));
               i++;
               verseCount++;
          };

          page.appendChild(p);
     };

     // Load verse list if needed
     const aVersesBox = document.getElementById('id-versesBox');
     if (aVersesBox) loadVerses(findVerse, verseCount);

     // Navigation visibility
     const btmLastLine = document.getElementById(`id-navLastChapter`);
     if (btmLastLine) { btmLastLine.style.visibility = (activeBook === 1 && activeChapter === 1) ? 'hidden' : 'visible'; };
     const btmNextLine = document.getElementById(`id-navNextChapter`);
     if (btmNextLine) { btmNextLine.style.visibility = (activeBook === 66 && activeChapter === 22) ? 'hidden' : 'visible'; }

     setFontSize();
     return true;
};

async function getModal(id) {

     removeElements(`id-modal`);
     let def = document.createElement(id);
     def.id = id;
     def.addEventListener('click', function (event) { event.stopPropagation(); });
     document.getElementById('id-modal').appendChild(def);

     return def;
};

async function getDefinition(e) {

     stopBubbles(e);
     let id;
     if (e) { id = Number(e.target.id); };

     let def = await getModal('id-citation');
     if (!definitions) { definitions = await fetchFile('Def.json');}
     const x = Number(definitions.length);
     let i = definitions.findIndex(d => d.wid === id);
     if (i === -1) return false;

     let sp = document.createElement('span');
     sp.id = 'id-citationTitle';
     sp.textContent = `${definitions[i].w}:`;
     def.appendChild(sp);

     let wid =  definitions[i].wid;
     let z = 0;
     while (i < x && definitions[i].wid === wid) {

          sp = document.createElement('span');
          sp.classList.add('cs-citationLine');
          if (z>0) { sp.classList.add('cs-citationTop'); };
          z++;
          let adef = definitions[i].df;
          let regex = /\b([A-Z]):\s*/;
          let match = adef.match(regex);
          let pre = match ? match[0] : "";
          adef = adef.replace(pre, '');

          let sp1 = document.createElement('span');
          sp1.classList.add('cs-citationPrefix');
          sp1.textContent = pre;
          sp.appendChild(sp1);
          let ita = document.createElement('i');
          ita.textContent = ` ${adef}`;
          sp.appendChild(ita);
          def.appendChild(sp);
          let br = document.createElement('br');
          def.appendChild(br);
          i++
     };

     let btn = document.createElement('button');
     btn.id = 'id-citationBtn';
     btn.textContent = '⚔️';
     btn.addEventListener("click", closeModal);
     def.appendChild(btn);
     document.getElementById('id-modal').style.display = 'block';

};

async function getDesignDefaults() {

     activeFontSize = localStorage.getItem("activeFontSize");
     if (!activeFontSize) { activeFontSize = 1.06; } else { activeFontSize = Number(activeFontSize); };
     activeFontSizeCount = localStorage.getItem("activeFontSizeCount");
     if (!activeFontSizeCount) { activeFontSizeCount = 0; } else { activeFontSizeCount = Number(activeFontSizeCount); };
     inst = localStorage.getItem('installed');
     let ltr = localStorage.getItem('redLetter');
     if (ltr) { redLetterDefault = Number(ltr); setRedLetter = Number(ltr); };
     paragraphLayoutDefault = localStorage.getItem("paragraphLayout");
     if (!paragraphLayoutDefault) { paragraphLayoutDefault = 0; }
     else { paragraphLayoutDefault = Number(paragraphLayoutDefault); };
     let svd = localStorage.getItem('savedLocal');
     if (svd) { savedLocal = svd; };
     setTheme = localStorage.getItem("setTheme");

     //The following turns citations on and off
     let dct = localStorage.getItem('dictionary');
     if (dct !== null) { dictionaryOn = Number(dct); };
     let ref = localStorage.getItem('references');
     if (ref !== null) { referencesOn = Number(ref); };
     if (dictionaryOn || referencesOn) { citationsOn = 1; } else { citationsOn = 0; };
     return true;
};

async function getMenus() {

     // getMenus is in shared.js, but it calls setMenu in each app.js files
     const indices = [1, 2, 3, 4];
     for (const i of indices) {

          const mnuBtn = document.getElementById(`id-MenuBtn${i}`);
          if (!mnuBtn) continue;
          const val = setMenu(`id-MenuBtn${i}`);
          mnuBtn.textContent = `${val}`;
     };
     return true;
};

async function getReference(e) {

     stopBubbles(e);
     let id;
     if (e) { id = Number(e.target.id); };
     //let ref = document.getElementById('id-citation');
     //removeElements(`id-citation`);
     let ref = await getModal('id-citation');

     if (!references) { references = await fetchFile('Ref.json');}
     const x = Number(references.length);
     let i = references.findIndex(r => r.rid === id);
     if (i === -1) return false;

     let sp = document.createElement('span');
     sp.id = 'id-citationTitle';
     sp.textContent = `${references[i].vt} References:`;
     ref.appendChild(sp);

     let vid =  references[i].vid;
     const regex = /\[[a-zA-ZÀ-ÿ]+\d+\]/g;

     while (i < x && references[i].vid === vid) {

          sp = document.createElement('span');
          sp.classList.add('cs-citationLine');

          let span = document.createElement('span');
          span.classList.add('cs-citationPrefix');
          let refer = references[i].vr
          span.textContent = refer;
          sp.appendChild(span);
          let ita = document.createElement('i');
          //let z = verses.findIndex(v => v.vid === references[i].vrid);
          let z = references[i].vrid - 1;
          let avers = verses[z].vt.replace(regex, '');
          if (refer.includes('-')) {
               const match = refer.match(/:(\d+)-(\d+)/);
               let num1 = Number(match[1]);
               let num2 = Number(match[2]);
               let c = z;
               let d = (num2 - num1);
               d = d + z + 1;
               let vers = ` - ${avers}`;
               c++;
               num1++;
               while(c<d) {
                    avers = verses[c].vt.replace(regex, '');
                    vers += ` ${num1}: ${avers}`;
                    c++;
                    num1++;
               };
               ita.textContent = vers;
          } else {
               ita.textContent = ` - ${avers}`;
          };

          sp.appendChild(ita);
          ref.appendChild(sp);
          let br = document.createElement('br');
          ref.appendChild(br);
          i++
     };

     let br = document.createElement('br');
     ref.appendChild(br);

     let btn = document.createElement('button');
     btn.id = 'id-citationBtn';
     btn.textContent = '⚔️';
     btn.addEventListener("click", closeModal);
     ref.appendChild(btn);

     br = document.createElement('br');
     ref.appendChild(br);
     br = document.createElement('br');
     ref.appendChild(br);
     document.getElementById('id-modal').style.display = 'block';
};

async function getVersion(e = null) {

     let id = null;
     let activeVersion = null;

     if (e) { id = e.target.id; activeVersionID = id; };
     if (!id || id === 'id-resetDefaults') { id = activeVersionID; };

     activeVersion = Number(id.slice('id-version'.length));
     //let idx = versions.findIndex(rec => rec.id === activeVersion);
     let idx = activeVersion - 1;
     let hdl = document.getElementById('id-headline');
     if (hdl) { hdl.textContent = `${versions[idx].t}` };
     verses = await fetchVerses(idx);

     let holdSelectedVerseID = selectedVerseID;
     await getChapter();
     selectedVerseID = holdSelectedVerseID;
     if (selectedVerseID) { verseHighlight(selectedVerseID); };

     let redLetter = document.getElementById('id-redLetter');
     if (redLetter) {
          redLetter.style.display = 'block';
          if (redLetterDefault === 0) { redLetter.textContent = 'Red Letter';
          } else if (redLetterDefault === 1) { redLetter.textContent = 'Blue Letter';
          } else if (redLetterDefault === 2) { redLetter.textContent = 'Black Letter'; };
     };

     let paragraphLayout = document.getElementById('id-paragraphLayout');
     if (paragraphLayout) {
          if (verses[0].pn > 0) { paragraphLayout.style.display = 'block';
          } else { paragraphLayout.style.display = 'none'; };
     };
     boxesAreOpen = false;
     return true;
};

function getVersionsABR(vrsn) {

     //let vdx = versions.findIndex(rec => rec.id === vrsn);
     let vdx = vrsn - 1;
     return versions[vdx].ar;
};

function isNumeric(value) { return !isNaN(value) && !isNaN(parseFloat(value)); };

function lightTheme() {
     let theme = document.documentElement;
     theme.style.setProperty('--headerImg', 'url("../../../images/headers/crystal.webp")');
     theme.style.setProperty('--aLinkColor', '#bed8fe');
     theme.style.setProperty('--aLinkDarkColor', 'navy');
     theme.style.setProperty('--blackText', '#3a3939');
     theme.style.setProperty('--bodyBackground', '#f3f3f3');
     theme.style.setProperty('--cs-edited', '#545353');
     theme.style.setProperty('--darkGray', '#545353');
     theme.style.setProperty('--gradientLight', '#0e4194');
     theme.style.setProperty('--gradientDark', '#102952');
     theme.style.setProperty('--greenEmphasis', '#045004');
     theme.style.setProperty('--italicEmphasis', '#545353');

     theme.style.setProperty('--lighterMaroonEmphasis', '#ba0e0e');
     theme.style.setProperty('--mainBackground', 'white');
     theme.style.setProperty('--navyEmphasis', 'navy');
     theme.style.setProperty('--redEmphasis', '#7f0000');
     theme.style.setProperty('--searchResults', '#ba0e0e');
     theme.style.setProperty('--verseNumber', '#0909a9');
     theme.style.setProperty('--whiteText', 'white');
};

function paragraphLayout() {

     if (paragraphLayoutDefault) {
          document.getElementById('id-paragraphLayout').textContent = 'Paragraph Layout';
          paragraphLayoutDefault = 0;
          localStorage.removeItem("paragraphLayout");
     } else {
          document.getElementById('id-paragraphLayout').textContent = 'Line Layout';
          paragraphLayoutDefault = 1;
     };
     getChapter();
     localStorage.setItem("paragraphLayout", paragraphLayoutDefault);
};

async function printSection(sectionId) {

     const section = document.getElementById(sectionId);
     if (!section) return;
     let iframe = document.getElementById('print-iframe');
     if (!iframe) {
          iframe = document.createElement('iframe');
          iframe.id = 'print-iframe';
          Object.assign(iframe.style, {
               position: 'absolute',
               width: '0',
               height: '0',
               border: 'none',
               visibility: 'hidden'
          });
          document.body.appendChild(iframe);
     };

     const doc = iframe.contentWindow.document;
     doc.open();
     doc.write('<!DOCTYPE html><html><head></head><body></body></html>');
     doc.close();

     const stylePromises = [];
     const links = document.querySelectorAll('link[rel="stylesheet"], style');

     for (const link of links) {
          const clone = link.cloneNode(true);
          if (clone.tagName === 'LINK') {
               stylePromises.push(new Promise((resolve) => {
                    clone.onload = resolve;
                    clone.onerror = resolve; // Continue even if one style fails
               }));
          }
          doc.head.appendChild(clone);
     };

     const clonedContent = section.cloneNode(true);
     clonedContent.querySelectorAll('a').forEach(a => a.remove());
     doc.body.appendChild(clonedContent);

     await Promise.all(stylePromises);
     await delay(100);
     iframe.contentWindow.dispatchEvent(new Event('resize'));
     await delay(150);

     iframe.contentWindow.focus();
     iframe.contentWindow.print();
     iframe.contentWindow.onafterprint = () => { iframe.remove(); };
};

function redLetter() {

     setRedLetter++;
     if (setRedLetter > 2) { setRedLetter = 0 };
     redLetterDefault = setRedLetter;

     if (redLetterDefault === 0) {
          document.getElementById('id-redLetter').textContent = 'Red Letter';
     } else if (redLetterDefault === 1) {
          document.getElementById('id-redLetter').textContent = 'Blue Letter';
          redLetterDefault = 1;
     } else if (redLetterDefault === 2) {
          document.getElementById('id-redLetter').textContent = 'Black Letter';
          redLetterDefault = 2;
     };
     getChapter();
     localStorage.setItem("redLetter", redLetterDefault);
};

function removeAllQueries() {
     const cleanUrl = window.location.origin + window.location.pathname;
     window.history.replaceState({}, document.title, cleanUrl);
};

function removeElements(id) {

     let target = document.getElementById(id);
     if (target) {
          while (target.firstChild) {
               target.removeChild(target.firstChild);
          };
     };
};

function removeQueryParam(param) {
     var url = new URL(window.location.href);
     url.searchParams.delete(param);
     window.history.replaceState({}, '', url);
};

async function setFontSize() {
     const allP = document.querySelectorAll('p');
     for (const ps of allP) {
          if (ps.id !== 'id-endLine') { ps.style.fontSize = `${activeFontSize}rem`; };
     };
};

function setQuerystring(key, value) {

     let url = new URL(window.location);
     let params = new URLSearchParams(url.search);

     url.searchParams.set(key, value);
     if (params.has(key)) {
          window.history.replaceState({}, '', url);
     } else {
          window.history.pushState({}, '', url);
     };
};

async function stopBubbles(e = null) {

     if (e) {
          e.preventDefault();
          e.stopPropagation();
          e.stopImmediatePropagation();
          return true;
     } else {
          return false;
     };
};

function toggleTheme() {
     let theme = document.getElementById("id-themeBtn");
     if (theme) { theme.classList.toggle("cs-darkTheme"); };
     if (theme) { theme.textContent = theme.classList.contains("cs-darkTheme") ? "🌙" : "☀️"; };
};

function unHighlight(e = null) {

     stopBubbles(e);
     selected('id-verse0', 'id-verses');
     removeQueryParam('vh');

     let title = document.getElementById('id-title');
     if (title) {
          const aString = title.textContent;
          const modifiedString = aString.replace(/:\d+$/, "");
          title.textContent = modifiedString;
          title = document.getElementById('id-ogTitle');
          title.content = modifiedString;
     };

     let btn = document.getElementById('id-MenuBtn4');
     if (btn) { if (btn.dataset.type === 'vh1') { btn.textContent = '1'; }; };
     if (selectedVerseNumberID) {
          let sel = document.getElementById(selectedVerseNumberID);
          if (sel) { sel.parentElement.classList.remove('cs-highlight'); };
     };
     selectedVerseNumberID = null;
     selectedVerseID = null;
     pastSelectedVerseID = null;
};

function verseHighlight(id) {

     let vh = document.getElementById(id).textContent;
     document.getElementById('id-MenuBtn4').textContent = vh;

     let title = document.getElementById('id-title');
     if (title) {
          const originalString = title.textContent;
          const modifiedString = `${originalString.replace(/:\d+$/, "")}:${vh}`;
          title.textContent = modifiedString;
          title = document.getElementById('id-ogTitle');
          title.content = modifiedString;
     };

     if (selectedVerseNumberID) { document.getElementById(selectedVerseNumberID).parentElement.classList.remove('cs-highlight'); };
     selectedVerseNumberID = `id-versNum${vh}`;
     const spa = document.getElementById(selectedVerseNumberID).parentElement;
     spa.classList.add('cs-highlight');

     const selection = window.getSelection();
     const range = document.createRange();
     range.selectNodeContents(spa);
     selection.removeAllRanges();
     selection.addRange(range);
     spa.scrollIntoView({ block: 'center' });
};

const chapterIDX = [null,[null,0,31,56,80,106,138,160,184,206,235,267,299,319,337,361,382,398,425,458,496,514,548,572,592,659,693,728,774,796,831,874,929,961,981,1012,1041,1084,1120,1150,1173,1196,1253,1291,1325,1359,1387,1421,1452,1474,1507],[null,1533,1555,1580,1602,1633,1656,1686,1711,1743,1778,1807,1817,1868,1890,1921,1948,1984,2000,2027,2052,2078,2114,2145,2178,2196,2236,2273,2294,2337,2383,2421,2439,2474,2497,2532,2567,2605,2634,2665,2708],[null,2746,2763,2779,2796,2831,2850,2880,2918,2954,2978,2998,3045,3053,3112,3169,3202,3236,3252,3282,3319,3346,3370,3403,3447,3470,3525,3571],[null,3605,3659,3693,3744,3793,3824,3851,3940,3966,3989,4025,4060,4076,4109,4154,4195,4245,4258,4290,4312,4341,4376,4417,4447,4472,4490,4555,4578,4609,4649,4665,4719,4761,4817,4846,4880],[null,4893,4939,4976,5005,5054,5087,5112,5138,5158,5187,5209,5241,5273,5291,5320,5343,5365,5385,5407,5428,5448,5471,5501,5526,5548,5567,5586,5612,5680,5709,5729,5759,5811,5840],[null,5852,5870,5894,5911,5935,5950,5977,6003,6038,6065,6108,6131,6155,6188,6203,6266,6276,6294,6322,6373,6382,6427,6461,6477],[null,6510,6546,6569,6600,6624,6655,6695,6720,6755,6812,6830,6870,6885,6910,6930,6950,6981,6994,7025,7055,7103],[null,7128,7150,7173,7191],[null,7213,7241,7277,7298,7320,7332,7353,7370,7392,7419,7446,7461,7486,7509,7561,7596,7619,7677,7707,7731,7773,7788,7811,7840,7862,7906,7931,7943,7968,7979,8010],[null,8023,8050,8082,8121,8133,8158,8181,8210,8228,8241,8260,8287,8318,8357,8390,8427,8450,8479,8512,8555,8581,8603,8654,8693],[null,8718,8771,8817,8845,8879,8897,8935,8986,9052,9080,9109,9152,9185,9219,9250,9284,9318,9342,9388,9409,9452,9481],[null,9534,9552,9577,9604,9648,9675,9708,9728,9757,9794,9830,9851,9872,9897,9926,9964,9984,10025,10062,10099,10120,10146,10166,10203,10223],[null,10253,10307,10362,10386,10429,10455,10536,10576,10616,10660,10674,10721,10761,10775,10792,10821,10864,10891,10908,10927,10935,10965,10984,11016,11047,11078,11110,11144,11165],[null,11195,11212,11230,11247,11269,11283,11325,11347,11365,11396,11415,11438,11454,11476,11491,11510,11524,11543,11577,11588,11625,11645,11657,11678,11705,11733,11756,11765,11792,11828,11855,11876,11909,11934,11967,11994],[null,12017,12028,12098,12111,12135,12152,12174,12202,12238,12253],[null,12297,12308,12328,12360,12383,12402,12421,12494,12512,12550,12589,12625,12672],[null,12703,12725,12748,12763,12780,12794,12808,12818,12835,12867],[null,12870,12892,12905,12931,12952,12979,13009,13030,13052,13087,13109,13129,13154,13182,13204,13239,13261,13277,13298,13327,13356,13390,13420,13437,13462,13468,13482,13505,13533,13558,13589,13629,13651,13684,13721,13737,13770,13794,13835,13865,13889,13923],[null,13940,13946,13958,13966,13974,13986,13996,14013,14022,14042,14060,14067,14075,14081,14088,14093,14104,14119,14169,14183,14192,14205,14236,14242,14252,14274,14286,14300,14309,14320,14332,14356,14367,14389,14411,14439,14451,14491,14513,14526,14543,14556,14567,14572,14598,14615,14626,14635,14649,14669,14692,14711,14720,14726,14733,14756,14769,14780,14791,14808,14820,14828,14840,14851,14861,14874,14894,14901,14936,14972,14977,15001,15021,15049,15072,15082,15094,15114,15186,15199,15218,15234,15242,15260,15272,15285,15302,15309,15327,15379,15396,15412,15427,15432,15455,15466,15479,15491,15500,15509,15514,15522,15550,15572,15607,15652,15700,15743,15756,15787,15794,15804,15814,15823,15831,15849,15868,15870,15899,16075,16082,16090,16099,16103,16111,16116,16122,16127,16133,16141,16149,16152,16170,16173,16176,16197,16223,16232,16240,16264,16277,16287,16294,16306,16321,16342,16352,16372,16386,16395],[null,16401,16434,16456,16491,16518,16541,16576,16603,16639,16657,16689,16720,16748,16773,16808,16841,16874,16902,16926,16955,16985,17016,17045,17080,17114,17142,17170,17197,17225,17252,17285],[null,17316,17334,17360,17382,17398,17418,17430,17459,17476,17494,17514,17524],[null,17538,17555,17572,17583,17599,17615,17628,17641],[null,17655,17686,17708,17734,17740,17770,17783,17808,17830,17851,17885,17901,17907,17929,17961,17970,17984,17998,18005,18030,18036,18053,18078,18096,18119,18131,18152,18165,18194,18218,18251,18260,18280,18304,18321,18331,18353,18391,18413,18421,18452,18481,18506,18534,18562,18587,18600,18615,18637,18663,18674,18697,18712,18724,18741,18754,18766,18787,18801,18822,18844,18855,18867,18886,18898,18923],[null,18947,18966,19003,19028,19059,19090,19120,19154,19176,19202,19227,19250,19267,19294,19316,19337,19358,19385,19408,19423,19441,19455,19485,19525,19535,19573,19597,19619,19636,19668,19692,19732,19776,19802,19824,19843,19875,19896,19924,19942,19958,19976,19998,20011,20041,20046,20074,20081,20128,20167,20213,20277],[null,20311,20333,20355,20421,20443],[null,20465,20493,20503,20530,20547,20564,20578,20605,20623,20634,20656,20681,20709,20732,20755,20763,20826,20850,20882,20896,20945,20977,21008,21057,21084,21101,21122,21158,21184,21205,21231,21249,21281,21314,21345,21360,21398,21426,21449,21478,21527,21553,21573,21600,21631,21656,21680,21703],[null,21738,21759,21808,21838,21875,21906,21934,21962,21989,22016,22037,22082],[null,22095,22106,22129,22134,22153,22168,22179,22195,22209,22226,22241,22253,22267,22283],[null,22292,22312,22344],[null,22365,22380,22396,22411,22424,22451,22465,22482,22496],[null,22511],[null,22532,22549,22559,22569],[null,22580,22596,22609,22621,22634,22649,22665],[null,22685,22700,22713],[null,22732,22749,22769],[null,22788,22806,22821],[null,22841,22856],[null,22879,22900,22913,22923,22937,22948,22963,22977,23000,23017,23029,23046,23060,23069],[null,23090,23104,23121,23139],[null,23145,23170,23193,23210,23235,23283,23317,23346,23380,23418,23460,23490,23540,23598,23634,23673,23701,23728,23763,23793,23827,23873,23919,23958,24009,24055,24130,24196],[null,24216,24261,24289,24324,24365,24408,24464,24501,24539,24589,24641,24674,24718,24755,24827,24874],[null,24894,24974,25026,25064,25108,25147,25196,25246,25302,25364,25406,25460,25519,25554,25589,25621,25652,25689,25732,25780,25827,25865,25936,25992],[null,26045,26096,26121,26157,26211,26258,26329,26382,26441,26482,26524,26581,26631,26669,26700,26727,26760,26786,26826,26868,26899],[null,26924,26950,26997,27023,27060,27102,27117,27177,27217,27260,27308,27338,27363,27415,27443,27484,27524,27558,27586,27627,27665,27705,27735,27770,27797,27824,27856,27900],[null,27931,27963,27992,28023,28048,28069,28092,28117,28156,28189,28210,28246,28267,28281,28304,28337],[null,28364,28395,28411,28434,28455,28468,28488,28528,28541,28568,28601,28635,28666,28679,28719,28777],[null,28801,28825,28842,28860,28878,28899,28917,28933,28957,28972,28990,29023,29044],[null,29058,29082,29103,29132,29163,29189],[null,29207,29230,29252,29273,29305,29338],[null,29362,29392,29422,29443],[null,29466,29495,29518,29543],[null,29561,29571,29591,29604,29622],[null,29650,29662,29679],[null,29697,29717,29732,29748,29764,29789],[null,29810,29828,29854,29871],[null,29893,29909,29924],[null,29939],[null,29964,29978,29996,30015,30031,30045,30065,30093,30106,30134,30173,30213,30242],[null,30267,30294,30320,30338,30355],[null,30375,30400,30425,30447,30466],[null,30480,30501,30523],[null,30541,30551,30580,30604,30625],[null,30646],[null,30659],[null,30673],[null,30698,30718,30747,30769,30780,30794,30811,30828,30841,30862,30873,30892,30909,30927,30947,30955,30976,30994,31018,31039,31054,31081]];
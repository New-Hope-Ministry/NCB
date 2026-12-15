// DOM functions
     let domReadyPromise = (async () => {
          return new Promise(async resolve => {
               document.addEventListener("DOMContentLoaded", async () => {
                    // DOMContentLoaded event fires before page is displayed

                    fetchPrefix = '../';
                    let i = null;
                    let rec = await getDefaults();
                    if (activeVersionID) {
                         let id = Number(activeVersionID.slice("id-version".length));
                         //i = versions.findIndex(rec => rec.id === id);
                         i = id - 1;
                         document.getElementById('id-searchVersion').textContent = `${versions[i].t} - ${versions[i].ar}`;
                    };
                    if (rec) { verses = await fetchVerses(i); };
                    if (rec) { rec = false; await getMenus(); rec = true; };
                    if (rec) { searcher(); };
                    resolve();
               });
          });
     })();

     const searchBox = document.getElementById("id-searchBox");
     searchBox.addEventListener("input", function () {
          // Wait until the browser finishes the editing operation
          requestAnimationFrame(() => {
               const text = searchBox.textContent.trim();

               if (text === "") {
                    // Clear any leftover invisible content
                    searchBox.replaceChildren();

                    // Remove the q query-string parameter
                    const url = new URL(window.location.href);
                    url.searchParams.delete("q");

                    window.history.replaceState({}, "", url);
                    removeElements('id-searchResults');
                    document.getElementById('id-searchResults').focus();
                    document.getElementById('id-resultCount').textContent = '';
               };
          });
     });
     searchBox.addEventListener("paste", function (event) {
          event.preventDefault();

          const text = event.clipboardData.getData("text/plain");
          const selection = window.getSelection();
          if (!selection.rangeCount) return;
          const range = selection.getRangeAt(0);
          // Ensure the selection belongs to the search box
          if (!searchBox.contains(range.commonAncestorContainer) &&
               range.commonAncestorContainer !== searchBox) {
               return;
          }
          range.deleteContents();
          const textNode = document.createTextNode(text);
          range.insertNode(textNode);
          // Move the cursor to the end of the inserted text
          range.setStartAfter(textNode);
          range.collapse(true);

          selection.removeAllRanges();
          selection.addRange(range);
     });
// End of DOM functions

// Page Functions
     async function getDefaults() {

          const params = new URLSearchParams(window.location.search);

          let verid = params.get('verid');
          if (verid) { activeVersionID = `id-version${verid}`; };
          if (!activeVersionID) { activeVersionID = localStorage.getItem("activeVersionID"); };
          if (!activeVersionID) { activeVersionID = defaultVersionID };
          let q = params.get('q');
          if (q) { document.getElementById('id-searchBox').textContent = q; searchFocus(); };

          await getDesignDefaults();
          return true;
     };

     async function loadBoxes() {
          await loadVersions(changeSearchVersion);
          startUp();
          boxesLoaded = true;
          return true;
     };

     async function openBoxes(e = null) {

          stopBubbles(e);
          let ID = e.target.id;
          let id = null;

          if (!boxesLoaded) { await loadBoxes(); };
          let check = await checkID(ID);
          if (check) { return; };

          switch (ID) {
               case "id-MenuBtn1":
                    id = 'id-versions';
                    document.getElementById(id).style.display = 'block';
                    document.getElementById(activeVersionID).scrollIntoView({ block: 'center' });
                    break;
               default:
                    break;
          };
          if (boxesAreOpen) { closeBoxes(); } else { boxesAreOpen = true; };
     };

     function selected(id, container, reset = null) {

          let unselected = null;

          switch (container) {
               case "id-versions":
                    unselected = pastSelectedVersionID;
                    pastSelectedVersionID = id;
                    break;
               default:
                    break;
          };
          let div = document.getElementById(unselected);
          if (unselected) { if (div) { div.classList.remove('cs-bvSelected'); }; };
          let div1 = document.getElementById(id);
          if (id && !reset) { if (div1) { div1.classList.add('cs-bvSelected'); }; };
     };

     function setMenu(ID) {

          let val;
          switch (ID) {
               case "id-MenuBtn1":
                    let vrsn1 = Number(activeVersionID.slice('id-version'.length));
                    val = getVersionsABR(vrsn1);
                    break;
          };
          return val;
     };

     async function startUp() {

          let id = null;

          if (activeVersionID) {
               id = Number(activeVersionID.slice("id-version".length));
               setQuerystring('verid', id);
               selected(activeVersionID, 'id-versions');
          };
          return true;
     };
// End of Page Functions

// Simple full text search engine
     var searchIndex = null;
     const stemmer = word => word.toLowerCase();

     async function changeSearchVersion(e = null) {


          let loader = document.getElementById("id-loader");
          if (loader) { loader.style.display = 'block'; };
          stopBubbles(e);
          closeBoxes();
          activeVersionID = e.target.id;
          let idx = Number(activeVersionID.slice("id-version".length));
          //let id = versions.findIndex(rec => rec.id === idx);
          let id = idx - 1;

          verses = await fetchVerses(id);
          document.getElementById('id-searchVersion').textContent = `${versions[id].t} - ${versions[id].ar}`;
          //selected(activeVersionID, 'id-versions');
          startUp();
          // getMenus is in shared.js, but it calls setMenu in srch.js
          getMenus();
          if (document.getElementById('id-searchBox').textContent === '') {
               if (verses) { if (loader) { loader.style.display = 'none'; }; };
               return;
          };
          searcher();
          if (verses) { if (loader) { loader.style.display = 'none'; }; };
          return true;
     };

     function createIndex(data) {
          // Create Inverted Index without stopwords, stopwords can be added if wanted
          const invertedIndex = {};
          for (const doc of data) {
               const docId = doc.vid;
               const text = doc.vt;
               const words = text.split(/\W+/);
               try {
                    for (const word of words) {
                         const stemmedWord = stemmer(word);
                         if (!invertedIndex[stemmedWord]) {
                              invertedIndex[stemmedWord] = [];
                         };
                         invertedIndex[stemmedWord].push(docId);
                    };
               } catch { console.log(docId); };
          };

          return invertedIndex;
     };

     function getMoreLnk(more) {

          let a = document.createElement('a');
          a.id = `id-moreSearchResults${more}`;
          a.classList.add('cs-moreSearchResults');
          a.addEventListener("click", getMoreResults);
          a.textContent = 'More Results';
          a.setAttribute("translate", "no");
          return a;
     };

     function getMoreResults(e = null) {

          let loader = document.getElementById("id-loader");
          loader.style.display = 'block';
          if (e) {
               stopBubbles(e);
               let id = e.target.id
               document.getElementById(id).remove();
               let nid = `id-moreResultsText${id.slice("id-moreSearchResults".length)}`;
               document.getElementById(nid).remove();
               document.getElementById('id-br1').remove();
               document.getElementById('id-br2').remove();
               document.getElementById('id-br3').remove();
          };
          delay(30);
          getSearchVerses();
          loader.style.display = 'none';
     };

     async function getSearchChapter(e = null) {

          if (e) {
               stopBubbles(e);
               let id = e.target.id;
               let bkd = document.getElementById(id).dataset.bkd;
               let cn = document.getElementById(id).dataset.cn;
               let vh = document.getElementById(id).dataset.vn;
               let verid = Number(activeVersionID.slice("id-version".length));

               const readParams = new URLSearchParams();
               if (verid !== null && verid !== 'null') readParams.set('verid', verid);
               if (bkd !== null && bkd !== 'null') readParams.set('bkd', bkd);
               if (cn !== null && cn !== 'null') readParams.set('cn', cn);
               if (vh !== null && vh !== 'null') readParams.set('vh', vh);
               const readhref = `../?${readParams.toString()}`;
               bClick(readhref);
          };
          return true;
     };

     function getSearchLnk(id, idx) {

          let a = document.createElement('a');
          a.addEventListener("click", getSearchChapter);
          a.id = `id-searchVerse${id}`;
          a.textContent = setSearchChapter(idx);
          a.dataset.bkd = verses[idx].bkd;
          a.dataset.cn = verses[idx].cn;
          a.dataset.vn = verses[idx].vn;
          a.classList.add('cs-searchChapter');
          a.setAttribute("translate", "no");
          return a;
     };

     function getSearchVerses(result = searchResults) {

          let a;
          let br;
          let hr;
          let p;
          let sp;
          let idx = 0;
          let i = searchResultIndex + 30;

          let aSearch = document.getElementById('id-searchResults');
          if (result.length - searchResultIndex < 30) { i = result.length; };

          document.getElementById('id-resultCount').textContent = `There are ${result.length} search results.`;
          const regex = /\[[a-zA-ZÀ-ÿ]+\d+\]/g;
          while (searchResultIndex < i && i <= result.length) {
               p = document.createElement('p');
               p.classList.add('cs-searchVerse');
               idx = result[searchResultIndex] - 1;
               a = getSearchLnk(verses[idx].vid, idx);
               p.appendChild(a);
               br = document.createElement('br');
               p.appendChild(br);
               sp = document.createElement('span');

               let avers = verses[idx].vt.replace(regex, '');
               sp.textContent = `${avers.replace(/[`´]/g, '')}`
               p.appendChild(sp);
               aSearch.appendChild(p);
               searchResultIndex++;
          };
          hr = document.createElement('hr');
          aSearch.appendChild(hr);
          br = document.createElement('br');
          br.id = 'id-br1';
          aSearch.appendChild(br);

          let z = result.length - searchResultIndex;
          if (z === 0) {
               let txt;
               if (result.length === 0) { txt = 'There are no matching results!';
               } else { txt = 'There are no more results!'; };
               p = document.createElement('p');
               p.classList.add('cs-noResults');
               p.textContent = txt;
          } else {
               a = getMoreLnk(z)
               aSearch.appendChild(a);
               br = document.createElement('br');
               aSearch.appendChild(br);
               br = document.createElement('br');
               aSearch.appendChild(br);
               p = document.createElement('p');
               p.id = `id-moreResultsText${z}`;
               p.textContent = `There are ${z} more results.`;
          };
          aSearch.appendChild(p);
          br = document.createElement('br');
          br.id = 'id-br2';
          aSearch.appendChild(br);
          br = document.createElement('br');
          br.id = 'id-br3';
          aSearch.appendChild(br);
     };

     async function searcher() {

          let loader = document.getElementById("id-loader");
          let searchData = document.getElementById('id-searchBox').textContent;
          searchData = searchData.trim();
          if (searchData === '') { return; };

          loader.style.display = 'block';
          delay(30);
          searchResultIndex = 0;
          if (!searchIndex) { if(verses) { searchIndex = createIndex(verses); }; };
          searchResults = searchPhrase(searchIndex, searchData);
          removeElements('id-searchResults');
          getSearchVerses(searchResults);
          loader.style.display = 'none';
          setQuerystring('q', searchData);
          let title = document.getElementById('id-title');
          let ogTitle = document.getElementById('id-ogTitle');
          if (title) {
               if (!pageTitle) { pageTitle = title.textContent; };
               const newTitle = `${pageTitle} - ${searchData}`;
               title.textContent = newTitle;
               document.title = newTitle;
               if (ogTitle) { ogTitle.setAttribute('content', newTitle); };
          };
          return true;
     };

     function searchFocus() {
          let srchBox = document.getElementById('id-searchBox');
          const e = new KeyboardEvent('keypress', { key: ' ' });
          srchBox.dispatchEvent(e);
          setCursorToEnd(srchBox);
     };

     function searchKeyDown() {
          if (this.event.key === 'Enter') {
               this.event.preventDefault();
               searcher();
          };
     };

     function searchPhrase(invertedIndex, phrase) {

          const lowerCasePhrase = phrase.toLowerCase();
          const words = lowerCasePhrase.split(/\W+/);
          const stemmedWords = words.map(word => stemmer(word));
          const docIdSets = stemmedWords.map(word => new Set(invertedIndex[word] || []));
          const commonDocIds = docIdSets.reduce((acc, set) => {
               return new Set([...acc].filter(docId => set.has(docId)));
          });
          const commonDocIdsArray = Array.from(commonDocIds);

          // Find case-sensitive exact phrase matches
          const caseSensitiveExactPhraseDocIds = commonDocIdsArray.filter(docId => {
               const text = verses.find(doc => doc.vid === docId).vt;
               return text.includes(phrase);
          });

          // Find case-insensitive exact phrase matches
          const caseInsensitiveExactPhraseDocIds = commonDocIdsArray.filter(docId => {
               const text = verses.find(doc => doc.vid === docId).vt.toLowerCase();
               return text.includes(lowerCasePhrase);
          });

          // Find documents containing all words in the phrase
          const partialPhraseDocIds = commonDocIdsArray.filter(docId => {
               const text = verses.find(doc => doc.vid === docId).vt.toLowerCase();
               return words.every(word => text.includes(word));
          });

          // Find documents containing all words in the phrase
          const allWordsDocIds = verses.filter(doc => {
               const text = doc.vt.toLowerCase();
               return words.every(word => text.includes(word));
          }).map(doc => doc.vid);

          // Combine results, ensuring no duplicates
          const combinedDocIds = [
               ...new Set([
                    ...caseSensitiveExactPhraseDocIds,
                    ...caseInsensitiveExactPhraseDocIds,
                    ...partialPhraseDocIds,
                    ...allWordsDocIds
               ])
          ];
          return combinedDocIds;
     };

     function setCursorToEnd(contentEditableElement) {
          const range = document.createRange();
          const selection = window.getSelection();
          range.selectNodeContents(contentEditableElement);
          range.collapse(false);
          selection.removeAllRanges();
          selection.addRange(range);
          contentEditableElement.focus();
     };

     function setSearchChapter(idx) {

          let bkd = verses[idx].bkd;
          let cn = verses[idx].cn;
          let vn = verses[idx].vn;

          return `${getBookTitle(bkd)} ${cn}:${vn}`;
     };
// End of Simple full text search engine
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
//const idx = 5; // TWF = 8
const idx = versions.findIndex(rec => rec.ar === 'TWF');
const abr= versions[idx].ar;

const versePath = `data\\${abr}\\${abr}Verses.json`;
const verseData = fs.readFileSync(versePath, 'utf8');


function minifyJson() {
     const jsonData = JSON.parse(verseData);
     var minFilePath = `data\\${abr}\\${abr}Verses.min.json`;
     fs.writeFileSync( minFilePath, JSON.stringify(jsonData));
};

minifyJson();

function test() {

     const path = './data/test.json';
     let aVerse;
     let i = 0
     while (i<12000) { aVerse += '/'; i++; };
     fs.writeFileSync(path, aVerse, 'utf8');
     console.log('finished')
};

//test();
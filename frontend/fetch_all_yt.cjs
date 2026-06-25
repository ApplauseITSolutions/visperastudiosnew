const fs = require('fs');
const https = require('https');

const data = fs.readFileSync('raw_array.txt', 'utf8') + fs.readFileSync('all_projects.json', 'utf8');
const ytMatch = data.match(/youtu\.?be(?:\.com\/watch\?v=|\/|.*?[?&]v=)([a-zA-Z0-9_-]{11})/g);
const uniqueIds = [...new Set(ytMatch.map(url => url.match(/([a-zA-Z0-9_-]{11})/)[1]))];

console.log("Found unique YouTube IDs:", uniqueIds);

async function getTitle(id) {
  return new Promise((resolve) => {
    https.get(`https://www.youtube.com/watch?v=${id}`, (res) => {
      let html = '';
      res.on('data', c => html += c);
      res.on('end', () => {
        const titleMatch = html.match(/<title>(.*?)<\/title>/);
        resolve(titleMatch ? titleMatch[1] : 'Unknown');
      });
    });
  });
}

(async () => {
  for (const id of uniqueIds) {
    const title = await getTitle(id);
    console.log(`${id} -> ${title}`);
  }
})();

const fs = require('fs');
const https = require('https');

const urls = [
  'https://visperastudios.in/assets/img1-Bug24J8h.png',
  'https://visperastudios.in/assets/img2-D9pLbF6_.png',
  'https://visperastudios.in/assets/img3-C_cse0Rx.png',
  'https://visperastudios.in/assets/img4-BHd1dv8T.png',
  'https://visperastudios.in/assets/img5-DwKTRKkv.png'
];

async function checkSize(url) {
  return new Promise((resolve) => {
    https.get(url, (res) => {
      let chunks = [];
      res.on('data', c => chunks.push(c));
      res.on('end', () => resolve(Buffer.concat(chunks).length));
    });
  });
}

(async () => {
  console.log("Live site images:");
  for (let i = 0; i < urls.length; i++) {
    const size = await checkSize(urls[i]);
    console.log(`Card ${i+1}: ${size}`);
  }

  console.log("\nLocal Ourwork images:");
  for (let i = 1; i <= 8; i++) {
    const size = fs.statSync(`src/assets/Ourwork/work${i}.png`).size;
    console.log(`work${i}.png: ${size}`);
  }
})();

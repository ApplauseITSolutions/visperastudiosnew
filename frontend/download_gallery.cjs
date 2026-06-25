const https = require('https');
const fs = require('fs');

const download = (url, dest) => {
  return new Promise((resolve, reject) => {
    const file = fs.createWriteStream(dest);
    https.get(url, (response) => {
      response.pipe(file);
      file.on('finish', () => {
        file.close(resolve);
      });
    }).on('error', (err) => {
      fs.unlink(dest, () => {});
      reject(err);
    });
  });
};

(async () => {
  console.log("Downloading sub-gallery images...");
  
  const urls = [
    { url: 'https://visperastudios.in/assets/cadA1-D3ts-DKV.png', dest: 'src/assets/Ourwork/live_cadA1.png' },
    { url: 'https://visperastudios.in/assets/cadA2-Bm4txqZ2.png', dest: 'src/assets/Ourwork/live_cadA2.png' },
    { url: 'https://visperastudios.in/assets/cadA3-Be4AT3v6.png', dest: 'src/assets/Ourwork/live_cadA3.png' },
    { url: 'https://visperastudios.in/assets/cadA4-BTA7T8Ak.png', dest: 'src/assets/Ourwork/live_cadA4.png' },
    { url: 'https://visperastudios.in/assets/cadB1-D4HmPHFT.png', dest: 'src/assets/Ourwork/live_cadB1.png' },
    { url: 'https://visperastudios.in/assets/cadB2-DQ-aGusm.png', dest: 'src/assets/Ourwork/live_cadB2.png' },
    { url: 'https://visperastudios.in/assets/cadB3-BGI_apeu.png', dest: 'src/assets/Ourwork/live_cadB3.png' }
  ];

  for (const item of urls) {
    await download(item.url, item.dest);
    console.log(`Downloaded ${item.dest}`);
  }
  
  console.log("All downloads complete!");
})();

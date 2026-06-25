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
  console.log("Downloading exact images for Reels...");
  await download('https://visperastudios.in/assets/clientlogo1-B1wuiO9k.png', 'src/assets/Ourwork/live_reel1.png');
  await download('https://visperastudios.in/assets/logo7-Bwuc7KhR.png', 'src/assets/Ourwork/live_reel2.png');
  console.log("Downloads complete!");
})();

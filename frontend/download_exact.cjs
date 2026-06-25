const fs = require('fs');
const https = require('https');
const path = require('path');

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
  console.log("Downloading exact images for card 4 and 5 from live site...");
  await download('https://visperastudios.in/assets/img4-BHd1dv8T.png', 'src/assets/Ourwork/live_img4.png');
  await download('https://visperastudios.in/assets/img5-DwKTRKkv.png', 'src/assets/Ourwork/live_img5.png');
  console.log("Downloads complete!");
})();

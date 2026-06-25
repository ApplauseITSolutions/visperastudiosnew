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
  console.log("Downloading exact images for Corporate Films...");
  await download('https://visperastudios.in/assets/img1-ddGCUuxs.png', 'src/assets/Ourwork/live_corp1.png');
  await download('https://visperastudios.in/assets/img2-DvIFwXMX.png', 'src/assets/Ourwork/live_corp2.png');
  console.log("Downloads complete!");
})();

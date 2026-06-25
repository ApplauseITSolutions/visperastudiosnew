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
  console.log("Downloading images for Websites...");
  
  const urls = [
    { url: 'https://visperastudios.in/assets/logo2-DkxEua-t.png', dest: 'src/assets/Ourwork/live_web2.png' },
    { url: 'https://visperastudios.in/assets/logo4-pbzzhRna.png', dest: 'src/assets/Ourwork/live_web3.png' },
    { url: 'https://visperastudios.in/assets/logo5-B_fZonj8.png', dest: 'src/assets/Ourwork/live_web4.png' },
    { url: 'https://visperastudios.in/assets/logo6-DU8a6nx5.png', dest: 'src/assets/Ourwork/live_web5.png' },
    { url: 'https://visperastudios.in/assets/logo7-Bwuc7KhR.png', dest: 'src/assets/Ourwork/live_web6.png' }
  ];

  for (const item of urls) {
    await download(item.url, item.dest);
    console.log(`Downloaded ${item.dest}`);
  }
  
  console.log("All downloads complete!");
})();

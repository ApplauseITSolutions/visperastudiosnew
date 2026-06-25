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
  console.log("Downloading images for Films from the Project...");
  
  const urls = [
    { url: 'https://visperastudios.in/assets/img1-DdvT0zk7.png', dest: 'src/assets/Ourwork/live_film1.png' },
    { url: 'https://visperastudios.in/assets/img2-CQ0YL-ch.png', dest: 'src/assets/Ourwork/live_film2.png' },
    { url: 'https://visperastudios.in/assets/img3-CjSz9U43.png', dest: 'src/assets/Ourwork/live_film3.png' },
    { url: 'https://visperastudios.in/assets/img4-D-rpoiMv.png', dest: 'src/assets/Ourwork/live_film4.png' },
    { url: 'https://visperastudios.in/assets/img5-BAKf7Tc5.png', dest: 'src/assets/Ourwork/live_film5.png' },
    { url: 'https://visperastudios.in/assets/img6-BVXSNczR.png', dest: 'src/assets/Ourwork/live_film6.png' },
    { url: 'https://visperastudios.in/assets/img7-DU3F9j5U.png', dest: 'src/assets/Ourwork/live_film7.png' },
    { url: 'https://visperastudios.in/assets/img8-Y7WvbFlb.png', dest: 'src/assets/Ourwork/live_film8.png' }
  ];

  for (const item of urls) {
    await download(item.url, item.dest);
    console.log(`Downloaded ${item.dest}`);
  }
  
  console.log("All downloads complete!");
})();

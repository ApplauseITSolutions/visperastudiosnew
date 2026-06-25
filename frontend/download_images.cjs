const https = require('https');
const fs = require('fs');
const path = require('path');

const url = 'https://visperastudios.in/assets/index-N6b1mN-s.js';
const outDir = path.join(__dirname, 'src', 'assets', 'Ourwork');

if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}

https.get(url, res => {
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    // Find all images: e.g. it="/assets/story1-D...png"
    // Since it's vite, they are usually like: const it="/assets/name-hash.png"
    const imgRegex = /([a-zA-Z0-9_$]+)="(\/assets\/[^"]+\.(png|jpg|jpeg|webp|gif))"/g;
    let match;
    const imgMap = {};
    while ((match = imgRegex.exec(data)) !== null) {
      imgMap[match[1]] = match[2];
    }
    
    const projectsArrayStr = data.substring(data.indexOf('yt=[{'), data.indexOf('];', data.indexOf('yt=[{')) + 1);
    
    const variablesUsed = ['it', 'Kt', 'Qt', 'za', 'Jt', 'Xt', '$t', 'es'];
    const varToName = {
      'it': 'work1.png',
      'Kt': 'work2.png',
      'Qt': 'work3.png',
      'za': 'work4.png',
      'Jt': 'work5.png',
      'Xt': 'work6.png',
      '$t': 'work7.png',
      'es': 'work8.png'
    };
    
    let downloads = 0;
    
    variablesUsed.forEach(v => {
      const imgPath = imgMap[v];
      if (imgPath) {
        const fullUrl = 'https://visperastudios.in' + imgPath;
        const outPath = path.join(outDir, varToName[v]);
        
        console.log(`Downloading ${fullUrl} to ${varToName[v]}`);
        
        https.get(fullUrl, imgRes => {
            const fileStream = fs.createWriteStream(outPath);
            imgRes.pipe(fileStream);
            fileStream.on('finish', () => {
              fileStream.close();
              console.log(`Finished ${varToName[v]}`);
            });
        });
      } else {
        console.log(`Variable ${v} not found in bundle`);
      }
    });
  });
});

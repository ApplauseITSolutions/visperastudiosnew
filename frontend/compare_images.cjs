const fs = require('fs');
const https = require('https');

https.get('https://visperastudios.in/assets/img2-D9pLbF6_.png', (res) => {
  let chunks = [];
  res.on('data', c => chunks.push(c));
  res.on('end', () => {
    const buffer = Buffer.concat(chunks);
    console.log("Downloaded live site card 2 size:", buffer.length);
    
    const work1 = fs.statSync('src/assets/Ourwork/work1.png').size;
    const work2 = fs.statSync('src/assets/Ourwork/work2.png').size;
    const work3 = fs.statSync('src/assets/Ourwork/work3.png').size;
    console.log("work1 size:", work1);
    console.log("work2 size:", work2);
    console.log("work3 size:", work3);
  });
});

https.get('https://visperastudios.in/assets/img3-C_cse0Rx.png', (res) => {
  let chunks = [];
  res.on('data', c => chunks.push(c));
  res.on('end', () => {
    const buffer = Buffer.concat(chunks);
    console.log("Downloaded live site card 3 size:", buffer.length);
  });
});

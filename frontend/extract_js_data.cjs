const fs = require('fs');
const https = require('https');

https.get('https://visperastudios.in/assets/index-N6b1mN-s.js', (res) => {
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    const idx = data.indexOf('NCPEDP Javed Abidi Fellowship');
    if (idx !== -1) {
      console.log(data.substring(Math.max(0, idx - 100), idx + 800));
    }
    const idx2 = data.indexOf('Every Drop Counts');
    if (idx2 !== -1) {
      console.log('\n\n---');
      console.log(data.substring(Math.max(0, idx2 - 100), idx2 + 800));
    }
  });
});

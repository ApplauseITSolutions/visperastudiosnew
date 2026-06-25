const https = require('https');
const fs = require('fs');

https.get('https://visperastudios.in/assets/index-N6b1mN-s.js', (res) => {
  let data = '';
  res.on('data', c => data += c);
  res.on('end', () => {
    const startIdx = data.indexOf('Pl=[');
    if (startIdx !== -1) {
      let text = data.substring(startIdx, startIdx + 5000);
      let endIdx = text.indexOf('}];');
      if (endIdx === -1) endIdx = text.indexOf('}],');
      if (endIdx === -1) endIdx = text.indexOf('}]');
      
      let arrayStr = text.substring(0, endIdx + 2);
      fs.writeFileSync('reels_array.txt', arrayStr);
      console.log('Saved reels_array.txt. Length:', arrayStr.length);
    } else {
      console.log('Pl array not found');
    }
  });
});

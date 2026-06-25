const https = require('https');
const fs = require('fs');

https.get('https://visperastudios.in/assets/index-N6b1mN-s.js', (res) => {
  let data = '';
  res.on('data', c => data += c);
  res.on('end', () => {
    // Find "Films from the Project" array
    // Let's search for "जलस्रोतों का पुनर्जीवीकरण - एक परिचय"
    const startIdx = data.indexOf('"जलस्रोतों का पुनर्जीवीकरण - एक परिचय"');
    if (startIdx !== -1) {
      let text = data.substring(startIdx - 50, startIdx + 5000);
      let arrayStart = text.lastIndexOf('[', 50);
      if (arrayStart === -1) arrayStart = text.lastIndexOf('=[', 50);
      
      let endIdx = text.indexOf('}];');
      if (endIdx === -1) endIdx = text.indexOf('}],');
      if (endIdx === -1) endIdx = text.indexOf('}]');
      
      let arrayStr = text.substring(arrayStart > 0 ? arrayStart : 0, endIdx + 2);
      fs.writeFileSync('films_array.txt', arrayStr);
      console.log('Saved films_array.txt. Length:', arrayStr.length);
    } else {
      console.log('Array not found');
    }
  });
});

const fs = require('fs');
const https = require('https');

https.get('https://visperastudios.in/assets/index-N6b1mN-s.js', (res) => {
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    // Find yt=[{...}]
    const startRegex = /yt=\[\{id:1,/;
    const match = startRegex.exec(data);
    if (!match) {
      console.log('Array not found');
      return;
    }
    const startIdx = match.index + 3; // start of [{id:1,
    
    // We need to find the matching closing bracket for yt=[...]; or similar
    // The array goes until it encounters '}]' followed by something else.
    // Instead of precise parsing, let's just grab the next 30,000 characters and use regex to convert JS object to JSON.
    let text = data.substring(startIdx, startIdx + 80000);
    
    // The array ends when a new variable is declared, e.g. `,someVar=` or `];`
    let endIdx = text.indexOf('}];');
    if (endIdx === -1) endIdx = text.indexOf('}],');
    if (endIdx === -1) endIdx = text.indexOf('}]');
    
    let arrayStr = text.substring(0, endIdx + 2);
    
    fs.writeFileSync('raw_array.txt', arrayStr);
    console.log('Saved raw_array.txt. Length:', arrayStr.length);
  });
});

const https = require('https');
https.get('https://visperastudios.in/assets/index-N6b1mN-s.js', (res) => {
  let data = '';
  res.on('data', c => data += c);
  res.on('end', () => {
    const startIdx = data.indexOf('"Aloma Home Care"');
    if (startIdx !== -1) {
      console.log(data.substring(startIdx - 50, startIdx + 500));
    }
  });
});

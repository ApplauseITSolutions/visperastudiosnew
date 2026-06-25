const https = require('https');
https.get('https://visperastudios.in/assets/index-N6b1mN-s.js', (res) => {
  let data = '';
  res.on('data', c => data += c);
  res.on('end', () => {
    const idx = data.indexOf('Strom Law Firm');
    console.log(data.substring(idx - 200, idx + 1000));
  });
});

const https = require('https');
https.get('https://visperastudios.in/assets/index-N6b1mN-s.js', (res) => {
  let data = '';
  res.on('data', c => data += c);
  res.on('end', () => {
    const regex = /es="(\/assets\/[^"]+)"/;
    const match = data.match(regex);
    if (match) console.log(`es="${match[1]}"`);
    else console.log('es not found');
  });
});

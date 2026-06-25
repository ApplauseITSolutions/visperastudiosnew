const https = require('https');
const fs = require('fs');

https.get('https://visperastudios.in/our-work', (res) => {
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    fs.writeFileSync('live_ourwork.html', data);
    console.log("Saved live site HTML.");
  });
});

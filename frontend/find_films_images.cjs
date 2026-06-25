const https = require('https');
https.get('https://visperastudios.in/assets/index-N6b1mN-s.js', (res) => {
  let data = '';
  res.on('data', c => data += c);
  res.on('end', () => {
    const vars = ['Tl', 'zl', 'Fl', 'Dl', 'Ll', 'Ml', 'Bl', 'Rl'];
    vars.forEach(v => {
      // search for v="/assets/...
      const regex = new RegExp(v + '="(/assets/[^"]+)"');
      const match = data.match(regex);
      if (match) {
        console.log(`${v}="${match[1]}"`);
      } else {
        console.log(`${v} not found!`);
      }
    });
  });
});

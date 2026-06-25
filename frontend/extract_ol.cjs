const https = require('https');
https.get('https://visperastudios.in/assets/index-N6b1mN-s.js', (res) => {
  let data = '';
  res.on('data', c => data += c);
  res.on('end', () => {
    const startIdx = data.indexOf('Ol=[{id:1,title:"जलस्रोतों का पुनर्जीवीकरण');
    if (startIdx !== -1) {
      let endIdx = data.indexOf('}],', startIdx);
      if (endIdx === -1) endIdx = data.indexOf('}];', startIdx);
      console.log(data.substring(startIdx, endIdx + 2));
    }
  });
});

const https = require('https');
https.get('https://visperastudios.in/assets/index-N6b1mN-s.js', (res) => {
  let data = '';
  res.on('data', c => data += c);
  res.on('end', () => {
    const idx = data.indexOf('जलस्रोतों का पुनर्जीवीकरण');
    if (idx !== -1) {
      console.log('Found जलस्रोतों:');
      console.log(data.substring(idx - 100, idx + 1000));
    }
    const idx2 = data.indexOf('Project Film');
    if (idx2 !== -1) {
      console.log('\nFound Project Film:');
      console.log(data.substring(idx2 - 100, idx2 + 1000));
    }
  });
});

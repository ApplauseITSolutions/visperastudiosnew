const https = require('https');
https.get('https://www.youtube.com/watch?v=mUzWwi8ClQI', (res) => {
  let data = '';
  res.on('data', c => data += c);
  res.on('end', () => {
    const titleMatch = data.match(/<title>(.*?)<\/title>/);
    if (titleMatch) {
      console.log('Video mUzWwi8ClQI Title:', titleMatch[1]);
    }
  });
});

https.get('https://www.youtube.com/watch?v=bZn8i6BcEvY', (res) => {
  let data = '';
  res.on('data', c => data += c);
  res.on('end', () => {
    const titleMatch = data.match(/<title>(.*?)<\/title>/);
    if (titleMatch) {
      console.log('Video bZn8i6BcEvY Title:', titleMatch[1]);
    }
  });
});

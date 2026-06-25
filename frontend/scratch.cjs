const https = require('https');
const fs = require('fs');
const path = require('path');

https.get('https://visperastudios.in/assets/index-N6b1mN-s.js', res => {
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    const start = data.indexOf('yt=[{id:1,title:"NCPEDP Javed Abidi Fellowship on Disability"');
    if (start === -1) {
      console.log('Not found yt array');
      return;
    }
    const end = data.indexOf('];', start) + 1;
    const arrayStr = data.substring(start, end);
    fs.writeFileSync(path.join(__dirname, 'extracted_projects.txt'), arrayStr);
    console.log('Saved extracted_projects.txt');
  });
});

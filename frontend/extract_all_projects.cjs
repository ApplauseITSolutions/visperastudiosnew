const https = require('https');
const fs = require('fs');

https.get('https://visperastudios.in/assets/index-N6b1mN-s.js', (res) => {
  let data = '';
  res.on('data', c => data += c);
  res.on('end', () => {
    // Find all `{id:...,title:"...",...,link:"..."}` using a regex
    const regex = /\{id:\d+,title:"([^"]+)",category:"([^"]+)",image:[^,]+,badge:"([^"]+)",client:"([^"]*)",(?:location:"([^"]*)",)?(?:year:"([^"]*)",)?overview:(?:"([^"]*)"|`([^`]*)`|'([^']*)'),link:"([^"]+)"(?:[^\}]*)\}/g;
    
    let match;
    const items = [];
    while ((match = regex.exec(data)) !== null) {
      items.push({
        title: match[1],
        category: match[2],
        badge: match[3],
        client: match[4],
        location: match[5] || '',
        overview: match[7] || match[8] || match[9] || '',
        link: match[10]
      });
    }
    
    // Some overviews might not match perfectly if they contain quotes, but let's see how many we get.
    fs.writeFileSync('all_projects.json', JSON.stringify(items, null, 2));
    console.log("Found", items.length, "items");
  });
});

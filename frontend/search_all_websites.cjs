const https = require('https');
https.get('https://visperastudios.in/assets/index-N6b1mN-s.js', (res) => {
  let data = '';
  res.on('data', c => data += c);
  res.on('end', () => {
    let matches = data.match(/{id:\d+,title:"[^"]+",category:"[^"]+",image:[a-zA-Z0-9_]+,badge:"Website"/g);
    console.log("Website items found in All array:", matches);
    
    // Also, search if there is a separate websites array.
    // E.g. what are the variables for arrays? yt is All, Pl is Reels, Ol is Project Films.
  });
});

const https = require('https');
const fs = require('fs');

https.get('https://visperastudios.in/assets/index-N6b1mN-s.js', (res) => {
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    // 1. Find the project blocks
    const krushakIdx = data.indexOf('"Krushak Mitra Agro Services Pvt. Ltd."');
    if (krushakIdx !== -1) {
      console.log("Krushak block:", data.substring(krushakIdx - 100, krushakIdx + 200));
    }
    
    const shamIdx = data.indexOf('"Sham Sundar Misal, Nashik"');
    if (shamIdx !== -1) {
      console.log("Sham block:", data.substring(shamIdx - 100, shamIdx + 200));
    }
    
    // We can also extract the top-level image imports. Usually they look like:
    // const varName = "/assets/imgName-Hash.png";
    const imageImports = data.match(/[A-Za-z0-9_$]+="\/assets\/[^"]+\.(png|jpg|jpeg|webp)"/g);
    if (imageImports) {
      console.log("\nImage variables:");
      console.log(imageImports.join('\n'));
    }
  });
});

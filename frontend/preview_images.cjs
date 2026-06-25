const fs = require('fs');
const path = require('path');

const dir = 'src/assets/Ourwork';
const files = fs.readdirSync(dir).filter(f => f.endsWith('.png'));

let md = '# Ourwork Images\n\n';
for (const file of files) {
  const fullPath = path.join(process.cwd(), dir, file).replace(/\\/g, '/');
  md += `## ${file}\n![${file}](file:///${fullPath})\n\n`;
}

// Write to artifacts directory
const artifactsDir = 'C:\\Users\\Administrator\\.gemini\\antigravity-ide\\brain\\066447b1-431b-420a-9905-aa2f7c1be89c';
fs.writeFileSync(path.join(artifactsDir, 'image_preview.md'), md);
console.log('Artifact created.');

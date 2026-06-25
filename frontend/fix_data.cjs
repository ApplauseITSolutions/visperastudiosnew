const fs = require('fs');

let data = fs.readFileSync('src/data/ourWorkSections.js', 'utf8');

// Use regex to parse out the items and reconstruct
// But since we just wrote it as valid JS with no external refs, let's just do text manipulation.

const lines = data.split('\n');
let jsContent = `import work1 from '../assets/Ourwork/work1.png';
import work2 from '../assets/Ourwork/work2.png';
import work3 from '../assets/Ourwork/work3.png';
import work4 from '../assets/Ourwork/work4.png';
import work5 from '../assets/Ourwork/work5.png';
import work6 from '../assets/Ourwork/work6.png';
import work7 from '../assets/Ourwork/work7.png';
import work8 from '../assets/Ourwork/work8.png';

export const ourWorkSections = [
`;

let currentId = 1;

for(let i = 1; i < lines.length; i++) {
  if (lines[i].includes('linkText:')) {
    const imgNum = (currentId % 8) || 8;
    jsContent += lines[i] + ',\n';
    jsContent += `        id: ${currentId},\n`;
    jsContent += `        image: work${imgNum},\n`;
    jsContent += `        link: "#"\n`;
    currentId++;
  } else {
    jsContent += lines[i] + '\n';
  }
}

fs.writeFileSync('src/data/ourWorkSections.js', jsContent);
console.log('Fixed ourWorkSections.js');

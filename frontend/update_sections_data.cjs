const fs = require('fs');

const { ourWorkSections } = require('./src/data/ourWorkSections.js');

let nextId = 1;

ourWorkSections.forEach(section => {
  section.items.forEach((item, index) => {
    item.id = nextId++;
    // Use work1 to work8 repeatedly
    const imgNum = (index % 8) + 1;
    item.image = `import_placeholder_work${imgNum}`;
    item.link = '#';
  });
});

let jsContent = `import work1 from '../assets/Ourwork/work1.png';
import work2 from '../assets/Ourwork/work2.png';
import work3 from '../assets/Ourwork/work3.png';
import work4 from '../assets/Ourwork/work4.png';
import work5 from '../assets/Ourwork/work5.png';
import work6 from '../assets/Ourwork/work6.png';
import work7 from '../assets/Ourwork/work7.png';
import work8 from '../assets/Ourwork/work8.png';

export const ourWorkSections = [\n`;

ourWorkSections.forEach(sec => {
  jsContent += `  {\n    id: "${sec.id}",\n    title: "${sec.title}",\n    items: [\n`;
  sec.items.forEach(item => {
    jsContent += `      {\n        id: ${item.id},\n        title: "${item.title}",\n        badge: "${item.badge}",\n        linkText: "${item.linkText}",\n        image: work${(item.id % 8) || 8},\n        link: "#"\n      },\n`;
  });
  jsContent += `    ]\n  },\n`;
});
jsContent += `];\n`;

fs.writeFileSync('src/data/ourWorkSections.js', jsContent);
console.log('Updated src/data/ourWorkSections.js');

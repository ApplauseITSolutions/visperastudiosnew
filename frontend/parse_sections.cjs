const fs = require('fs');
const data = require('./scraped_data.json');

const text = data.text;
const lines = text.split('\n').map(line => line.trim()).filter(line => line !== '');

const sections = [];
let currentSection = null;
let currentItem = null;
let state = 'SCANNING';

const knownSections = [
  'Documentary',
  'Corporate Films',
  'Reels & Short Films',
  'Films from the Project',
  'Websites'
];

for (let i = 0; i < lines.length; i++) {
  const line = lines[i];
  
  if (line.match(/^0[1-5]$/)) {
    const sectionName = lines[i+1];
    if (knownSections.includes(sectionName)) {
      currentSection = {
        id: line,
        title: sectionName,
        items: []
      };
      sections.push(currentSection);
      i++; // skip section name
      continue;
    }
  }

  if (currentSection) {
    if (line === 'See More') {
      continue;
    }
    
    // An item usually starts with a category label like DOCUMENTARY, CORPORATE FILM, PROJECT, WEBSITE, FILM, REELS
    if (['DOCUMENTARY', 'CORPORATE FILM', 'PROJECT', 'WEBSITE', 'FILM', 'REELS'].includes(line)) {
      currentItem = {
        badge: line,
        title: lines[i+1],
        linkText: ''
      };
      // Skip the duplicated title line
      if (lines[i+1] === lines[i+2]) {
        i++;
      }
      // The next line should be the action button text
      currentItem.linkText = lines[i+2];
      
      currentSection.items.push(currentItem);
      i += 2;
    }
  }
}

// Generate the JS file content
let jsContent = `export const ourWorkSections = [\n`;
sections.forEach(sec => {
  jsContent += `  {\n    id: "${sec.id}",\n    title: "${sec.title}",\n    items: [\n`;
  sec.items.forEach(item => {
    jsContent += `      {\n        title: "${item.title}",\n        badge: "${item.badge}",\n        linkText: "${item.linkText}"\n      },\n`;
  });
  jsContent += `    ]\n  },\n`;
});
jsContent += `];\n`;

fs.writeFileSync('src/data/ourWorkSections.js', jsContent);
console.log('Created src/data/ourWorkSections.js');

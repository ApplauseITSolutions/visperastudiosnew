const fs = require('fs');
const jsdom = require('jsdom');
const { JSDOM } = jsdom;

const html = fs.readFileSync('raw_html.html', 'utf8');
const dom = new JSDOM(html);
const document = dom.window.document;

const sections = [];
// Assuming sections are identifiable by a heading like '01 Documentary'
// Looking at the live site, they probably have <h2> tags or a specific structure.

// Let's find all divs that contain a section number like "01"
const sectionTitles = Array.from(document.querySelectorAll('span')).filter(span => span.textContent.trim().match(/^0[1-5]$/));

sectionTitles.forEach((span) => {
  const num = span.textContent.trim();
  const sectionContainer = span.closest('.mb-24') || span.parentElement.parentElement;
  if (!sectionContainer) return;
  
  // Find the next element which is the title
  let title = '';
  const titleEl = sectionContainer.querySelector('h2');
  if (titleEl) title = titleEl.textContent.trim();
  else {
    const parent = span.parentElement;
    if (parent) {
       const textElements = Array.from(parent.querySelectorAll('*')).filter(el => el.textContent.trim() && el !== span);
       if (textElements.length > 0) title = textElements[0].textContent.trim();
    }
  }

  const section = {
    id: num,
    title: title,
    items: []
  };

  // Find all cards in this section
  // Cards usually have an image inside
  const cards = sectionContainer.querySelectorAll('div > img');
  
  cards.forEach((img, index) => {
    // Traverse up to find the card container
    let cardEl = img.closest('div.group') || img.parentElement.parentElement;
    if (!cardEl) return;
    
    // Find text content inside card
    const badgeEl = cardEl.querySelector('span'); // usually badge is a span
    const titleEl2 = cardEl.querySelector('h3'); // usually title is h3
    
    let badge = 'PROJECT';
    let cardTitle = 'Project';
    let linkText = 'VIEW';
    
    if (badgeEl) badge = badgeEl.textContent.trim();
    if (titleEl2) cardTitle = titleEl2.textContent.trim();
    
    const actionEl = Array.from(cardEl.querySelectorAll('*')).find(el => el.textContent.trim() === 'VIEW' || el.textContent.trim() === 'VIEW STORY' || el.textContent.trim() === 'WATCH VIDEO' || el.textContent.trim() === 'VISIT WEBSITE');
    if (actionEl) linkText = actionEl.textContent.trim();

    // ensure unique image
    const imageSrc = img.src;

    section.items.push({
      id: index + 1,
      title: cardTitle,
      badge: badge,
      linkText: linkText,
      imageSrc: imageSrc
    });
  });

  sections.push(section);
});

fs.writeFileSync('parsed_exact.json', JSON.stringify(sections, null, 2));
console.log('Saved parsed exact data');

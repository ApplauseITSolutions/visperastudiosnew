const puppeteer = require('puppeteer');
const fs = require('fs');

(async () => {
  const browser = await puppeteer.launch({ headless: 'new' });
  const page = await browser.newPage();
  
  await page.goto('https://visperastudios.in/our-work', { waitUntil: 'networkidle2' });

  const data = await page.evaluate(() => {
    const cards = Array.from(document.querySelectorAll('.group, .card, [class*="card"]'));
    return cards.map(c => {
      const attributes = {};
      for (const attr of c.attributes) {
        if (attr.name.startsWith('data-') || attr.name === 'href' || attr.name === 'src') {
          attributes[attr.name] = attr.value;
        }
      }
      // Also check child elements
      const childrenWithAttrs = Array.from(c.querySelectorAll('[data-url], [data-video], [data-link], a'));
      childrenWithAttrs.forEach((child, i) => {
        for (const attr of child.attributes) {
          if (attr.name.startsWith('data-') || attr.name === 'href') {
            attributes[`child_${i}_${attr.name}`] = attr.value;
          }
        }
      });
      return {
        text: c.innerText.replace(/\n/g, ' ').substring(0, 50),
        attributes
      };
    });
  });

  console.log(JSON.stringify(data.slice(0, 10), null, 2));

  await browser.close();
})();

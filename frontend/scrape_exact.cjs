const puppeteer = require('puppeteer');
const fs = require('fs');

(async () => {
  try {
    const browser = await puppeteer.launch({ headless: 'new' });
    const page = await browser.newPage();
    await page.goto('https://visperastudios.in/our-work', { waitUntil: 'networkidle2' });

    const sectionsData = await page.evaluate(() => {
      const results = [];
      // Look for the section numbers 01, 02, etc.
      const sectionHeaders = document.querySelectorAll('h2, h3, .text-6xl, .text-7xl, .section-title');
      
      // Since we don't know the exact DOM, let's just grab all card-like elements.
      // Often cards have images inside them.
      // We can grab everything and try to structure it.
      
      // Let's just return the innerHTML of the main content area so we can parse it in Node.
      return document.body.innerHTML;
    });

    fs.writeFileSync('raw_html.html', sectionsData);
    console.log('Saved raw HTML to raw_html.html');

    await browser.close();
  } catch (err) {
    console.error(err);
  }
})();

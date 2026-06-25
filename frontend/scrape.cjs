const puppeteer = require('puppeteer');
const fs = require('fs');

(async () => {
  const browser = await puppeteer.launch({ headless: 'new' });
  const page = await browser.newPage();
  
  // Navigate and wait for network to be idle so all SPA rendering finishes
  await page.goto('https://visperastudios.in/our-work', { waitUntil: 'networkidle2' });

  // Scroll to bottom multiple times to trigger any lazy loaded sections/images
  for (let i = 0; i < 5; i++) {
    await page.evaluate(() => window.scrollBy(0, window.innerHeight));
    await new Promise(r => setTimeout(r, 1000));
  }

  const sectionsData = await page.evaluate(() => {
    // Attempt to parse the page logically.
    // Assuming sections are grouped by some heading.
    const results = [];
    const elements = document.body.querySelectorAll('h1, h2, h3, .card, img, a');
    
    // We will just grab all text and image structures to rebuild it.
    // Or we can query by the section titles.
    const sectionTitles = ['Documentary', 'Corporate Film', 'Reels & Short Films', 'Films from the Project', 'Websites'];
    
    // Let's just grab the whole innerText of the main container, and all images with their links.
    // Wait, the page is built with React. Let's find the main content block.
    const sections = Array.from(document.querySelectorAll('section, .section, div[class*="section"]'));
    
    return {
      text: document.body.innerText,
      images: Array.from(document.querySelectorAll('img')).map(img => img.src),
      links: Array.from(document.querySelectorAll('a')).map(a => ({ text: a.innerText, href: a.href })),
      html: document.body.innerHTML
    };
  });

  fs.writeFileSync('scraped_data.json', JSON.stringify(sectionsData, null, 2));
  
  await browser.close();
  console.log('Scraping complete.');
})();

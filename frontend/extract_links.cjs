const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({ headless: 'new' });
  const page = await browser.newPage();
  
  await page.goto('https://visperastudios.in/our-work', { waitUntil: 'networkidle2' });

  const links = await page.evaluate(() => {
    return Array.from(document.querySelectorAll('a')).map(a => a.href);
  });
  
  const relevantLinks = links.filter(l => l.includes('youtube') || l.includes('vimeo') || l.includes('project') || l.includes('portfolio'));
  console.log(relevantLinks.slice(0, 20));

  await browser.close();
})();

const puppeteer = require('puppeteer');
const fs = require('fs');

(async () => {
  const browser = await puppeteer.launch({ headless: 'new' });
  const page = await browser.newPage();
  
  await page.goto('https://visperastudios.in/our-work', { waitUntil: 'networkidle2' });

  // Get all script tags
  const scripts = await page.evaluate(() => {
    return Array.from(document.querySelectorAll('script[src]')).map(s => s.src);
  });
  console.log("Scripts:", scripts);

  await browser.close();
})();

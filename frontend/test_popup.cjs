const puppeteer = require('puppeteer');
const fs = require('fs');

(async () => {
  const browser = await puppeteer.launch({ headless: 'new' });
  const page = await browser.newPage();
  
  await page.goto('https://visperastudios.in/our-work', { waitUntil: 'networkidle2' });

  // Let's click the first documentary card and see if a popup appears
  await page.click('.group'); // clicking the first card
  
  // Wait for popup animation
  await new Promise(resolve => setTimeout(resolve, 1000));

  // Get popup content
  const popupHtml = await page.evaluate(() => {
    // try to find the modal
    const modal = document.querySelector('.fixed.inset-0.z-50'); // standard modal classes
    return modal ? modal.innerHTML : 'No modal found';
  });

  fs.writeFileSync('popup_test.html', popupHtml);
  console.log('Saved popup test');
  await browser.close();
})();

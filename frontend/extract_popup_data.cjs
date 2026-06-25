const puppeteer = require('puppeteer');
const fs = require('fs');

(async () => {
  const browser = await puppeteer.launch({ headless: 'new' });
  const page = await browser.newPage();
  
  await page.goto('https://visperastudios.in/our-work', { waitUntil: 'networkidle2' });

  // Get all cards in Documentary section
  const data = [];
  
  for (let i = 0; i < 5; i++) {
    // Re-evaluate the cards in the DOM to avoid stale element references
    const cards = await page.$$('.group');
    if (!cards[i]) continue;
    
    // Click the card
    await cards[i].evaluate(b => b.click());
    
    // Wait for the modal to appear
    await page.waitForSelector('.fixed.inset-0.z-50', { visible: true, timeout: 5000 });
    await new Promise(r => setTimeout(r, 500)); // allow animation
    
    // Extract modal data
    const modalData = await page.evaluate(() => {
      const modal = document.querySelector('.fixed.inset-0.z-50');
      if (!modal) return null;
      
      const title = modal.querySelector('h3') ? modal.querySelector('h3').innerText.trim() : '';
      const textElements = Array.from(modal.querySelectorAll('strong'));
      
      let client = '';
      let location = '';
      let overview = '';
      
      for (const strong of textElements) {
        const text = strong.innerText.trim().toUpperCase();
        if (text === 'CLIENT') {
          client = strong.nextElementSibling ? strong.nextElementSibling.innerText.trim() : '';
        } else if (text === 'LOCATION') {
          location = strong.nextElementSibling ? strong.nextElementSibling.innerText.trim() : '';
        } else if (text === 'PROJECT OVERVIEW') {
          overview = strong.nextElementSibling ? strong.nextElementSibling.innerText.trim() : '';
        }
      }
      
      const linkEl = modal.querySelector('a');
      const link = linkEl ? linkEl.href : '';
      
      return { title, client, location, overview, link };
    });
    
    data.push(modalData);
    
    // Close the modal
    const closeBtn = await page.$('button.absolute.top-5.right-5');
    if (closeBtn) {
      await closeBtn.evaluate(b => b.click());
      await new Promise(r => setTimeout(r, 500)); // wait for close animation
    } else {
      // fallback: click the background overlay
      const overlay = await page.$('.fixed.inset-0.z-50');
      if (overlay) await overlay.evaluate(b => b.click());
      await new Promise(r => setTimeout(r, 500));
    }
  }

  fs.writeFileSync('popup_data.json', JSON.stringify(data, null, 2));
  console.log('Saved popup data to popup_data.json');
  await browser.close();
})();

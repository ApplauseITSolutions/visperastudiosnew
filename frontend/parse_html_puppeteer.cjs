const puppeteer = require('puppeteer');
const fs = require('fs');

(async () => {
  const browser = await puppeteer.launch({ headless: 'new' });
  const page = await browser.newPage();
  
  const html = fs.readFileSync('raw_html.html', 'utf8');
  await page.setContent(html);

  const sectionsData = await page.evaluate(() => {
    const sections = [];
    const sectionEls = Array.from(document.querySelectorAll('.mb-24, section, [id]')).filter(el => {
      // Find elements that contain an h2 and a grid of cards
      return el.querySelector('h2') && el.querySelectorAll('.group').length > 0;
    });

    // If we can't find by class, let's just grab all '.group' card elements.
    const allCards = Array.from(document.querySelectorAll('.group'));
    const cardsData = allCards.map(card => {
      const img = card.querySelector('img');
      const textEls = Array.from(card.querySelectorAll('span, h3, h4, p, div')).map(e => e.textContent.trim()).filter(t => t.length > 0);
      
      let badge = textEls.find(t => ['DOCUMENTARY', 'CORPORATE FILM', 'PROJECT', 'WEBSITE', 'FILM', 'REELS', 'UPCOMING'].includes(t.toUpperCase())) || 'PROJECT';
      let title = card.querySelector('h3') ? card.querySelector('h3').textContent.trim() : '';
      let action = textEls.find(t => ['VIEW', 'VIEW STORY', 'WATCH VIDEO', 'VISIT WEBSITE'].includes(t.toUpperCase())) || 'VIEW';
      
      return {
        badge,
        title,
        action,
        imageSrc: img ? img.src : null
      };
    }).filter(c => c.title !== '');
    
    return cardsData;
  });

  fs.writeFileSync('cards_data.json', JSON.stringify(sectionsData, null, 2));
  console.log('Saved cards_data.json');
  await browser.close();
})();

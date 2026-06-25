const fs = require('fs');

const rawArrayStr = fs.readFileSync('raw_array.txt', 'utf8');

// Replace all unquoted property values that look like variables (e.g. image:Xt, image:$t, image:es)
const jsCode = rawArrayStr
  .replace(/image: ?[A-Za-z0-9_$]+/g, 'image: "dummy"')
  .replace(/gallery: ?\[.*?\]/g, 'gallery: []')
  .replace(/isExternal: ?!0/g, 'isExternal: true');

let dataArray;
try {
  eval('dataArray = ' + jsCode);
  console.log("Successfully evaluated array of length", dataArray.length);
} catch (err) {
  console.error("Error evaluating:", err);
  process.exit(1);
}

const previousItems = {
  "NCPEDP Javed Abidi Fellowship on Disability": { img: "doc1" },
  "Green Innovation Centres for the Agriculture and Food Sector": { img: "doc2" },
  "GIZ's Green Innovation Centres for the Agriculture and Food Sector": { img: "doc3" },
  "Every Drop Counts!": { img: "doc4" },
  "Kheds Path to Hygiene: MHM and WASH Progress": { img: "doc5" },
  "Krushak Mitra Agro Services Pvt. Ltd.": { img: "corp1" },
  "Sham Sundar Misal, Nashik": { img: "corp2" },
  "CFTI Films": { img: "reel1" },
  "Yuva Mitra Films": { img: "reel2" },
  "जलस्रोतों का पुनर्जीवीकरण - एक परिचय": { img: "film1" },
  "जलस्रोतों का पुनर्जीवीकरण - गाद की उपयोगिता Rejuvenation of Waterbodies - Silt Use": { img: "film2" },
  "जलस्रोतों का पुनर्जीवीकरण -मशीनो की भूमिका Rejuvenation of Waterbodies - Machine use": { img: "film3" },
  "जलस्रोतों का पुनर्जीवीकरण - प्रशिक्षण के तकनीकी पहलू Technical Aspects of Desilting": { img: "film1" },
  "जलस्रोतों का पुनर्जीवीकरण - जिला प्रशासन की भूमिका एवं उत्तरदायित्व": { img: "film2" },
  "जलस्रोतों का पुनर्जीवीकरण - गैर सरकारी संगठनों (NGO) की भूमिका एवं उत्तरदायित्व": { img: "film3" },
  "जलस्रोतों का पुनर्जीवीकरण - परियोजना से सम्बंधित प्रक्रियाओं का अभिलेखीकरण": { img: "film1" },
  "Project Lead, Block Coordinator एवं Site Supervisor से सम्बंधित भूमिकाएं एवम उत्तरदायित्व": { img: "film2" },
  "Aloma Home Care": { img: "web1" },
  "Strom Law Firm": { img: "web2" },
  "The Farm": { img: "web3" },
  "The Home Improvement Group": { img: "web4" },
  "Innovate Infinity": { img: "web5" },
  "Yuva Mitra": { img: "web6" }
};

const generateItems = (itemsList) => {
  return itemsList.map((item, idx) => {
    if (item.isBlank) {
      return `      {
        id: "blank_${idx}",
        title: "Project name",
        badge: "",
        linkText: "",
        image: null,
        isBlank: true,
        link: "#"
      }`;
    }

    const matchedData = dataArray.find(d => d.title && d.title.trim() === item.title.trim());
    
    let clientStr = matchedData && matchedData.client ? `client: ${JSON.stringify(matchedData.client)},` : '';
    let locStr = matchedData && matchedData.location ? `location: ${JSON.stringify(matchedData.location)},` : '';
    let overviewStr = matchedData && matchedData.overview ? `overview: ${JSON.stringify(matchedData.overview)},` : '';
    let linkStr = matchedData && matchedData.link ? `link: ${JSON.stringify(matchedData.link)}` : `link: "#"`;
    
    return `      {
        id: ${item.id},
        title: ${JSON.stringify(item.title)},
        badge: ${JSON.stringify(item.badge)},
        linkText: ${JSON.stringify(item.linkText)},
        image: ${previousItems[item.title] ? previousItems[item.title].img : 'null'},
        ${clientStr}
        ${locStr}
        ${overviewStr}
        ${linkStr}
      }`;
  }).join(',\n');
};

const jsContent = `
import doc1 from '../assets/Ourwork/work1.png';
import doc2 from '../assets/Ourwork/work2.png';
import doc3 from '../assets/Ourwork/work3.png';
import doc4 from '../assets/Ourwork/work4.png';
import doc5 from '../assets/Ourwork/work5.png';

import corp1 from '../assets/clients/img1.png';
import corp2 from '../assets/clients/img2.png';

import reel1 from '../assets/clients/clientlogo1.png';
import reel2 from '../assets/clients/client7.png';

import film1 from '../assets/clients/img1.png';
import film2 from '../assets/clients/img2.png';
import film3 from '../assets/clients/img3.png';

import web1 from '../assets/clients/client1.png';
import web2 from '../assets/clients/client2.png';
import web3 from '../assets/clients/client4.png';
import web4 from '../assets/clients/client5.png';
import web5 from '../assets/clients/client6.png';
import web6 from '../assets/clients/client7.png';

export const ourWorkSections = [
  {
    id: "01",
    title: "Documentary",
    items: [
${generateItems([
  { id: 1, title: "NCPEDP Javed Abidi Fellowship on Disability", badge: "DOCUMENTARY", linkText: "VIEW" },
  { id: 2, title: "Green Innovation Centres for the Agriculture and Food Sector", badge: "DOCUMENTARY", linkText: "VIEW" },
  { id: 3, title: "GIZ's Green Innovation Centres for the Agriculture and Food Sector", badge: "DOCUMENTARY", linkText: "VIEW" },
  { id: 4, title: "Every Drop Counts!", badge: "DOCUMENTARY", linkText: "VIEW" },
  { id: 5, title: "Kheds Path to Hygiene: MHM and WASH Progress", badge: "DOCUMENTARY", linkText: "VIEW STORY" },
  { isBlank: true },
  { isBlank: true },
  { isBlank: true }
])}
    ]
  },
  {
    id: "02",
    title: "Corporate Films",
    items: [
${generateItems([
  { id: 6, title: "Krushak Mitra Agro Services Pvt. Ltd.", badge: "CORPORATE FILM", linkText: "VIEW" },
  { id: 7, title: "Sham Sundar Misal, Nashik", badge: "CORPORATE FILM", linkText: "VIEW" }
])}
    ]
  },
  {
    id: "03",
    title: "Reels & Short Films",
    items: [
${generateItems([
  { id: 8, title: "CFTI Films", badge: "REELS", linkText: "WATCH VIDEO" },
  { id: 9, title: "Yuva Mitra Films", badge: "REELS", linkText: "WATCH VIDEO" }
])}
    ]
  },
  {
    id: "04",
    title: "Films from the Project",
    items: [
${generateItems([
  { id: 10, title: "जलस्रोतों का पुनर्जीवीकरण - एक परिचय", badge: "FILM", linkText: "WATCH VIDEO" },
  { id: 11, title: "जलस्रोतों का पुनर्जीवीकरण - गाद की उपयोगिता Rejuvenation of Waterbodies - Silt Use", badge: "FILM", linkText: "WATCH VIDEO" },
  { id: 12, title: "जलस्रोतों का पुनर्जीवीकरण -मशीनो की भूमिका Rejuvenation of Waterbodies - Machine use", badge: "FILM", linkText: "WATCH VIDEO" },
  { id: 13, title: "जलस्रोतों का पुनर्जीवीकरण - प्रशिक्षण के तकनीकी पहलू Technical Aspects of Desilting", badge: "FILM", linkText: "WATCH VIDEO" },
  { id: 14, title: "जलस्रोतों का पुनर्जीवीकरण - जिला प्रशासन की भूमिका एवं उत्तरदायित्व", badge: "FILM", linkText: "WATCH VIDEO" },
  { id: 15, title: "जलस्रोतों का पुनर्जीवीकरण - गैर सरकारी संगठनों (NGO) की भूमिका एवं उत्तरदायित्व", badge: "FILM", linkText: "WATCH VIDEO" },
  { id: 16, title: "जलस्रोतों का पुनर्जीवीकरण - परियोजना से सम्बंधित प्रक्रियाओं का अभिलेखीकरण", badge: "FILM", linkText: "WATCH VIDEO" },
  { id: 17, title: "Project Lead, Block Coordinator एवं Site Supervisor से सम्बंधित भूमिकाएं एवम उत्तरदायित्व", badge: "FILM", linkText: "WATCH VIDEO" }
])}
    ]
  },
  {
    id: "05",
    title: "Websites",
    items: [
${generateItems([
  { id: 18, title: "Aloma Home Care", badge: "WEBSITE", linkText: "VISIT WEBSITE" },
  { id: 19, title: "Strom Law Firm", badge: "WEBSITE", linkText: "VISIT WEBSITE" },
  { id: 20, title: "The Farm", badge: "WEBSITE", linkText: "VISIT WEBSITE" },
  { id: 21, title: "The Home Improvement Group", badge: "WEBSITE", linkText: "VISIT WEBSITE" },
  { id: 22, title: "Innovate Infinity", badge: "WEBSITE", linkText: "VISIT WEBSITE" },
  { id: 23, title: "Yuva Mitra", badge: "WEBSITE", linkText: "VISIT WEBSITE" }
])}
    ]
  }
];
`;

fs.writeFileSync('src/data/ourWorkSections.js', jsContent);
console.log('Successfully wrote ourWorkSections.js with exact popup data included!');

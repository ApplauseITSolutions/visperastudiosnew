const fs = require('fs');

const jsContent = `
import doc1 from '../assets/Ourwork/work1.png';
import doc2 from '../assets/Ourwork/work2.png';
import doc3 from '../assets/Ourwork/work3.png';
import doc4 from '../assets/Ourwork/work4.png';
import doc5 from '../assets/Ourwork/work5.png';

import corp1 from '../assets/clients/img1.png';
import corp2 from '../assets/clients/img2.png';

import reel1 from '../assets/clients/clientlogo1.png';
import reel2 from '../assets/clients/logo7.png';

import film1 from '../assets/clients/img1.png';
import film2 from '../assets/clients/img2.png';
import film3 from '../assets/clients/img3.png';

import web1 from '../assets/clients/logo1.png';
import web2 from '../assets/clients/logo2.png';
import web3 from '../assets/clients/logo4.png';
import web4 from '../assets/clients/logo5.png';
import web5 from '../assets/clients/logo6.png';
import web6 from '../assets/clients/logo7.png';


export const ourWorkSections = [
  {
    id: "01",
    title: "Documentary",
    items: [
      {
        id: 1,
        title: "NCPEDP Javed Abidi Fellowship on Disability",
        badge: "DOCUMENTARY",
        linkText: "VIEW",
        image: doc1,
        link: "#"
      },
      {
        id: 2,
        title: "Green Innovation Centres for the Agriculture and Food Sector",
        badge: "DOCUMENTARY",
        linkText: "VIEW",
        image: doc2,
        link: "#"
      },
      {
        id: 3,
        title: "GIZ's Green Innovation Centres for the Agriculture and Food Sector",
        badge: "DOCUMENTARY",
        linkText: "VIEW",
        image: doc3,
        link: "#"
      },
      {
        id: 4,
        title: "Every Drop Counts!",
        badge: "DOCUMENTARY",
        linkText: "VIEW",
        image: doc4,
        link: "#"
      },
      {
        id: 5,
        title: "Kheds Path to Hygiene: MHM and WASH Progress",
        badge: "DOCUMENTARY",
        linkText: "VIEW STORY",
        image: doc5,
        link: "#"
      }
    ]
  },
  {
    id: "02",
    title: "Corporate Films",
    items: [
      {
        id: 6,
        title: "Krushak Mitra Agro Services Pvt. Ltd.",
        badge: "CORPORATE FILM",
        linkText: "VIEW",
        image: corp1,
        link: "#"
      },
      {
        id: 7,
        title: "Sham Sundar Misal, Nashik",
        badge: "CORPORATE FILM",
        linkText: "VIEW",
        image: corp2,
        link: "#"
      }
    ]
  },
  {
    id: "03",
    title: "Reels & Short Films",
    items: [
      {
        id: 8,
        title: "CFTI Films",
        badge: "REELS",
        linkText: "WATCH VIDEO",
        image: reel1,
        link: "#"
      },
      {
        id: 9,
        title: "Yuva Mitra Films",
        badge: "REELS",
        linkText: "WATCH VIDEO",
        image: reel2,
        link: "#"
      }
    ]
  },
  {
    id: "04",
    title: "Films from the Project",
    items: [
      {
        id: 10,
        title: "जलस्रोतों का पुनर्जीवीकरण - एक परिचय",
        badge: "FILM",
        linkText: "WATCH VIDEO",
        image: film1,
        link: "#"
      },
      {
        id: 11,
        title: "जलस्रोतों का पुनर्जीवीकरण - गाद की उपयोगिता Rejuvenation of Waterbodies - Silt Use",
        badge: "FILM",
        linkText: "WATCH VIDEO",
        image: film2,
        link: "#"
      },
      {
        id: 12,
        title: "जलस्रोतों का पुनर्जीवीकरण -मशीनो की भूमिका Rejuvenation of Waterbodies - Machine use",
        badge: "FILM",
        linkText: "WATCH VIDEO",
        image: film3,
        link: "#"
      },
      {
        id: 13,
        title: "जलस्रोतों का पुनर्जीवीकरण - प्रशिक्षण के तकनीकी पहलू Technical Aspects of Desilting",
        badge: "FILM",
        linkText: "WATCH VIDEO",
        image: film1,
        link: "#"
      },
      {
        id: 14,
        title: "जलस्रोतों का पुनर्जीवीकरण - जिला प्रशासन की भूमिका एवं उत्तरदायित्व",
        badge: "FILM",
        linkText: "WATCH VIDEO",
        image: film2,
        link: "#"
      },
      {
        id: 15,
        title: "जलस्रोतों का पुनर्जीवीकरण - गैर सरकारी संगठनों (NGO) की भूमिका एवं उत्तरदायित्व",
        badge: "FILM",
        linkText: "WATCH VIDEO",
        image: film3,
        link: "#"
      },
      {
        id: 16,
        title: "जलस्रोतों का पुनर्जीवीकरण - परियोजना से सम्बंधित प्रक्रियाओं का अभिलेखीकरण",
        badge: "FILM",
        linkText: "WATCH VIDEO",
        image: film1,
        link: "#"
      },
      {
        id: 17,
        title: "Project Lead, Block Coordinator एवं Site Supervisor से सम्बंधित भूमिकाएं एवम उत्तरदायित्व",
        badge: "FILM",
        linkText: "WATCH VIDEO",
        image: film2,
        link: "#"
      }
    ]
  },
  {
    id: "05",
    title: "Websites",
    items: [
      {
        id: 18,
        title: "Aloma Home Care",
        badge: "WEBSITE",
        linkText: "VISIT WEBSITE",
        image: web1,
        link: "#"
      },
      {
        id: 19,
        title: "Strom Law Firm",
        badge: "WEBSITE",
        linkText: "VISIT WEBSITE",
        image: web2,
        link: "#"
      },
      {
        id: 20,
        title: "The Farm",
        badge: "WEBSITE",
        linkText: "VISIT WEBSITE",
        image: web3,
        link: "#"
      },
      {
        id: 21,
        title: "The Home Improvement Group",
        badge: "WEBSITE",
        linkText: "VISIT WEBSITE",
        image: web4,
        link: "#"
      },
      {
        id: 22,
        title: "Innovate Infinity",
        badge: "WEBSITE",
        linkText: "VISIT WEBSITE",
        image: web5,
        link: "#"
      },
      {
        id: 23,
        title: "Yuva Mitra",
        badge: "WEBSITE",
        linkText: "VISIT WEBSITE",
        image: web6,
        link: "#"
      }
    ]
  }
];
`;

fs.writeFileSync('src/data/ourWorkSections.js', jsContent);
console.log('Updated src/data/ourWorkSections.js with exact structured data');

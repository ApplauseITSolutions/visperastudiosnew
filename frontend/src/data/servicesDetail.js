// Service card illustrations (original from visperastudios.in)
import service1 from '../assets/services/service1.png';
import service2 from '../assets/services/service2.png';
import service3 from '../assets/services/service3.png';
import service4 from '../assets/services/service4.png';
import service8 from '../assets/services/service8.png';
import service9 from '../assets/services/service9.png';

// === FILMMAKING / VISUAL STORYTELLING ===
import filmHeader from '../assets/services/film_header.jpg';
import v1 from '../assets/Visual_story/v1.png';
import v2 from '../assets/Visual_story/v2.png';
import v3 from '../assets/Visual_story/v3.png';
import v4 from '../assets/Visual_story/v4.png';
import v5 from '../assets/Visual_story/v5.png';
import v6 from '../assets/Visual_story/v6.png';
import v7 from '../assets/Visual_story/v7.png';
import v8 from '../assets/Visual_story/v8.png';
import v9 from '../assets/Visual_story/v9.jpg';
import v10 from '../assets/Visual_story/v10.png';

// === PHOTOGRAPHY ===
import photoHeader from '../assets/services/photo_header.jpg';
import photoG1 from '../assets/services/photo_g1.png';
import photoG2 from '../assets/services/photo_g2.png';
import photoG3 from '../assets/services/photo_g3.png';
import photoG4 from '../assets/services/photo_g4.png';
import photoG5 from '../assets/services/photo_g5.png';

// === SOCIAL MEDIA / DIGITAL MARKETING ===
import socialHeader from '../assets/services/social_header.jpg';
import socialG1 from '../assets/services/social_g1.png';
import socialG2 from '../assets/services/social_g2.png';
import socialG3 from '../assets/services/social_g3.png';
import socialG4 from '../assets/services/social_g4.png';
import socialG5 from '../assets/services/social_g5.png';

// === WEB DEVELOPMENT ===
import webHeader from '../assets/services/web_header.jpg';
import webG1 from '../assets/services/web_g1.png';
import webG2 from '../assets/services/web_g2.png';
import webG3 from '../assets/services/web_g3.png';
import webG4 from '../assets/services/web_g4.png';
import webG5 from '../assets/services/web_g5.png';

export const servicesDetailData = [
  {
    id: 1,
    slug: 'visual-storytelling',
    title: 'Visual Storytelling & Content Production',
    shortTitle: 'Filmmaking',
    badge: 'Cinema & Impact',
    image: service1,
    headerBg: filmHeader,
    tagline: 'Every frame tells a story. We make sure yours is unforgettable.',
    description: 'We produce high-fidelity documentaries, brand films, and visual stories from the ground up — capturing raw emotions, cinematic frames, and true human impact. From concept to final cut, every project is crafted with intentional artistry and strategic storytelling.',
    gallery: [v1, v2, v3, v4, v5, v6, v7, v8, v9, v10],
    capabilities: [
      { icon: '🎬', title: 'Documentary Filmmaking', desc: 'Authentic stories of communities, change-makers, and impact — told with cinematic precision.' },
      { icon: '🏢', title: 'Corporate Video Production', desc: 'Professional brand films, testimonials, and product showcases that drive trust and conversion.' },
      { icon: '📝', title: 'Scripting & Storyboarding', desc: 'Every great film begins on paper. We craft narrative structures that hold audiences captive.' },
      { icon: '🎨', title: 'Post-Production & Color Grading', desc: 'Final cut editing, DaVinci Resolve color grading, and sound design that elevates every frame.' },
    ],
    process: [
      { step: '01', title: 'Concept & Brief', desc: 'We understand your vision, objectives, and the emotion you want to convey.' },
      { step: '02', title: 'Pre-Production', desc: 'Script writing, location scouting, talent casting, and storyboard creation.' },
      { step: '03', title: 'Cinematic Capture', desc: 'On-site shooting with professional cinema cameras and lighting rigs.' },
      { step: '04', title: 'Post-Production', desc: 'Editing, color grading, sound design, and final delivery.' },
    ],
    stats: [
      { value: '200+', label: 'Films Produced' },
      { value: '98%', label: 'Client Satisfaction' },
      { value: '15+', label: 'States Covered' },
      { value: '50+', label: 'Organizations Served' },
    ],
  },
  {
    id: 2,
    slug: 'photography',
    title: 'Photography & Brand Imaging',
    shortTitle: 'Photography',
    badge: 'Editorial & Frame',
    image: service2,
    headerBg: photoHeader,
    tagline: 'One powerful image can change how the world sees you.',
    description: 'High-quality photo documentation and editorial photography capturing key moments, project milestones, and corporate identity with visual brilliance. We shoot across India — from rural development projects to urban brand campaigns.',
    gallery: [photoG1, photoG2, photoG3, photoG4, photoG5],
    capabilities: [
      { icon: '🏭', title: 'Industrial & Rural Photography', desc: 'Field documentation of development projects, agricultural programs, and CSR initiatives.' },
      { icon: '👔', title: 'Brand Headshots & Portraits', desc: 'Executive portraits, team photography, and brand-aligned imagery that builds authority.' },
      { icon: '📸', title: 'Event & Photo Documentation', desc: 'Comprehensive coverage of conferences, launches, and milestones — nothing missed.' },
      { icon: '🎭', title: 'Creative Art Direction', desc: 'Conceptual photography with styled compositions for campaigns and editorial use.' },
    ],
    process: [
      { step: '01', title: 'Brief & Moodboard', desc: 'Understanding your brand palette, references, and desired visual mood.' },
      { step: '02', title: 'Location & Styling', desc: 'Location scouting, prop styling, and lighting planning.' },
      { step: '03', title: 'Professional Shoot', desc: 'On-site capture with high-resolution camera equipment and creative direction.' },
      { step: '04', title: 'Retouching & Delivery', desc: 'Professional retouching, color correction, and organized digital delivery.' },
    ],
    stats: [
      { value: '10K+', label: 'Images Delivered' },
      { value: '6+', label: 'States Covered' },
      { value: '100%', label: 'Hi-Res Archiving' },
      { value: '48hr', label: 'Quick Turnaround' },
    ],
  },
  {
    id: 3,
    slug: 'social-media',
    title: 'Social Media Strategy & Management',
    shortTitle: 'Social Media',
    badge: 'Platform & Voice',
    image: service3,
    headerBg: socialHeader,
    tagline: 'Your brand voice, amplified across every platform that matters.',
    description: 'Strategizing and managing your digital presence across social ecosystems. We craft stories that engage communities, generate meaningful conversations, and convert followers into advocates for your brand.',
    gallery: [],
    capabilities: [
      { icon: '📅', title: 'Content Calendar Design', desc: 'Monthly content plans aligned to brand goals, campaigns, and trending moments.' },
      { icon: '📊', title: 'Platform Strategy & Audits', desc: 'In-depth audits of existing channels with data-driven growth strategies.' },
      { icon: '💬', title: 'Community Engagement', desc: 'Active community management, comment moderation, and audience relationship building.' },
      { icon: '🎨', title: 'Visual Asset Kits', desc: 'Branded templates, reels, carousels, and story formats for consistent visual identity.' },
    ],
    process: [
      { step: '01', title: 'Brand Audit', desc: 'Analyze your existing presence, competitors, and audience insights.' },
      { step: '02', title: 'Strategy Blueprint', desc: 'Channel strategy, content pillars, tone of voice, and posting frequency.' },
      { step: '03', title: 'Content Creation', desc: 'Design, write, and produce all content including reels, graphics, and copy.' },
      { step: '04', title: 'Publish & Optimize', desc: 'Schedule, publish, and continuously optimize based on performance data.' },
    ],
    stats: [
      { value: '50+', label: 'Campaigns Run' },
      { value: '3x', label: 'Average Reach Growth' },
      { value: '12+', label: 'Brands Managed' },
      { value: '95%', label: 'Retention Rate' },
    ],
  },
  {
    id: 4,
    slug: 'web-development',
    title: 'Website Development & Digital Presence',
    shortTitle: 'Web Development',
    badge: 'Code & Craft',
    image: service4,
    headerBg: webHeader,
    tagline: 'Your website is your digital HQ. We build ones that perform.',
    description: 'Designing and developing modern, responsive, and blazing-fast web platforms that act as the digital headquarters for your brand. From landing pages to full-stack web apps — we code with purpose and design with intent.',
    gallery: [],
    capabilities: [
      { icon: '💻', title: 'Custom Web App Development', desc: 'React, Next.js, and modern stack development for complex web applications.' },
      { icon: '🎨', title: 'UI/UX Interactive Prototyping', desc: 'Figma prototypes, user journey mapping, and interactive design validation.' },
      { icon: '🔍', title: 'Search Engine Optimization', desc: 'On-page SEO, technical SEO, and content strategy to rank and convert.' },
      { icon: '📊', title: 'Portfolio & Dashboard Systems', desc: 'Custom CMS, admin dashboards, and data visualization systems.' },
    ],
    process: [
      { step: '01', title: 'Discovery & Wireframes', desc: 'Map user journeys, sitemap planning, and low-fidelity wireframing.' },
      { step: '02', title: 'Visual Design', desc: 'High-fidelity UI design with your brand system and interaction states.' },
      { step: '03', title: 'Development', desc: 'Clean, performance-first code with modern frameworks and best practices.' },
      { step: '04', title: 'Launch & Support', desc: 'Deployment, domain setup, analytics integration, and ongoing support.' },
    ],
    stats: [
      { value: '30+', label: 'Sites Launched' },
      { value: '<1s', label: 'Avg Load Time' },
      { value: '100%', label: 'Mobile Responsive' },
      { value: '2yr+', label: 'Support Offered' },
    ],
  },
  {
    id: 5,
    slug: 'graphic-design',
    title: 'Graphic Design & Brand Identity',
    shortTitle: 'Graphic Design',
    badge: 'Design & Brand',
    image: service8,
    headerBg: service8,
    tagline: 'A strong brand identity is the foundation of every great business.',
    description: 'We craft powerful visual identities that define how your brand looks, feels, and speaks to the world. From logo creation to full brand systems, our design team builds cohesive, memorable identities backed by strategic thinking and refined aesthetics.',
    gallery: [],
    capabilities: [
      { icon: '🎨', title: 'Logo Design & Brand Marks', desc: 'Distinctive logos and brand marks that are instantly recognizable and deeply memorable.' },
      { icon: '📐', title: 'Brand Style Guides', desc: 'Comprehensive brand guidelines covering typography, colors, imagery, and usage rules.' },
      { icon: '📦', title: 'Packaging & Print Design', desc: 'Eye-catching packaging, brochures, flyers, and print collateral that reinforce brand identity.' },
      { icon: '🖼️', title: 'Marketing Collateral', desc: 'Banners, presentations, business cards, and digital assets aligned to your brand voice.' },
    ],
    process: [
      { step: '01', title: 'Discovery & Research', desc: 'Understanding your brand values, audience, competition, and design goals.' },
      { step: '02', title: 'Concept Development', desc: 'Exploring multiple creative directions and presenting refined concepts.' },
      { step: '03', title: 'Design & Refinement', desc: 'Polishing the chosen direction with detailed design and client feedback loops.' },
      { step: '04', title: 'Delivery & Guidelines', desc: 'Final file delivery in all formats with a comprehensive brand style guide.' },
    ],
    stats: [
      { value: '80+', label: 'Brands Designed' },
      { value: '100%', label: 'Client Approval Rate' },
      { value: '5+', label: 'Industry Sectors' },
      { value: '72hr', label: 'First Draft Delivery' },
    ],
  },
  {
    id: 6,
    slug: 'digital-marketing',
    title: 'Digital Marketing & Content Strategy',
    shortTitle: 'Digital Marketing',
    badge: 'Growth & Reach',
    image: service9,
    headerBg: service9,
    tagline: 'Turn your digital presence into a powerful growth engine.',
    description: 'We design and execute end-to-end digital marketing strategies that attract, engage, and convert your target audience. From SEO and performance ads to content marketing and email campaigns, every channel is activated with purpose and measurable results.',
    gallery: [],
    capabilities: [
      { icon: '📈', title: 'Performance Marketing & Paid Ads', desc: 'Meta, Google, and YouTube ad campaigns engineered to maximize ROI and conversions.' },
      { icon: '✍️', title: 'Content Marketing & SEO', desc: 'Long-form content, blogs, and on-page SEO strategies that drive organic traffic and authority.' },
      { icon: '📧', title: 'Email Marketing Campaigns', desc: 'Automated drip campaigns and newsletters that nurture leads and retain customers.' },
      { icon: '📊', title: 'Analytics & Reporting', desc: 'Data-driven dashboards with actionable insights to continuously optimize campaigns.' },
    ],
    process: [
      { step: '01', title: 'Audit & Strategy', desc: 'Analyze your current digital footprint and build a growth-focused marketing blueprint.' },
      { step: '02', title: 'Channel Setup', desc: 'Configure ad accounts, analytics tools, and campaign structures across platforms.' },
      { step: '03', title: 'Content & Campaign Launch', desc: 'Produce creative assets, launch campaigns, and begin active growth tracking.' },
      { step: '04', title: 'Optimize & Scale', desc: 'Continuous A/B testing, budget reallocation, and scaling what performs best.' },
    ],
    stats: [
      { value: '40+', label: 'Campaigns Launched' },
      { value: '3.5x', label: 'Average ROAS' },
      { value: '60%', label: 'Avg Lead Growth' },
      { value: 'Weekly', label: 'Performance Reports' },
    ],
  },
];

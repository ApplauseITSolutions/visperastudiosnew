const fs = require('fs');
const html = fs.readFileSync('raw_html.html', 'utf8');

// Find Corporate Films section
const corpIdx = html.indexOf('Corporate Films');
if (corpIdx === -1) {
  console.log("Corporate Films section not found");
} else {
  // Extract a chunk after Corporate Films
  const chunk = html.substring(corpIdx, corpIdx + 30000); // 30KB should be enough to cover the section
  // Find the next section '03' or 'Reels' to bound it
  const nextSectionIdx = chunk.indexOf('Reels &amp; Short Films');
  const sectionChunk = nextSectionIdx !== -1 ? chunk.substring(0, nextSectionIdx) : chunk;
  
  // Count the titles!
  const titles = [];
  // The titles are inside something like: `<h3 class="...">Title</h3>`
  // We can just use a regex for h3 with text
  const regex = /<h3[^>]*>([^<]+)<\/h3>/g;
  let match;
  while ((match = regex.exec(sectionChunk)) !== null) {
    if (match[1].trim() !== 'Corporate Films') {
      titles.push(match[1].trim());
    }
  }
  
  // Also count the blank/dummy cards. They might have title "Project name" or "Dummy" or something
  console.log("Corporate Films cards found:");
  console.log(titles);
}
